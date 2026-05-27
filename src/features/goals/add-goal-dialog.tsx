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
import type { GoalType } from "@/types";
import { cn } from "@/lib/utils";

const GOAL_PRESETS: { type: GoalType; emoji: string; label: string }[] = [
  { type: "EMERGENCY_FUND", emoji: "🛟", label: "Подушка" },
  { type: "SAVINGS", emoji: "💰", label: "Накопления" },
  { type: "INVESTMENT", emoji: "📈", label: "Инвестиции" },
  { type: "PURCHASE", emoji: "🎯", label: "Покупка" },
];

export function AddGoalDialog({ trigger }: { trigger?: React.ReactNode }) {
  const addGoal = useAppStore((s) => s.addGoal);
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState(GOAL_PRESETS[0]);
  const [form, setForm] = useState({ name: "", target: "", monthly: "", months: "12" });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name || !form.target) {
      toast.error("Укажите название и целевую сумму");
      return;
    }
    const months = Number(form.months) || 12;
    const targetDate = new Date();
    targetDate.setMonth(targetDate.getMonth() + months);
    addGoal({
      name: form.name,
      type: preset.type,
      emoji: preset.emoji,
      targetAmount: Number(form.target),
      currentAmount: 0,
      monthlyContribution: Number(form.monthly) || Math.round(Number(form.target) / months),
      targetDate: targetDate.toISOString(),
    });
    toast.success(`${preset.emoji} ${form.name} создана!`, { description: "Идём к цели." });
    setForm({ name: "", target: "", monthly: "", months: "12" });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="gradient" size="sm">
            <Plus className="h-4 w-4" /> Новая цель
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Новая цель</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Тип</Label>
            <div className="grid grid-cols-4 gap-2">
              {GOAL_PRESETS.map((p) => (
                <button
                  key={p.type}
                  onClick={() => setPreset(p)}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-2xl border p-3 text-[11px] transition",
                    preset.type === p.type
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10",
                  )}
                >
                  <span className="text-lg">{p.emoji}</span>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="g-name">Название</Label>
            <Input id="g-name" placeholder="Подушка безопасности" value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="g-target">Цель</Label>
              <Input id="g-target" inputMode="decimal" placeholder="170000" value={form.target} onChange={(e) => set("target", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="g-monthly">В месяц</Label>
              <Input id="g-monthly" inputMode="decimal" placeholder="5000" value={form.monthly} onChange={(e) => set("monthly", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="g-months">Месяцев</Label>
              <Input id="g-months" inputMode="numeric" placeholder="12" value={form.months} onChange={(e) => set("months", e.target.value)} />
            </div>
          </div>
        </div>

        <Button variant="gradient" className="w-full" onClick={submit}>
          Создать цель
        </Button>
      </DialogContent>
    </Dialog>
  );
}
