/**
 * Prisma client singleton with PostgreSQL driver adapter.
 *
 * Prisma 7 removed the binary query engine and requires a driver adapter.
 * We use @prisma/adapter-pg with a connection pool so connections are reused
 * across requests.
 *
 * The global singleton pattern prevents exhausting the connection pool
 * during Next.js hot-reloads in development.
 */

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { serverEnv } from "@/config/env";

function createPrismaClient() {
  const pool = new Pool({ connectionString: serverEnv.DATABASE_URL });
  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    log: serverEnv.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
}

declare global {
  var __prismaClient: PrismaClient | undefined;
}

export const prisma = globalThis.__prismaClient ?? createPrismaClient();

if (serverEnv.NODE_ENV !== "production") {
  globalThis.__prismaClient = prisma;
}
