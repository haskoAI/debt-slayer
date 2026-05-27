import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getContext, listGoals } from "@/services/repository";

export const runtime = "nodejs";

export async function GET() {
  const ctx = await getContext();
  const goals = await listGoals(ctx);
  return NextResponse.json({ goals, demo: ctx.demo });
}

export async function POST(req: NextRequest) {
  const ctx = await getContext();
  const body = await req.json();

  if (ctx.demo || !prisma || !ctx.userId) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const goal = await prisma.goal.create({
    data: {
      userId: ctx.userId,
      name: body.name,
      type: body.type ?? "SAVINGS",
      targetAmount: Number(body.targetAmount),
      currentAmount: Number(body.currentAmount ?? 0),
      targetDate: new Date(body.targetDate),
      monthlyContribution: Number(body.monthlyContribution ?? 0),
      emoji: body.emoji ?? "🎯",
      milestones: body.milestones ?? [],
    },
  });
  return NextResponse.json({ goal });
}
