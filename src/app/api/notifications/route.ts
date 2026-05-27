import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getContext, listNotifications } from "@/services/repository";

export const runtime = "nodejs";

export async function GET() {
  const ctx = await getContext();
  const notifications = await listNotifications(ctx);
  return NextResponse.json({ notifications, demo: ctx.demo });
}

/** Mark a notification (or all) as read. */
export async function PATCH(req: NextRequest) {
  const ctx = await getContext();
  const { id, all } = await req.json();

  if (ctx.demo || !prisma || !ctx.userId) {
    return NextResponse.json({ ok: true, demo: true });
  }

  if (all) {
    await prisma.notification.updateMany({ where: { userId: ctx.userId }, data: { read: true } });
  } else if (id) {
    await prisma.notification.update({ where: { id }, data: { read: true } });
  }
  return NextResponse.json({ ok: true });
}
