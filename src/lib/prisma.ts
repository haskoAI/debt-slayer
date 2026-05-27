/**
 * Prisma client singleton. In dev, Next.js hot-reload would otherwise spawn
 * a new client per reload and exhaust the connection pool.
 *
 * Note: the client is only instantiated when DATABASE_URL is set, so the app
 * boots fine in demo mode without a database.
 */
import { PrismaClient } from "@prisma/client";
import { hasDatabase } from "@/lib/env";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma: PrismaClient | null = hasDatabase
  ? (globalForPrisma.prisma ??
    new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    }))
  : null;

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}
