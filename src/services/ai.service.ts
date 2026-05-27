// NOTE: This module is server-only — it reads the OpenAI key and must never be
// imported into a Client Component. It is only used by Route Handlers.
import { getOpenAI, OPENAI_MODEL } from "@/lib/openai";
import { getAgent, routeAgent, type AgentContext } from "@/agents";
import type { AgentKind, ChatMessage } from "@/types";

export interface AIChatRequest {
  messages: Pick<ChatMessage, "role" | "content">[];
  agent?: AgentKind;
  context?: AgentContext;
}

const encoder = new TextEncoder();

/**
 * Stream a chat completion as plain-text chunks.
 * Works identically whether OpenAI is configured or we fall back to the
 * offline agent — the route handler just pipes the stream to the client.
 */
export async function streamChat(req: AIChatRequest): Promise<ReadableStream<Uint8Array>> {
  const last = req.messages[req.messages.length - 1];
  const agentKind = req.agent ?? routeAgent(last?.content ?? "");
  const agent = getAgent(agentKind);
  const client = getOpenAI();

  // ── Offline mode: simulate token streaming for a smooth typing effect ──
  if (!client) {
    const answer = agent.offline(last?.content ?? "", req.context);
    return offlineStream(answer);
  }

  // ── Live OpenAI streaming ──
  try {
    const completion = await client.chat.completions.create({
      model: OPENAI_MODEL,
      stream: true,
      temperature: agentKind === "motivation" ? 0.9 : 0.6,
      messages: [
        { role: "system", content: agent.systemPrompt(req.context) },
        ...req.messages.map((m) => ({
          role: m.role === "system" ? ("assistant" as const) : m.role,
          content: m.content,
        })),
      ],
    });

    return new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const delta = chunk.choices[0]?.delta?.content;
            if (delta) controller.enqueue(encoder.encode(delta));
          }
        } catch {
          controller.enqueue(encoder.encode("\n\n_(connection interrupted)_"));
        } finally {
          controller.close();
        }
      },
    });
  } catch {
    // Network/auth error → graceful fallback so the UI never breaks.
    return offlineStream(agent.offline(last?.content ?? "", req.context));
  }
}

/** Non-streaming helper, used by agents that produce one-shot text. */
export async function generateText(req: AIChatRequest): Promise<string> {
  const last = req.messages[req.messages.length - 1];
  const agentKind = req.agent ?? routeAgent(last?.content ?? "");
  const agent = getAgent(agentKind);
  const client = getOpenAI();

  if (!client) return agent.offline(last?.content ?? "", req.context);

  try {
    const res = await client.chat.completions.create({
      model: OPENAI_MODEL,
      temperature: 0.7,
      messages: [
        { role: "system", content: agent.systemPrompt(req.context) },
        ...req.messages.map((m) => ({
          role: m.role === "system" ? ("assistant" as const) : m.role,
          content: m.content,
        })),
      ],
    });
    return res.choices[0]?.message?.content ?? agent.offline(last?.content ?? "", req.context);
  } catch {
    return agent.offline(last?.content ?? "", req.context);
  }
}

function offlineStream(text: string): ReadableStream<Uint8Array> {
  const tokens = text.match(/\S+\s*/g) ?? [text];
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      for (const token of tokens) {
        controller.enqueue(encoder.encode(token));
        // Small delay so the client renders a natural typing animation.
        await new Promise((r) => setTimeout(r, 18));
      }
      controller.close();
    },
  });
}
