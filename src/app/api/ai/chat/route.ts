import { NextRequest } from "next/server";
import { streamChat } from "@/services/ai.service";
import type { AgentKind } from "@/types";

export const runtime = "nodejs";
// Allow long-lived streaming responses on Vercel.
export const maxDuration = 30;

/**
 * POST /api/ai/chat
 * Body: { messages: {role, content}[], agent?, context? }
 * Returns a streamed text/plain response (tokens) — works with or without an
 * OpenAI key (offline fallback streams identically).
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      messages?: { role: "user" | "assistant" | "system"; content: string }[];
      agent?: AgentKind;
      context?: { userName?: string; financialSummary?: string };
    };

    if (!body.messages || body.messages.length === 0) {
      return new Response("messages required", { status: 400 });
    }

    const stream = await streamChat({
      messages: body.messages,
      agent: body.agent,
      context: body.context,
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch {
    return new Response("Bad request", { status: 400 });
  }
}
