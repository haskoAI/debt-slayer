"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/store/useAppStore";
import { formatCurrency } from "@/utils/format";
import type { Goal } from "@/types";

export function ContributeDialog({
  goal,
  open,
  onOpenChange,
}: {
  goal: Goal | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const contribute = useAppStore((s) => s.contributeToGoal);
  const [amount, setAmount] = useState("");

  if (!goal) return null;

  const submit = () => {
    const value = Number(amount);
    if (!value || value <= 0) return;
    contribute(goal.id, value);
    toast.success(`${formatCurrency(value)} в «${goal.name}» ${goal.emoji}`, {
      description: "Каждый вклад работает на вас. Так держать!",
    });
    setAmount("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {goal.emoji} Пополнить «{goal.name}»
          </DialogTitle>
          <DialogDescription>
            Накоплено {formatCurrency(goal.currentAmount)} из {formatCurrency(goal.targetAmount)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="contrib">Сумма</Label>
            <Input
              id="contrib"
              inputMode="decimal"
              autoFocus
              placeholder="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
          </div>
          <div className="flex gap-2">
            {[goal.monthlyContribution, 1000, 5000].map((p, i) => (
              <button
                key={i}
                onClick={() => setAmount(String(Math.round(p)))}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs transition hover:bg-white/10"
              >
                {formatCurrency(p)}
              </button>
            ))}
          </div>
        </div>

        <Button variant="gradient" className="w-full" onClick={submit}>
          Пополнить
        </Button>
      </DialogContent>
    </Dialog>
  );
}
