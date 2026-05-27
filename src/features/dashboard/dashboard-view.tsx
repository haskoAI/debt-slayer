"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarClock, PiggyBank, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { FadeIn } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScoreRing } from "./score-ring";
import { DailyAdvice } from "./daily-advice";
import { QuickActions } from "./quick-actions";
import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import { useFinancials } from "@/hooks/use-financials";
import { formatCurrency, formatDate, formatPercent, formatTimeUntil } from "@/utils/format";

export function DashboardView() {
  const hydrated = useHydrated();
  const profile = useAppStore((s) => s.profile);
  const streak = useAppStore((s) => s.streak);
  const fin = useFinancials();

  if (!hydrated) return <DashboardSkeleton />;

  const plan = fin.strategies?.avalanche;

  return (
    <div className="space-y-5">
      {/* Hero — total debt + payoff progress */}
      <FadeIn>
        <Card className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-glow-radial opacity-60" />
          <div className="relative p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Остаток долга</p>
                <p className="mt-1 text-4xl font-bold tracking-tight tabular">
                  {formatCurrency(fin.debtTotal)}
                </p>
              </div>
              <Badge variant="success" className="gap-1">
                <TrendingDown className="h-3 w-3" />
                {formatPercent(fin.payoffProgress * 100, 0)} погашено
              </Badge>
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                <span>{formatCurrency(fin.paidOff)} закрыто</span>
                <span>всего {formatCurrency(fin.originalTotal)}</span>
              </div>
              <Progress value={fin.payoffProgress * 100} className="h-3" />
            </div>

            {plan && (
              <div className="mt-5 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3">
                <CalendarClock className="h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm">
                  Без долгов к{" "}
                  <span className="font-semibold text-primary">
                    {formatDate(plan.debtFreeDate, "month")}
                  </span>{" "}
                  <span className="text-muted-foreground">
                    (~{formatTimeUntil(plan.debtFreeDate)} по плану «Лавина»)
                  </span>
                </p>
              </div>
            )}
          </div>
        </Card>
      </FadeIn>

      {/* Stat row */}
      <div className="grid grid-cols-2 gap-3">
        <FadeIn delay={0.05}>
          <Card className="h-full p-5">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <PiggyBank className="h-4 w-4 text-sky-400" /> Накоплено
            </div>
            <p className="mt-2 text-2xl font-bold tabular">{formatCurrency(fin.savings)}</p>
            <p className="mt-1 text-xs text-muted-foreground">по {useAppStore.getState().goals.length} целям</p>
          </Card>
        </FadeIn>
        <FadeIn delay={0.1}>
          <Card className="flex h-full items-center gap-4 p-5">
            <ScoreRing value={fin.score.score} grade={fin.score.grade} size={84} stroke={8} />
            <div>
              <p className="text-sm text-muted-foreground">ИИ-индекс</p>
              <p className="text-xs text-muted-foreground/80">Финансовое здоровье</p>
              <Link
                href="/analytics"
                className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary"
              >
                Подробнее <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Daily AI advice */}
      <FadeIn delay={0.12}>
        <DailyAdvice />
      </FadeIn>

      {/* Quick actions */}
      <FadeIn delay={0.16}>
        <SectionHeading title="Быстрые действия" />
        <QuickActions />
      </FadeIn>

      {/* Streak */}
      <FadeIn delay={0.2}>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">🔥 Серия {streak.current} дн.</p>
              <p className="text-xs text-muted-foreground">Рекорд: {streak.longest} дн.</p>
            </div>
            <span className="text-xs text-muted-foreground">Последние 14 дней</span>
          </div>
          <StreakDots history={streak.history} />
        </Card>
      </FadeIn>
    </div>
  );
}

function StreakDots({ history }: { history: string[] }) {
  const set = new Set(history.map((d) => d.slice(0, 10)));
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(Date.now() - (13 - i) * 86_400_000);
    return { key: d.toISOString().slice(0, 10), active: set.has(d.toISOString().slice(0, 10)) };
  });
  return (
    <div className="mt-4 flex justify-between gap-1">
      {days.map((d) => (
        <div
          key={d.key}
          className={`h-9 flex-1 rounded-lg ${
            d.active ? "bg-brand-gradient" : "bg-white/5"
          }`}
          title={d.key}
        />
      ))}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-52 w-full" />
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-20 w-full" />
    </div>
  );
}
