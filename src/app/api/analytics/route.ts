import { NextResponse } from "next/server";
import { getContext, listTransactions, listDebts, listGoals } from "@/services/repository";
import { monthlyTotals, spendingByCategory, computeScore, totalDebt } from "@/utils/finance";
import type { Debt, Goal, Transaction } from "@/types";
import { demoProfile } from "@/lib/demo";

export const runtime = "nodejs";

/**
 * GET /api/analytics — server-computed spending breakdown, cash flow and score.
 * Mirrors the client-side useFinancials hook so external clients get the same
 * numbers without recomputing in the browser.
 */
export async function GET() {
  const ctx = await getContext();
  const [transactions, debts, goals] = await Promise.all([
    listTransactions(ctx) as Promise<Transaction[]>,
    listDebts(ctx) as Promise<Debt[]>,
    listGoals(ctx) as Promise<Goal[]>,
  ]);

  const savings = goals.reduce((s, g) => s + g.currentAmount, 0);
  const score = computeScore({
    monthlyIncome: demoProfile.monthlyIncome,
    debts,
    transactions,
    goals,
    savings,
  });

  return NextResponse.json({
    demo: ctx.demo,
    flows: monthlyTotals(transactions),
    categories: spendingByCategory(transactions),
    totalDebt: totalDebt(debts),
    savings,
    score,
  });
}
