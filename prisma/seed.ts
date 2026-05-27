/**
 * Seeds a Supabase/Postgres database with realistic demo data.
 *
 * Run:  npm run seed        (requires DATABASE_URL + DIRECT_URL in .env)
 *
 * It reuses the exact same demo dataset the app uses in demo mode
 * (src/lib/demo.ts), so the hosted and offline experiences match.
 */
import { PrismaClient, Prisma } from "@prisma/client";
import {
  demoAchievements,
  demoDebts,
  demoFeed,
  demoGoals,
  demoNotifications,
  demoProfile,
  demoStreak,
  demoTransactions,
} from "../src/lib/demo";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Debt Slayer…");

  // 1) Demo user
  const user = await prisma.user.upsert({
    where: { email: demoProfile.email },
    update: {},
    create: {
      email: demoProfile.email,
      name: demoProfile.name,
      level: demoProfile.level,
      xp: demoProfile.xp,
      xpToNext: demoProfile.xpToNext,
      monthlyIncome: demoProfile.monthlyIncome,
      currency: demoProfile.currency,
      onboarded: true,
    },
  });

  // Clean prior demo rows so re-seeding is idempotent.
  await prisma.$transaction([
    prisma.debt.deleteMany({ where: { userId: user.id } }),
    prisma.goal.deleteMany({ where: { userId: user.id } }),
    prisma.transaction.deleteMany({ where: { userId: user.id } }),
    prisma.notification.deleteMany({ where: { userId: user.id } }),
  ]);

  // 2) Debts
  await prisma.debt.createMany({
    data: demoDebts.map((d) => ({
      userId: user.id,
      name: d.name,
      type: d.type,
      balance: d.balance,
      originalBalance: d.originalBalance,
      apr: d.apr,
      minPayment: d.minPayment,
      dueDay: d.dueDay,
    })),
  });

  // 3) Goals
  for (const g of demoGoals) {
    await prisma.goal.create({
      data: {
        userId: user.id,
        name: g.name,
        type: g.type,
        targetAmount: g.targetAmount,
        currentAmount: g.currentAmount,
        targetDate: new Date(g.targetDate),
        monthlyContribution: g.monthlyContribution,
        emoji: g.emoji,
        milestones: g.milestones as unknown as Prisma.InputJsonValue,
      },
    });
  }

  // 4) Transactions
  await prisma.transaction.createMany({
    data: demoTransactions.map((t) => ({
      userId: user.id,
      type: t.type,
      category: t.category,
      amount: t.amount,
      merchant: t.merchant,
      note: t.note,
      date: new Date(t.date),
    })),
  });

  // 5) Notifications
  await prisma.notification.createMany({
    data: demoNotifications.map((n) => ({
      userId: user.id,
      kind: n.kind,
      title: n.title,
      body: n.body,
      read: n.read,
      createdAt: new Date(n.date),
    })),
  });

  // 6) Streak
  await prisma.streak.upsert({
    where: { userId: user.id },
    update: { current: demoStreak.current, longest: demoStreak.longest, history: demoStreak.history },
    create: {
      userId: user.id,
      current: demoStreak.current,
      longest: demoStreak.longest,
      lastCheckIn: new Date(demoStreak.lastCheckIn),
      history: demoStreak.history,
    },
  });

  // 7) Global achievements catalog + this user's progress
  for (const a of demoAchievements) {
    const achievement = await prisma.achievement.upsert({
      where: { key: a.id },
      update: { title: a.title, description: a.description, emoji: a.emoji, category: a.category, xp: a.xp },
      create: {
        key: a.id,
        title: a.title,
        description: a.description,
        emoji: a.emoji,
        category: a.category,
        xp: a.xp,
      },
    });
    await prisma.userAchievement.upsert({
      where: { userId_achievementId: { userId: user.id, achievementId: achievement.id } },
      update: { unlocked: a.unlocked, progress: a.progress },
      create: {
        userId: user.id,
        achievementId: achievement.id,
        unlocked: a.unlocked,
        unlockedAt: a.unlockedAt ? new Date(a.unlockedAt) : null,
        progress: a.progress,
      },
    });
  }

  // 8) Global daily feed
  const feedCount = await prisma.dailyFeed.count();
  if (feedCount === 0) {
    await prisma.dailyFeed.createMany({
      data: demoFeed.map((f) => ({
        kind: f.kind,
        title: f.title,
        body: f.body,
        author: f.author,
        source: f.source,
        readMinutes: f.readMinutes,
        accent: f.accent,
        likes: f.likes,
      })),
    });
  }

  console.log(`✅ Seeded user ${user.email} with ${demoDebts.length} debts, ${demoGoals.length} goals, ${demoFeed.length} feed items.`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
