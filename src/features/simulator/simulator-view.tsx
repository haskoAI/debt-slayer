"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Sparkles, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Skeleton } from "@/components/ui/skeleton";
import { FadeIn } from "@/components/shared/motion";
import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import { simulateFuture } from "@/utils/finance";
import { formatCurrency } from "@/utils/format";

export function SimulatorView() {
  const hydrated = useHydrated();
  const savings = useAppStore((s) => s.goals.reduce((sum, g) => sum + g.currentAmount, 0));

  const [initial, setInitial] = useState(0);
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(20);

  // Seed the starting balance from current savings once hydrated.
  const start = initial || (hydrated ? Math.round(savings) : 0);

  const data = useMemo(
    () => simulateFuture({ initial: start, monthlyContribution: monthly, annualReturn: rate, years }),
    [start, monthly, rate, years],
  );

  const last = data[data.length - 1];
  const totalInterest = last.balance - last.contributions;

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <FadeIn>
        <h1 className="text-xl font-bold">Симулятор будущего</h1>
        <p className="text-sm text-muted-foreground">Почувствуйте силу сложного процента 🚀</p>
      </FadeIn>

      {/* Headline result */}
      <FadeIn>
        <Card className="relative overflow-hidden p-6">
          <div className="pointer-events-none absolute inset-0 bg-glow-radial opacity-60" />
          <div className="relative">
            <p className="text-sm text-muted-foreground">Прогноз через {years} лет</p>
            <p className="mt-1 text-4xl font-bold tracking-tight tabular text-gradient">
              {formatCurrency(last.balance)}
            </p>
            <div className="mt-3 flex gap-4 text-sm">
              <span className="text-muted-foreground">
                Вы вложили <span className="font-semibold text-foreground">{formatCurrency(last.contributions)}</span>
              </span>
              <span className="flex items-center gap-1 text-primary">
                <TrendingUp className="h-4 w-4" />
                +{formatCurrency(totalInterest)} роста
              </span>
            </div>
          </div>
        </Card>
      </FadeIn>

      {/* Chart */}
      <FadeIn delay={0.05}>
        <Card className="p-5">
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 6, right: 6, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="contribFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}г`} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} tickFormatter={(v) => `${Math.round(Number(v) / 1000)}к`} axisLine={false} tickLine={false} width={40} />
                <Tooltip
                  contentStyle={{ background: "rgba(15,18,25,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }}
                  labelFormatter={(v) => `Год ${v}`}
                  formatter={(v: number, name) => [formatCurrency(v), name === "balance" ? "Баланс" : "Вложено"]}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="contributions" name="Вложено" stroke="#10b981" strokeWidth={2} fill="url(#contribFill)" />
                <Area type="monotone" dataKey="balance" name="Баланс" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#balFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </FadeIn>

      {/* Controls */}
      <FadeIn delay={0.1}>
        <Card className="space-y-5 p-5">
          <SliderRow label="Начальная сумма" value={formatCurrency(start)}>
            <Slider min={0} max={1000000} step={10000} value={[start]} onValueChange={([v]) => setInitial(v ?? 0)} />
          </SliderRow>
          <SliderRow label="Ежемесячный взнос" value={`${formatCurrency(monthly)}/мес`}>
            <Slider min={0} max={50000} step={1000} value={[monthly]} onValueChange={([v]) => setMonthly(v ?? 0)} />
          </SliderRow>
          <SliderRow label="Доходность в год" value={`${rate}%`}>
            <Slider min={1} max={12} step={0.5} value={[rate]} onValueChange={([v]) => setRate(v ?? 1)} />
          </SliderRow>
          <SliderRow label="Горизонт" value={`${years} лет`}>
            <Slider min={1} max={40} step={1} value={[years]} onValueChange={([v]) => setYears(v ?? 1)} />
          </SliderRow>
        </Card>
      </FadeIn>

      <FadeIn delay={0.15}>
        <div className="flex items-start gap-2 rounded-2xl border border-accent/20 bg-accent/5 p-4 text-sm text-muted-foreground">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <p>
            При {rate}% за {years} лет сложный процент добавляет{" "}
            <span className="font-semibold text-foreground">{formatCurrency(totalInterest)}</span> сверх того, что вы
            вносите. Только для иллюстрации — рынки меняются, доходность не гарантирована.
          </p>
        </div>
      </FadeIn>
    </div>
  );
}

function SliderRow({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-bold tabular">{value}</span>
      </div>
      {children}
    </div>
  );
}
