"use client";

import { useState } from "react";
import { Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { GoalCard } from "./goal-card";
import { AddGoalDialog } from "./add-goal-dialog";
import { ContributeDialog } from "./contribute-dialog";
import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatCurrency } from "@/utils/format";
import type { Goal } from "@/types";

export function GoalsView() {
  const hydrated = useHydrated();
  const goals = useAppStore((s) => s.goals);
  const [active, setActive] = useState<Goal | null>(null);
  const [open, setOpen] = useState(false);

  const openContribute = (g: Goal) => {
    setActive(g);
    setOpen(true);
  };

  const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-44 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Цели</h1>
            <p className="text-sm text-muted-foreground">Мечтай и копи 🎯</p>
          </div>
          <AddGoalDialog />
        </div>
      </FadeIn>

      {goals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="Целей пока нет"
          description="Заведите подушку безопасности, поездку или первую инвестиционную цель — и смотрите, как она растёт."
          action={<AddGoalDialog />}
        />
      ) : (
        <>
          <FadeIn>
            <Card className="p-5">
              <p className="text-sm text-muted-foreground">Накоплено по всем целям</p>
              <p className="mt-1 text-3xl font-bold tabular">{formatCurrency(totalSaved)}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                из {formatCurrency(totalTarget)} цели
              </p>
            </Card>
          </FadeIn>

          <Stagger className="space-y-3">
            {goals.map((g) => (
              <StaggerItem key={g.id}>
                <GoalCard goal={g} onContribute={openContribute} />
              </StaggerItem>
            ))}
          </Stagger>
        </>
      )}

      <ContributeDialog goal={active} open={open} onOpenChange={setOpen} />
    </div>
  );
}
