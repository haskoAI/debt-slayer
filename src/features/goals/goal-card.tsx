"use client";

import { Check, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { monthsToGoal } from "@/utils/finance";
import { formatCurrency } from "@/utils/format";
import type { Goal } from "@/types";
import { cn } from "@/lib/utils";

export function GoalCard({ goal, onContribute }: { goal: Goal; onContribute: (g: Goal) => void }) {
  const removeGoal = useAppStore((s) => s.removeGoal);
  const pct = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
  const months = monthsToGoal(goal);
  const eta =
    months === Infinity
      ? "Добавьте ежемесячную сумму для прогноза"
      : months === 0
        ? "Цель достигнута! 🎉"
        : `~${months} мес. осталось`;

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/5 text-2xl">
            {goal.emoji}
          </span>
          <div>
            <p className="font-semibold leading-tight">{goal.name}</p>
            <p className="text-xs text-muted-foreground">{eta}</p>
          </div>
        </div>
        <button
          onClick={() => removeGoal(goal.id)}
          className="text-muted-foreground/60 transition hover:text-destructive"
          aria-label="Удалить цель"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4">
        <div className="flex items-end justify-between">
          <span className="text-xl font-bold tabular">{formatCurrency(goal.currentAmount)}</span>
          <span className="text-sm text-muted-foreground">из {formatCurrency(goal.targetAmount)}</span>
        </div>
        <Progress value={pct} className="mt-2 h-2.5" />
      </div>

      {/* Milestones */}
      {goal.milestones.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {goal.milestones.map((m) => {
            const reached = m.reached || goal.currentAmount >= m.amount;
            return (
              <span
                key={m.id}
                className={cn(
                  "flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px]",
                  reached
                    ? "border-primary/30 bg-primary/10 text-primary"
                    : "border-white/10 text-muted-foreground",
                )}
              >
                {reached && <Check className="h-3 w-3" />}
                {m.label}
              </span>
            );
          })}
        </div>
      )}

      <Button variant="outline" className="mt-4 w-full" onClick={() => onContribute(goal)}>
        <Plus className="h-4 w-4" /> Пополнить
      </Button>
    </Card>
  );
}
