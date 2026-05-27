"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/store/useAppStore";
import { DEBT_META, DEBT_TYPES } from "./debt-meta";
import type { DebtType } from "@/types";
import { cn } from "@/lib/utils";

export function AddDebtDialog({ trigger }: { trigger?: React.ReactNode }) {
  const addDebt = useAppStore((s) => s.addDebt);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    type: "CREDIT_CARD" as DebtType,
    balance: "",
    apr: "",
    minPayment: "",
    dueDay: "1",
  });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name || !form.balance) {
      toast.error("Укажите название и остаток, чтобы продолжить");
      return;
    }
    addDebt({
      name: form.name,
      type: form.type,
      balance: Number(form.balance),
      apr: Number(form.apr) || 0,
      minPayment: Number(form.minPayment) || Math.round(Number(form.balance) * 0.02),
      dueDay: Number(form.dueDay) || 1,
    });
    toast.success(`${form.name} добавлен ⚔️`, { description: "Пора построить план погашения." });
    setForm({ name: "", type: "CREDIT_CARD", balance: "", apr: "", minPayment: "", dueDay: "1" });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="gradient" size="sm">
            <Plus className="h-4 w-4" /> Добавить долг
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Новый долг</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Тип</Label>
            <div className="grid grid-cols-4 gap-2">
              {DEBT_TYPES.map((t) => {
                const Meta = DEBT_META[t];
                const Icon = Meta.icon;
                const active = form.type === t;
                return (
                  <button
                    key={t}
                    onClick={() => set("type", t)}
                    className={cn(
                      "flex flex-col items-center gap-1 rounded-2xl border p-2.5 text-[10px] transition",
                      active
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {Meta.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="d-name">Название</Label>
            <Input id="d-name" placeholder="Кредитная карта Сбер" value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="d-balance">Остаток</Label>
              <Input id="d-balance" inputMode="decimal" placeholder="80000" value={form.balance} onChange={(e) => set("balance", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="d-apr">Ставка %</Label>
              <Input id="d-apr" inputMode="decimal" placeholder="24.9" value={form.apr} onChange={(e) => set("apr", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="d-min">Мин. платёж</Label>
              <Input id="d-min" inputMode="decimal" placeholder="2400" value={form.minPayment} onChange={(e) => set("minPayment", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="d-due">День платежа</Label>
              <Input id="d-due" inputMode="numeric" placeholder="15" value={form.dueDay} onChange={(e) => set("dueDay", e.target.value)} />
            </div>
          </div>
        </div>

        <Button variant="gradient" onClick={submit} className="w-full">
          Добавить долг
        </Button>
      </DialogContent>
    </Dialog>
  );
}
