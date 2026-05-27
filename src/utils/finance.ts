/**
 * Pure financial math. No I/O, fully testable, runs on client or server.
 * Powers the debt payoff strategies, the future simulator and the score.
 */
import type {
  Debt,
  FinancialScore,
  FutureYear,
  Goal,
  PayoffMonth,
  PayoffPlan,
  PayoffStrategy,
  Transaction,
} from "@/types";

const MONTHLY = (apr: number) => apr / 100 / 12;

export function totalDebt(debts: Debt[]): number {
  return debts.reduce((sum, d) => sum + d.balance, 0);
}

export function totalMinPayments(debts: Debt[]): number {
  return debts.reduce((sum, d) => sum + d.minPayment, 0);
}

export function weightedApr(debts: Debt[]): number {
  const total = totalDebt(debts);
  if (total === 0) return 0;
  return debts.reduce((sum, d) => sum + d.apr * (d.balance / total), 0);
}

/**
 * Simulate paying off all debts using a strategy.
 * The "extra" budget on top of the sum of minimums is rolled onto the
 * focus debt (snowball: smallest balance first; avalanche: highest APR first).
 * When a debt is cleared its payment cascades to the next focus debt.
 */
export function simulatePayoff(
  debts: Debt[],
  monthlyBudget: number,
  strategy: PayoffStrategy,
): PayoffPlan {
  const working = debts
    .filter((d) => d.balance > 0)
    .map((d) => ({ ...d }));

  const minSum = totalMinPayments(working);
  // Never let the budget fall below the required minimums.
  const budget = Math.max(monthlyBudget, minSum);

  const schedule: PayoffMonth[] = [];
  const order: PayoffPlan["order"] = [];
  let month = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  const start = new Date();

  const focusSort = (a: Debt, b: Debt) =>
    strategy === "snowball" ? a.balance - b.balance : b.apr - a.apr;

  // Cap the simulation so a hopeless budget can't loop forever.
  const MAX_MONTHS = 600;

  while (working.some((d) => d.balance > 0.01) && month < MAX_MONTHS) {
    month += 1;
    let available = budget;
    let interestThisMonth = 0;
    let principalThisMonth = 0;

    // 1) Accrue interest, pay minimums.
    for (const d of working) {
      if (d.balance <= 0) continue;
      const interest = d.balance * MONTHLY(d.apr);
      d.balance += interest;
      interestThisMonth += interest;
      const pay = Math.min(d.minPayment, d.balance, available);
      d.balance -= pay;
      available -= pay;
      principalThisMonth += pay - interest > 0 ? pay - interest : 0;
    }

    // 2) Throw everything that's left at the focus debt(s).
    const focusOrder = working.filter((d) => d.balance > 0).sort(focusSort);
    for (const d of focusOrder) {
      if (available <= 0) break;
      const pay = Math.min(available, d.balance);
      d.balance -= pay;
      available -= pay;
      principalThisMonth += pay;
    }

    // 3) Record any debts cleared this month.
    for (const d of working) {
      if (d.balance <= 0.01 && !order.find((o) => o.debtId === d.id)) {
        order.push({ debtId: d.id, name: d.name, clearedMonth: month });
        d.balance = 0;
      }
    }

    totalInterest += interestThisMonth;
    totalPaid += budget - available;

    const date = new Date(start.getFullYear(), start.getMonth() + month, 1);
    schedule.push({
      month,
      label: date.toLocaleDateString("ru-RU", { month: "short", year: "2-digit" }),
      totalBalance: Math.round(working.reduce((s, d) => s + Math.max(0, d.balance), 0)),
      interestPaid: Math.round(interestThisMonth),
      principalPaid: Math.round(principalThisMonth),
    });
  }

  const debtFree = new Date(start.getFullYear(), start.getMonth() + month, 1);

  return {
    strategy,
    months: month,
    debtFreeDate: debtFree.toISOString(),
    totalInterest: Math.round(totalInterest),
    totalPaid: Math.round(totalPaid),
    monthlyBudget: budget,
    schedule,
    order,
  };
}

