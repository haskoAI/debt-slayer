/**
 * Centralised environment access + feature flags.
 * The whole app is built to degrade gracefully: with no keys set it runs
 * in DEMO MODE (offline AI + in-app demo data). These flags drive that.
 */

export const env = {
  openaiApiKey: process.env.OPENAI_API_KEY ?? "",
  openaiModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
  openaiBaseUrl: process.env.OPENAI_BASE_URL || undefined,

  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",

  databaseUrl: process.env.DATABASE_URL ?? "",

  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
} as const;

/** True when a real OpenAI key is configured. */
export const hasOpenAI = Boolean(env.openaiApiKey);

/** True when Supabase auth/db is configured. */
export const hasSupabase = Boolean(env.supabaseUrl && env.supabaseAnonKey);

/** True when a Postgres connection string is present (Prisma usable). */
export const hasDatabase = Boolean(env.databaseUrl);

/** Public flags safe to read on the client. */
export const publicFlags = {
  hasSupabase: Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  ),
};
