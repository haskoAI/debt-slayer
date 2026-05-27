// NOTE: server-only. Bridges the production data layer (Prisma + Supabase auth)
// with demo mode. Every getter returns real data when a user is authenticated
// and a database is configured, and falls back to the in-app demo dataset
// otherwise — so the API routes behave sensibly in every environment.
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/supabase/server";
import {
  demoDebts,
  demoFeed,
  demoGoals,
  demoNotifications,
  demoTransactions,
} from "@/lib/demo";

export interface DataContext {
  userId: string | null;
  demo: boolean;
}

export async function getContext(): Promise<DataContext> {
  const user = await getCurrentUser();
  // We can only hit the DB when both a user and a Prisma client exist.
  const demo = !user || !prisma;
  return { userId: user?.id ?? null, demo };
}

export async function listDebts(ctx: DataContext) {
  if (ctx.demo || !prisma || !ctx.userId) return demoDebts;
  return prisma.debt.findMany({ where: { userId: ctx.userId }, orderBy: { balance: "asc" } });
}

export async function listGoals(ctx: DataContext) {
  if (ctx.demo || !prisma || !ctx.userId) return demoGoals;
  return prisma.goal.findMany({ where: { userId: ctx.userId }, orderBy: { createdAt: "desc" } });
}

export async function listTransactions(ctx: DataContext) {
  if (ctx.demo || !prisma || !ctx.userId) return demoTransactions;
  return prisma.transaction.findMany({
    where: { userId: ctx.userId },
    orderBy: { date: "desc" },
    take: 100,
  });
}

export async function listFeed(ctx: DataContext) {
  if (ctx.demo || !prisma) return demoFeed;
  const items = await prisma.dailyFeed.findMany({ orderBy: { createdAt: "desc" }, take: 30 });
  return items.length ? items : demoFeed;
}

export async function listNotifications(ctx: DataContext) {
  if (ctx.demo || !prisma || !ctx.userId) return demoNotifications;
  return prisma.notification.findMany({
    where: { userId: ctx.userId },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
}
