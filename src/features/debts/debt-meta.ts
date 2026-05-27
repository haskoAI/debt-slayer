import { CreditCard, Car, GraduationCap, Home, HeartPulse, Landmark, Wallet } from "lucide-react";
import type { DebtType } from "@/types";

export const DEBT_META: Record<DebtType, { label: string; icon: typeof CreditCard; tone: string }> = {
  CREDIT_CARD: { label: "Кредитная карта", icon: CreditCard, tone: "text-rose-400 bg-rose-500/10" },
  LOAN: { label: "Кредит", icon: Landmark, tone: "text-amber-400 bg-amber-500/10" },
  STUDENT: { label: "Образование", icon: GraduationCap, tone: "text-sky-400 bg-sky-500/10" },
  MORTGAGE: { label: "Ипотека", icon: Home, tone: "text-emerald-400 bg-emerald-500/10" },
  AUTO: { label: "Авто", icon: Car, tone: "text-violet-400 bg-violet-500/10" },
  MEDICAL: { label: "Медицина", icon: HeartPulse, tone: "text-pink-400 bg-pink-500/10" },
  OTHER: { label: "Другое", icon: Wallet, tone: "text-slate-300 bg-white/10" },
};

export const DEBT_TYPES = Object.keys(DEBT_META) as DebtType[];