/** Compare both strategies; returns avalanche savings vs snowball. */
export function compareStrategies(debts: Debt[], budget: number) {
  const snowball = simulatePayoff(debts, budget, "snowball");
  const avalanche = simulatePayoff(debts, budget, "avalanche");
  return {
    snowball,
    avalanche,
    interestSaved: Math.max(0, snowball.totalInterest - avalanche.totalInterest),
    monthsSaved: Math.max(0, snowball.months - avalanche.months),
  };
}

/**
 * Compound growth projection with regular monthly contributions.
 * Interest compounds monthly; contributions are made at month end.
 */
export function simulateFuture(opts: {
  initial: number;
  monthlyContribution: number;
  annualReturn: number; // percent, e.g. 7
  years: number;
  currentAge?: number;
}): FutureYear[] {
  const { initial, monthlyContribution, annualReturn, years, currentAge } = opts;
  const r = annualReturn / 100 / 12;
  let balance = initial;
  let contributions = initial;
  const out: FutureYear[] = [
    {
      year: 0,
      age: currentAge,
      contributions: Math.round(contributions),
      balance: Math.round(balance),
      interest: 0,
    },
  ];

  let cumulativeInterest = 0;
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      const interest = balance * r;
      balance += interest + monthlyContribution;
      contributions += monthlyContribution;
      cumulativeInterest += interest;
    }
    out.push({
      year: y,
      age: currentAge ? currentAge + y : undefined,
      contributions: Math.round(contributions),
      balance: Math.round(balance),
      interest: Math.round(cumulativeInterest),
    });
  }
  return out;
}

/**
 * A transparent 0–100 financial health score.
 * Factors: debt-to-income, savings rate, emergency runway, on-track goals.
 */
export function computeScore(input: {
  monthlyIncome: number;
  debts: Debt[];
  transactions: Transaction[];
  goals: Goal[];
  savings: number;
}): FinancialScore {
  const { monthlyIncome, debts, goals, savings } = input;
  const income = Math.max(monthlyIncome, 1);

  // Debt-to-income (monthly minimums vs income). Lower is better.
  const dti = totalMinPayments(debts) / income;
  const dtiScore = clamp01(1 - dti / 0.43) * 100; // 43% DTI = floor

  // Savings rate proxy from emergency runway (months of income saved).
  const runway = savings / income;
  const runwayScore = clamp01(runway / 6) * 100; // 6 months = full marks

  // Goal momentum: average progress across active goals.
  const goalProgress =
    goals.length === 0
      ? 50
      : (goals.reduce((s, g) => s + g.currentAmount / Math.max(g.targetAmount, 1), 0) /
          goals.length) *
        100;

  // Interest burden: weighted APR penalty.
  const apr = weightedApr(debts);
  const aprScore = clamp01(1 - apr / 30) * 100;

  const factors = [
    { label: "Debt-to-income", value: Math.round(dtiScore), weight: 0.3 },
    { label: "Emergency runway", value: Math.round(runwayScore), weight: 0.3 },
    { label: "Goal momentum", value: Math.round(goalProgress), weight: 0.25 },
    { label: "Interest burden", value: Math.round(aprScore), weight: 0.15 },
  ];

  const score = Math.round(factors.reduce((s, f) => s + f.value * f.weight, 0));
  const grade: FinancialScore["grade"] =
    score >= 85 ? "A" : score >= 70 ? "B" : score >= 55 ? "C" : score >= 40 ? "D" : "F";

  return { score, grade, factors };
}

export function monthsToGoal(goal: Goal): number {
  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
  if (goal.monthlyContribution <= 0) return Infinity;
  return Math.ceil(remaining / goal.monthlyContribution);
}

export function spendingByCategory(transactions: Transaction[]) {
  const map = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== "EXPENSE") continue;
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }
  return [...map.entries()]
    .map(([category, amount]) => ({ category, amount: Math.round(amount) }))
    .sort((a, b) => b.amount - a.amount);
}

export function monthlyTotals(transactions: Transaction[]) {
  const income = transactions.filter((t) => t.type === "INCOME").reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === "EXPENSE").reduce((s, t) => s + t.amount, 0);
  return { income: Math.round(income), expense: Math.round(expense), net: Math.round(income - expense) };
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}
