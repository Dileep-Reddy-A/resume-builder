/**
 * Type-safe environment variable access.
 *
 * All env vars are validated at startup. If a required variable is missing,
 * the application fails fast with a clear error rather than crashing at runtime.
 *
 * Server-only vars are never exposed to the client bundle.
 */

import { z } from "zod";

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  // Database
  DATABASE_URL: z.string().url("DATABASE_URL must be a valid URL"),

  // Better Auth
  BETTER_AUTH_SECRET: z.string().min(32, "BETTER_AUTH_SECRET must be at least 32 characters"),
  BETTER_AUTH_URL: z.string().url("BETTER_AUTH_URL must be a valid URL"),

  // Google OAuth
  GOOGLE_CLIENT_ID: z.string().min(1, "GOOGLE_CLIENT_ID is required"),
  GOOGLE_CLIENT_SECRET: z.string().min(1, "GOOGLE_CLIENT_SECRET is required"),

  // Anthropic
  ANTHROPIC_API_KEY: z.string().startsWith("sk-ant-"),

  // Stripe
  STRIPE_SECRET_KEY: z.string().startsWith("sk_"),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith("whsec_"),
  STRIPE_PRICE_ID_USD: z.string().startsWith("price_"),
  STRIPE_PRICE_ID_GBP: z.string().startsWith("price_"),
  STRIPE_PRICE_ID_INR: z.string().startsWith("price_"),

  // Supabase Storage
  SUPABASE_URL: z.string().url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
});

const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z
    .string()
    .url("NEXT_PUBLIC_APP_URL must be a valid URL")
    .default("http://localhost:3000"),
});

function validateServerEnv() {
  const result = serverEnvSchema.safeParse(process.env);

  if (!result.success) {
    const formatted = result.error.format();
    console.error("❌ Invalid environment variables:", formatted);
    throw new Error("Invalid environment variables. Check server logs.");
  }

  return result.data;
}

function validateClientEnv() {
  const result = clientEnvSchema.safeParse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });

  if (!result.success) {
    const formatted = result.error.format();
    console.error("❌ Invalid public environment variables:", formatted);
    throw new Error("Invalid public environment variables.");
  }

  return result.data;
}

// Server env is validated lazily to avoid running during client-side builds.
// The `typeof window === 'undefined'` guard ensures this never runs in the browser.
export const serverEnv = typeof window === "undefined" ? validateServerEnv() : ({} as never);

export const clientEnv = validateClientEnv();
