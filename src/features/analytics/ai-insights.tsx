"use client";

import { useEffect, useState } from "react";
import { Lightbulb, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { buildAISummary, useFinancials } from "@/hooks/use-financials";
import { categoryLabel } from "./category-meta";
import { formatCurrency } from "@/utils/format";
import { MiniMarkdown } from "@/features/coach/mini-markdown";

/** Deterministic quick insights + an on-demand AI deep-dive from the spending agent. */
export function AiInsights() {
  const profile = useAppStore((s) => s.profile);
  const fin = useFinancials();
  const [aiText, setAiText] = useState("");
  const [loading, setLoading] = useState(false);

  // A couple of instantly-available, rule-based insights.
  const top = fin.categories[0];
  const subs = fin.categories.find((c) => c.category === "SUBSCRIPTIONS");
  const quick: string[] = [];
  if (top) quick.push(`Самая крупная категория — **${categoryLabel(top.category)}**: ${formatCurrency(top.amount)}.`);
  if (subs) quick.push(`Подписки обходятся примерно в ${formatCurrency(subs.amount * 12)}/год — стоит провести ревизию.`);
  if (fin.flows.net > 0) quick.push(`В этом периоде вы в плюсе на **${formatCurrency(fin.flows.net)}**. Направьте их на долг или накопления.`);
  else quick.push(`В этом периоде траты обгоняют доход — давайте найдём одну категорию, чтобы урезать.`);

  const askAI = async () => {
    setLoading(true);
    setAiText("");
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agent: "spending",
          context: { userName: profile.name, financialSummary: buildAISummary(profile, fin) },
          messages: [
            {
              role: "user",
              content: `Вот мои траты по категориям: ${fin.categories
                .map((c) => `${categoryLabel(c.category)} ${c.amount}`)
                .join(", ")}. Где у меня утекают деньги и какое одно изменение даст самый большой эффект?`,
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
        setAiText(acc);
      }
    } catch {
      setAiText("Не удалось связаться с аналитиком — попробуйте чуть позже.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => () => setAiText(""), []);

  return (
    <Card className="p-5">
      <div className="flex items-center gap-2">
        <Lightbulb className="h-4 w-4 text-amber-400" />
        <h3 className="font-bold">Советы ИИ</h3>
      </div>

      <ul className="mt-3 space-y-2 text-sm">
        {quick.map((q, i) => (
          <li key={i} className="flex gap-2 rounded-2xl border border-white/10 bg-white/5 p-3">
            <span className="text-primary">›</span>
            <span className="text-muted-foreground [&_strong]:text-foreground">
              <MiniMarkdown text={q} />
            </span>
          </li>
        ))}
      </ul>

      {aiText ? (
        <div className="mt-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm">
          <MiniMarkdown text={aiText} />
        </div>
      ) : (
        <Button variant="outline" className="mt-3 w-full" onClick={askAI} disabled={loading}>
          <Sparkles className="h-4 w-4" />
          {loading ? "Анализирую…" : "Глубокий ИИ-анализ"}
        </Button>
      )}
    </Card>
  );
}
