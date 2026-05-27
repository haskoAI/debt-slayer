import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { hasSupabase, env } from "@/lib/env";

/**
 * Server-side Supabase client bound to the request cookies.
 * Returns null in demo mode. Use inside Server Components, Route Handlers
 * and Server Actions.
 */
export async function createSupabaseServer() {
  if (!hasSupabase) return null;
  const cookieStore = await cookies();

  return createServerClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options?: CookieOptions }[]) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set({ name, value, ...options }),
          );
        } catch {
          // Called from a Server Component — safe to ignore, middleware refreshes.
        }
      },
    },
  });
}

/** Get the current authenticated user, or null in demo mode / when signed out. */
export async function getCurrentUser() {
  const supabase = await createSupabaseServer();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
