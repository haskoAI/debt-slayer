"use client";

import { useCallback, useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { useFinancials, buildAISummary } from "@/hooks/use-financials";
import type { AgentKind, ChatMessage } from "@/types";

const uid = () => Math.random().toString(36).slice(2, 10);

/**
 * Drives the AI coach chat: optimistic user message, a pending assistant
 * message, then streams tokens from /api/ai/chat into that message.
 */
export function useAiChat() {
  const chat = useAppStore((s) => s.chat);
  const pushChat = useAppStore((s) => s.pushChat);
  const updateChat = useAppStore((s) => s.updateChat);
  const profile = useAppStore((s) => s.profile);
  const fin = useFinancials();
  const [isStreaming, setIsStreaming] = useState(false);

  const send = useCallback(
    async (content: string, agent: AgentKind = "coach") => {
      const text = content.trim();
      if (!text || isStreaming) return;

      const userMsg: ChatMessage = {
        id: uid(),
        role: "user",
        content: text,
        createdAt: new Date().toISOString(),
      };
      const assistantId = uid();
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
        agent,
        pending: true,
        createdAt: new Date().toISOString(),
      };
      pushChat(userMsg);
      pushChat(assistantMsg);
      setIsStreaming(true);

      // Send recent history (excluding the empty assistant placeholder).
      const history = [...useAppStore.getState().chat]
        .filter((m) => m.id !== assistantId)
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      try {
        const res = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history,
            agent,
            context: {
              userName: profile.name,
              financialSummary: buildAISummary(profile, fin),
            },
          }),
        });

        if (!res.body) throw new Error("No response stream");
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          updateChat(assistantId, { content: acc, pending: false });
        }
        updateChat(assistantId, { content: acc, pending: false });
      } catch {
        updateChat(assistantId, {
          content: "Хм, не получилось связаться с коучем прямо сейчас. Попробуйте ещё раз через мгновение.",
          pending: false,
        });
      } finally {
        setIsStreaming(false);
      }
    },
    [isStreaming, pushChat, updateChat, profile, fin],
  );

  return { chat, send, isStreaming };
}
