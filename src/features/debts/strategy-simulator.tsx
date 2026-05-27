"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, Snowflake, Mountain } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { simulatePayoff, totalMinPayments } from "@/utils/finance";
import { formatCurrency, formatDate } from "@/utils/format";
import type { PayoffStrategy } from "@/types";
import { cn } from "@/lib/utils";

export function StrategySimulator() {
  const debts = useAppStore((s) => s.debts);
  const income = useAppStore((s) => s.profile.monthlyIncome);
  const minSum = Math.ceil(totalMinPayments(debts));
  const [strategy, setStrategy] = useState<PayoffStrategy>("avalanche");
  const [budget, setBudget] = useState(Math.max(minSum + 200, minSum));

  const { plan, other } = useMemo(() => {
    const plan = simulatePayoff(debts, budget, strategy);
    const other = simulatePayoff(debts, budget, strategy === "avalanche" ? "snowball" : "avalanche");
    return { plan, other };
  }, [debts, budget, strategy]);

  const interestDelta = other.totalInterest - plan.totalInterest;
  const maxBudget = Math.max(minSum + 50, Math.round(income));

  if (debts.length === 0) return null;

  return (
    <Card className="overflow-hidden p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold">Симулятор погашения</h3>
          <p className="text-xs text-muted-foreground">ИИ-стратегия + живой прогноз</p>
        </div>
        <Badge variant="accent">{plan.months} мес.</Badge>
      </div>

      {/* Strategy toggle */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <StrategyButton
          active={strategy === "avalanche"}
          onClick={() => setStrategy("avalanche")}
          icon={<Mountain className="h-4 w-4" />}
          title="Лавина"
          subtitle="Меньше процентов"
        />
        <StrategyButton
          active={strategy === "snowball"}
          onClick={() => setStrategy("snowball")}
          icon={<Snowflake className="h-4 w-4" />}
          title="Снежный ком"
          subtitle="Быстрые победы"
        />
      </div>

      {/* Budget slider */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Месячный бюджет</span>
          <span className="font-bold tabular">{formatCurrency(budget)}/мес</span>
        </div>
        <Slider
          className="mt-3"
          min={minSum}
          max={maxBudget}
          step={10}
          value={[budget]}
          onValueChange={([v]) => setBudget(v ?? minSum)}
        />
        <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
          <span>мин {formatCurrency(minSum)}</span>
          <span>{formatCurrency(maxBudget)}</span>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-5 h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={plan.schedule} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
              interval="preserveStartEnd"
              minTickGap={28}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
              tickFormatter={(v) => `${Math.round(Number(v) / 1000)}к`}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(15,18,25,0.95)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                fontSize: 12,
              }}
              labelStyle={{ color: "rgba(255,255,255,0.6)" }}
              formatter={(v: number) => [formatCurrency(v), "Остаток"]}
            />
            <Area
              type="monotone"
              dataKey="totalBalance"
              stroke="#10b981"
              strokeWidth={2.5}
              fill="url(#balanceFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary */}
      <div className="mt-2 grid grid-cols-2 gap-3">
        <Stat label="Дата без долгов" value={formatDate(plan.debtFreeDate, "month")} />
        <Stat label="Всего процентов" value={formatCurrency(plan.totalInterest)} />
      </div>

      {interestDelta > 0 && (
        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-primary/20 bg-primary/10 p-3 text-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
          <span>
            Это экономит{" "}
            <span className="font-semibold text-primary">{formatCurrency(interestDelta)}</span> по сравнению с методом{" "}
            {strategy === "avalanche" ? "«Снежный ком»" : "«Лавина»"}.
          </span>
        </div>
      )}

      {/* Payoff order */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Порядок погашения
        </p>
        <div className="space-y-1.5">
          {plan.order.map((o, i) => (
            <div
              key={o.debtId}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            >
              <span className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                  {i + 1}
                </span>
                {o.name}
              </span>
              <span className="text-xs text-muted-foreground">мес. {o.clearedMonth}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function StrategyButton({
  active,
  onClick,
  icon,
  title,
  subtitle,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-2xl border p-3 text-left transition",
        active
          ? "border-primary/40 bg-primary/10"
          : "border-white/10 bg-white/5 hover:bg-white/10",
      )}
    >
      <span
        className={cn(
          "grid h-9 w-9 place-items-center rounded-xl",
          active ? "bg-primary/20 text-primary" : "bg-white/10 text-muted-foreground",
        )}
      >
        {icon}
      </span>
      <span>
        <span className={cn("block text-sm font-semibold", active && "text-primary")}>{title}</span>
        <span className="block text-[11px] text-muted-foreground">{subtitle}</span>
      </span>
    </button>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-bold tabular">{value}</p>
    </div>
  );
}
