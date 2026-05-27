/**
 * Debt Slayer — domain types.
 * These are the shapes used across the UI, stores, services and API.
 * They intentionally mirror the Prisma schema (see prisma/schema.prisma)
 * so the demo store and the database layer are interchangeable.
 */

export type DebtType = "CREDIT_CARD" | "LOAN" | "STUDENT" | "MORTGAGE" | "AUTO" | "MEDICAL" | "OTHER";

export type PayoffStrategy = "snowball" | "avalanche";

export interface Debt {
  id: string;
  name: string;
  type: DebtType;
  /** Current outstanding balance. */
  balance: number;
  /** Original principal, used for progress bars. */
  originalBalance: number;
  /** Annual percentage rate, e.g. 19.99 for 19.99%. */
  apr: number;
  /** Required minimum monthly payment. */
  minPayment: number;
  /** Day of month the payment is due (1-28). */
  dueDay: number;
  createdAt: string;
}

export type TransactionType = "INCOME" | "EXPENSE";

export type SpendingCategory =
  | "GROCERIES"
  | "DINING"
  | "TRANSPORT"
  | "HOUSING"
  | "UTILITIES"
  | "ENTERTAINMENT"
  | "SHOPPING"
  | "HEALTH"
  | "SUBSCRIPTIONS"
  | "DEBT_PAYMENT"
  | "SAVINGS"
  | "INCOME"
  | "OTHER";

export interface Transaction {
  id: string;
  type: TransactionType;
  category: SpendingCategory;
  amount: number;
  merchant: string;
  date: string;
  note?: string;
}

export type GoalType = "SAVINGS" | "EMERGENCY_FUND" | "INVESTMENT" | "PURCHASE" | "DEBT_FREE";

export interface GoalMilestone {
  id: string;
  label: string;
  amount: number;
  reached: boolean;
}

export interface Goal {
  id: string;
  name: string;
  type: GoalType;
  targetAmount: number;
  currentAmount: number;
  /** ISO date string for the target deadline. */
  targetDate: string;
  monthlyContribution: number;
  emoji: string;
  milestones: GoalMilestone[];
  createdAt: string;
}

export type AchievementCategory = "DEBT" | "SAVINGS" | "STREAK" | "LEARNING" | "MILESTONE";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  category: AchievementCategory;
  xp: number;
  unlocked: boolean;
  unlockedAt?: string;
  /** 0..1 progress toward unlocking, for locked achievements. */
  progress: number;
}

export type FeedKind = "TIP" | "BOOK" | "INVESTING" | "MINDSET" | "CHALLENGE";

export interface FeedItem {
  id: string;
  kind: FeedKind;
  title: string;
  body: string;
  author?: string;
  source?: string;
  readMinutes: number;
  accent: string; // tailwind gradient token
  liked: boolean;
  saved: boolean;
  likes: number;
}

export type ChatRole = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  /** Optional agent that produced the message. */
  agent?: AgentKind;
  pending?: boolean;
}

export type AgentKind = "coach" | "debt" | "spending" | "motivation";

export type NotificationKind = "INFO" | "WARNING" | "SUCCESS" | "MOTIVATION";

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  date: string;
  read: boolean;
}

export interface Streak {
  current: number;
  longest: number;
  /** ISO date of the last day the user checked in. */
  lastCheckIn: string;
  /** ISO date strings of completed days, last 30 days. */
  history: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  level: number;
  xp: number;
  /** XP needed to reach the next level. */
  xpToNext: number;
  monthlyIncome: number;
  currency: string;
  onboarded: boolean;
  joinedAt: string;
}

/** A single month in a debt payoff simulation. */
export interface PayoffMonth {
  month: number;
  label: string;
  totalBalance: number;
  interestPaid: number;
  principalPaid: number;
}

export interface PayoffPlan {
  strategy: PayoffStrategy;
  months: number;
  debtFreeDate: string;
  totalInterest: number;
  totalPaid: number;
  monthlyBudget: number;
  schedule: PayoffMonth[];
  /** Order in which debts are cleared. */
  order: { debtId: string; name: string; clearedMonth: number }[];
}

/** A single year in the compound-growth future simulation. */
export interface FutureYear {
  year: number;
  age?: number;
  contributions: number;
  balance: number;
  interest: number;
}

export interface FinancialScore {
  /** 0..100 overall financial health. */
  score: number;
  grade: "A" | "B" | "C" | "D" | "F";
  factors: { label: string; value: number; weight: number }[];
}
