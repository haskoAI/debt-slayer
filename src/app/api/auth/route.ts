import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";
import { hasSupabase } from "@/lib/env";

export const runtime = "nodejs";

/** GET /api/auth — current session/user, or demo flag when auth isn't configured. */
export async function GET() {
  if (!hasSupabase) return NextResponse.json({ demo: true, user: null });
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
  return NextResponse.json({ demo: false, user });
}

/** POST /api/auth — sign out. */
export async function POST() {
  const supabase = await createSupabaseServer();
  await supabase?.auth.signOut();
  return NextResponse.json({ ok: true });
}
