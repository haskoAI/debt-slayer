"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAiChat } from "@/hooks/use-ai-chat";
import { useAppStore } from "@/store/useAppStore";
import { AGENT_LIST, getAgent } from "@/agents";
import { MiniMarkdown } from "./mini-markdown";
import type { AgentKind } from "@/types";
import { cn } from "@/lib/utils";

export function ChatView() {
  const { chat, send, isStreaming } = useAiChat();
  const clearChat = useAppStore((s) => s.clearChat);
  const [agent, setAgent] = useState<AgentKind>("coach");
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chat]);

  const submit = (text?: string) => {
    const value = (text ?? input).trim();
    if (!value) return;
    send(value, agent);
    setInput("");
  };

  return (
    <div className="flex h-[calc(100dvh-9rem)] flex-col md:h-[calc(100dvh-7rem)]">
      {/* Agent selector */}
      <div className="mb-3 flex items-center justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {AGENT_LIST.map((a) => (
            <button
              key={a.kind}
              onClick={() => setAgent(a.kind)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition active:scale-95",
                agent === a.kind
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10",
              )}
            >
              <span>{a.emoji}</span>
              {a.name}
            </button>
          ))}
        </div>
        {chat.length > 0 && (
          <button
            onClick={clearChat}
            className="ml-2 grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-white/10 active:scale-95"
            aria-label="Очистить чат"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="no-scrollbar flex-1 space-y-4 overflow-y-auto pb-2">
        {chat.length === 0 ? (
          <Welcome agentKind={agent} onPick={submit} />
        ) : (
          chat.map((m) => (
            <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-3xl px-4 py-3 text-sm",
                  m.role === "user"
                    ? "rounded-br-lg bg-brand-gradient text-white"
                    : "rounded-bl-lg border border-white/10 bg-white/5",
                )}
              >
                {m.role === "assistant" && m.content === "" && m.pending ? (
                  <TypingDots />
                ) : m.role === "assistant" ? (
                  <MiniMarkdown text={m.content} />
                ) : (
                  m.content
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Composer */}
      <div className="mt-3">
        <div className="flex items-end gap-2 rounded-3xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            rows={1}
            placeholder={`Спросите что угодно…`}
            className="max-h-32 flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
          <Button
            size="icon"
            variant="gradient"
            className="h-10 w-10 shrink-0 rounded-2xl"
            disabled={!input.trim() || isStreaming}
            onClick={() => submit()}
            aria-label="Отправить"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        </div>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Образовательная информация, не финансовая консультация.
        </p>
      </div>
    </div>
  );
}

function Welcome({ agentKind, onPick }: { agentKind: AgentKind; onPick: (t: string) => void }) {
  const agent = getAgent(agentKind);
  return (
    <motion.div
      key={agentKind}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-full flex-col items-center justify-center px-2 text-center"
    >
      <div className="grid h-16 w-16 place-items-center rounded-3xl bg-brand-gradient text-3xl shadow-lg shadow-primary/30">
        {agent.emoji}
      </div>
      <h2 className="mt-4 text-lg font-bold">{agent.name}</h2>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{agent.description}</p>

      <div className="mt-6 grid w-full max-w-md gap-2">
        {agent.suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onPick(s)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm transition hover:border-primary/30 hover:bg-white/10"
          >
            {s}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-1">
      <AnimatePresence>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2 w-2 rounded-full bg-muted-foreground"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
