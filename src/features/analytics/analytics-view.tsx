"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FadeIn } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { AiInsights } from "./ai-insights";
import { categoryColor, categoryLabel } from "./category-meta";
import { useFinancials } from "@/hooks/use-financials";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatCurrency } from "@/utils/format";

export function AnalyticsView() {
  const hydrated = useHydrated();
  const fin = useFinancials();

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  const total = fin.categories.reduce((s, c) => s + c.amount, 0) || 1;
  const pieData = fin.categories.slice(0, 7);

  return (
    <div className="space-y-5">
      <FadeIn>
        <h1 className="text-xl font-bold">Аналитика трат</h1>
        <p className="text-sm text-muted-foreground">Куда уходят деньги в этом месяце 📊</p>
      </FadeIn>

      {/* Cash flow */}
      <FadeIn>
        <div className="grid grid-cols-3 gap-3">
          <Flow label="Доход" value={fin.flows.income} icon={<ArrowUpRight className="h-4 w-4 text-emerald-400" />} />
          <Flow label="Траты" value={fin.flows.expense} icon={<ArrowDownRight className="h-4 w-4 text-rose-400" />} />
          <Flow
            label="Остаток"
            value={fin.flows.net}
            icon={<Wallet className="h-4 w-4 text-sky-400" />}
            highlight
          />
        </div>
      </FadeIn>

      {/* Breakdown */}
      <FadeIn delay={0.05}>
        <Card className="p-5">
          <SectionHeading title="Разбивка" subtitle="По категориям" />
          <div className="flex items-center gap-4">
            <div className="relative h-36 w-36 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="amount"
                    nameKey="category"
                    innerRadius={44}
                    outerRadius={68}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {pieData.map((c) => (
                      <Cell key={c.category} fill={categoryColor(c.category)} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-muted-foreground">Всего</span>
                <span className="text-sm font-bold tabular">{formatCurrency(total, { compact: true })}</span>
              </div>
            </div>

            <div className="flex-1 space-y-1.5">
              {pieData.map((c) => (
                <div key={c.category} className="flex items-center gap-2 text-sm">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: categoryColor(c.category) }} />
                  <span className="flex-1 truncate text-muted-foreground">{categoryLabel(c.category)}</span>
                  <span className="font-medium tabular">{formatCurrency(c.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </FadeIn>

      {/* Category bars */}
      <FadeIn delay={0.1}>
        <Card className="p-5">
          <SectionHeading title="Все категории" />
          <div className="space-y-3">
            {fin.categories.map((c) => (
              <div key={c.category}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-muted-foreground">{categoryLabel(c.category)}</span>
                  <span className="font-medium tabular">{formatCurrency(c.amount)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(c.amount / total) * 100}%`,
                      background: categoryColor(c.category),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </FadeIn>

      {/* AI insights */}
      <FadeIn delay={0.15}>
        <AiInsights />
      </FadeIn>
    </div>
  );
}

function Flow({
  label,
  value,
  icon,
  highlight,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <Card className={`p-4 ${highlight ? "border-primary/30 bg-primary/5" : ""}`}>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon} {label}
      </div>
      <p className="mt-1.5 text-lg font-bold tabular">{formatCurrency(value)}</p>
    </Card>
  );
}
