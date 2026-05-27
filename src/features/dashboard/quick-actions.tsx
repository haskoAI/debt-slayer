"use client";

import Link from "next/link";
import { CalendarCheck, PiggyBank, Sparkles, Swords } from "lucide-react";
import { toast } from "sonner";
import { useAppStore } from "@/store/useAppStore";

/** Row of quick-action chips on the dashboard. */
export function QuickActions() {
  const checkIn = useAppStore((s) => s.checkIn);
  const streak = useAppStore((s) => s.streak);

  const handleCheckIn = () => {
    const today = new Date().toISOString().slice(0, 10);
    if (streak.lastCheckIn.slice(0, 10) === today) {
      toast("Сегодня уже отмечено 🔥", { description: `Серия ${streak.current} дн. держится крепко.` });
      return;
    }
    checkIn();
    toast.success("Отметка засчитана! +20 XP 🔥", { description: "Серия продлена. До завтра!" });
  };

  return (
    <div className="grid grid-cols-4 gap-2">
      <button
        onClick={handleCheckIn}
        className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
      >
        <CalendarCheck className="h-5 w-5 text-amber-400" />
        <span className="text-[11px] font-medium">Отметиться</span>
      </button>
      <ActionLink href="/debts" icon={<Swords className="h-5 w-5 text-emerald-400" />} label="Погасить долг" />
      <ActionLink href="/goals" icon={<PiggyBank className="h-5 w-5 text-sky-400" />} label="Отложить" />
      <ActionLink href="/coach" icon={<Sparkles className="h-5 w-5 text-violet-400" />} label="Спросить ИИ" />
    </div>
  );
}

function ActionLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
    >
      {icon}
      <span className="text-[11px] font-medium">{label}</span>
    </Link>
  );
}
