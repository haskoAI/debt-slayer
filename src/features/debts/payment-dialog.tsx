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
import type { Debt } from "@/types";

export function PaymentDialog({
  debt,
  open,
  onOpenChange,
}: {
  debt: Debt | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const makePayment = useAppStore((s) => s.makePayment);
  const [amount, setAmount] = useState("");

  if (!debt) return null;

  const submit = () => {
    const value = Number(amount);
    if (!value || value <= 0) return;
    makePayment(debt.id, Math.min(value, debt.balance));
    const cleared = value >= debt.balance;
    toast.success(cleared ? `${debt.name} закрыт! 🏆` : `Платёж записан 💸`, {
      description: cleared
        ? "Минус один долг. Импульс — это всё."
        : `${formatCurrency(value)} в счёт «${debt.name}». +XP начислены.`,
    });
    setAmount("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Внести платёж</DialogTitle>
          <DialogDescription>
            {debt.name} · остаток {formatCurrency(debt.balance, { decimals: true })}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="pay-amount">Сумма</Label>
            <Input
              id="pay-amount"
              inputMode="decimal"
              autoFocus
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {[debt.minPayment, debt.minPayment * 2, debt.balance].map((preset, i) => (
              <button
                key={i}
                onClick={() => setAmount(String(Math.round(preset)))}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs transition hover:bg-white/10"
              >
                {i === 2 ? "Закрыть полностью" : formatCurrency(preset)}
              </button>
            ))}
          </div>
        </div>

        <Button variant="gradient" onClick={submit} className="w-full">
          Записать платёж
        </Button>
      </DialogContent>
    </Dialog>
  );
}
