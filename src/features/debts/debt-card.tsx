"use client";

import { Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEBT_META } from "./debt-meta";
import { useAppStore } from "@/store/useAppStore";
import { formatCurrency, formatPercent } from "@/utils/format";
import type { Debt } from "@/types";
import { cn } from "@/lib/utils";

export function DebtCard({ debt, onPay }: { debt: Debt; onPay: (d: Debt) => void }) {
  const removeDebt = useAppStore((s) => s.removeDebt);
  const meta = DEBT_META[debt.type];
  const Icon = meta.icon;
  const paid = Math.max(0, debt.originalBalance - debt.balance);
  const progress = debt.originalBalance > 0 ? (paid / debt.originalBalance) * 100 : 0;
  const highApr = debt.apr >= 20;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={cn("grid h-10 w-10 place-items-center rounded-2xl", meta.tone)}>
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold leading-tight">{debt.name}</p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <Badge variant={highApr ? "danger" : "outline"} className="text-[10px]">
                {formatPercent(debt.apr)} годовых
              </Badge>
              <span className="text-xs text-muted-foreground">мин {formatCurrency(debt.minPayment)}</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => removeDebt(debt.id)}
          className="text-muted-foreground/60 transition hover:text-destructive"
          aria-label="Удалить долг"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4">
        <div className="flex items-end justify-between">
          <p className="text-2xl font-bold tabular">{formatCurrency(debt.balance)}</p>
          <p className="text-xs text-muted-foreground">
            {formatPercent(progress, 0)} погашено
          </p>
        </div>
        <Progress value={progress} className="mt-2 h-2" />
      </div>

      <div className="mt-4 flex gap-2">
        <Button variant="gradient" size="sm" className="flex-1" onClick={() => onPay(debt)}>
          Внести платёж
        </Button>
      </div>
    </Card>
  );
}
