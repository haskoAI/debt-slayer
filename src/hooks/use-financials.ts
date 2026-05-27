"use client";

import { useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import {
  compareStrategies,
  computeScore,
  monthlyTotals,
  spendingByCategory,
  totalDebt,
  totalMinPayments,
  weightedApr,
} from "@/utils/finance";

/**
 * Derived financial figures computed from the store. Centralises the math so
 * every screen (dashboard, debts, analytics, coach context) stays consistent.
 */
export function useFinancials() {
  const profile = useAppStore((s) => s.profile);
  const debts = useAppStore((s) => s.debts);
  const transactions = useAppStore((s) => s.transactions);
  const goals = useAppStore((s) => s.goals);

  return useMemo(() => {
    const debtTotal = totalDebt(debts);
    const originalTotal = debts.reduce((s, d) => s + d.originalBalance, 0);
    const minPayments = totalMinPayments(debts);
    const savings = goals.reduce((s, g) => s + g.currentAmount, 0);
    const flows = monthlyTotals(transactions);

    // Default attack budget: minimums + 20% of net income (capped sensibly).
    const surplus = Math.max(0, profile.monthlyIncome - minPayments - flows.expense * 0.6);
    const suggestedBudget = Math.round(minPayments + Math.max(150, surplus * 0.5));

    const strategies = debtTotal > 0 ? compareStrategies(debts, suggestedBudget) : null;

    const score = computeScore({
      monthlyIncome: profile.monthlyIncome,
      debts,
      transactions,
      goals,
      savings,
    });

    const paidOff = Math.max(0, originalTotal - debtTotal);
    const payoffProgress = originalTotal > 0 ? paidOff / originalTotal : 0;

    return {
      debtTotal,
      originalTotal,
      paidOff,
      payoffProgress,
      minPayments,
      savings,
      apr: weightedApr(debts),
      flows,
      suggestedBudget,
      strategies,
      score,
      categories: spendingByCategory(transactions),
    };
  }, [profile, debts, transactions, goals]);
}

/** Compact, human-readable financial summary fed to the AI agents as context. */
export function buildAISummary(
  profile: { name: string; monthlyIncome: number; currency: string },
  fin: ReturnType<typeof useFinancials>,
): string {
  const debtLines =
    fin.debtTotal > 0
      ? `Общий долг: ${fmt(fin.debtTotal)} по всем долгам; минимальные платежи ${fmt(fin.minPayments)}/мес; средняя ставка ${fin.apr.toFixed(1)}% годовых.`
      : "Долгов сейчас не отслеживается.";
  return [
    `Месячный доход: ${fmt(profile.monthlyIncome)}.`,
    debtLines,
    `Накоплено на данный момент: ${fmt(fin.savings)}.`,
    `Индекс финансового здоровья: ${fin.score.score}/100 (оценка ${fin.score.grade}).`,
  ].join(" ");

  function fmt(n: number) {
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: profile.currency,
      maximumFractionDigits: 0,
    }).format(n);
  }
}
