import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getContext, listDebts } from "@/services/repository";

export const runtime = "nodejs";

export async function GET() {
  const ctx = await getContext();
  const debts = await listDebts(ctx);
  return NextResponse.json({ debts, demo: ctx.demo });
}

export async function POST(req: NextRequest) {
  const ctx = await getContext();
  const body = await req.json();

  if (ctx.demo || !prisma || !ctx.userId) {
    // Demo mode: persistence happens client-side in the Zustand store.
    return NextResponse.json({ ok: true, demo: true });
  }

  const debt = await prisma.debt.create({
    data: {
      userId: ctx.userId,
      name: body.name,
      type: body.type ?? "CREDIT_CARD",
      balance: Number(body.balance),
      originalBalance: Number(body.originalBalance ?? body.balance),
      apr: Number(body.apr),
      minPayment: Number(body.minPayment),
      dueDay: Number(body.dueDay ?? 1),
    },
  });
  return NextResponse.json({ debt });
}
