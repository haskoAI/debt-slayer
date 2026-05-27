"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { buildAISummary, useFinancials } from "@/hooks/use-financials";

/** AI-generated "advice of the day" card — streams a single tip from the coach. */
export function DailyAdvice() {
  const profile = useAppStore((s) => s.profile);
  const fin = useFinancials();
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchAdvice = useCallback(async () => {
    setLoading(true);
    setAdvice("");
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agent: "coach",
          context: { userName: profile.name, financialSummary: buildAISummary(profile, fin) },
          messages: [
            {
              role: "user",
              content:
                "Дай ОДИН короткий и ёмкий денежный совет на сегодня, не больше 32 слов. Без вступления.",
            },
          ],
        }),
      });
      if (!res.body) throw new Error();
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setAdvice(acc);
      }
    } catch {
      setAdvice("Настройте сегодня один автоперевод на накопления — сначала заплатите будущему себе. 💪");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.name]);

  useEffect(() => {
    fetchAdvice();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-primary/10 via-card/60 to-accent/10">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative p-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
            <Sparkles className="h-4 w-4" /> Совет дня
          </span>
          <button
            onClick={fetchAdvice}
            disabled={loading}
            className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground transition hover:bg-white/10 hover:text-foreground disabled:opacity-50"
            aria-label="Новый совет"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
        <motion.p
          key={advice.length === 0 ? "loading" : "loaded"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 text-[15px] font-medium leading-relaxed"
        >
          {advice || "Думаю над чем-то полезным для вас…"}
          {loading && advice && <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-primary align-middle" />}
        </motion.p>
      </div>
    </Card>
  );
}
