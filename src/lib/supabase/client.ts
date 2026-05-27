"use client";

import { createBrowserClient } from "@supabase/ssr";
import { publicFlags } from "@/lib/env";

/**
 * Browser Supabase client. Returns null in demo mode (no keys) so callers
 * can fall back to the local Zustand store.
 */
export function createClient() {
  if (!publicFlags.hasSupabase) return null;
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
