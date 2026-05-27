import type { SpendingCategory } from "@/types";

export const CATEGORY_META: Record<SpendingCategory, { label: string; color: string }> = {
  GROCERIES: { label: "Продукты", color: "#10b981" },
  DINING: { label: "Кафе и рестораны", color: "#f59e0b" },
  TRANSPORT: { label: "Транспорт", color: "#8b5cf6" },
  HOUSING: { label: "Жильё", color: "#3b82f6" },
  UTILITIES: { label: "Коммуналка", color: "#06b6d4" },
  ENTERTAINMENT: { label: "Развлечения", color: "#ec4899" },
  SHOPPING: { label: "Покупки", color: "#f43f5e" },
  HEALTH: { label: "Здоровье", color: "#14b8a6" },
  SUBSCRIPTIONS: { label: "Подписки", color: "#a855f7" },
  DEBT_PAYMENT: { label: "Платёж по долгу", color: "#ef4444" },
  SAVINGS: { label: "Накопления", color: "#22c55e" },
  INCOME: { label: "Доход", color: "#84cc16" },
  OTHER: { label: "Другое", color: "#94a3b8" },
};

export function categoryLabel(c: string) {
  return CATEGORY_META[c as SpendingCategory]?.label ?? c;
}
export function categoryColor(c: string) {
  return CATEGORY_META[c as SpendingCategory]?.color ?? "#94a3b8";
}
