import { NextResponse } from "next/server";
import { getContext, listFeed } from "@/services/repository";

export const runtime = "nodejs";

export async function GET() {
  const ctx = await getContext();
  const feed = await listFeed(ctx);
  return NextResponse.json({ feed, demo: ctx.demo });
}
