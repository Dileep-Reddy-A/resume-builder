/**
 * Better Auth client — browser-side session hooks and auth actions.
 *
 * Import this only in Client Components ('use client').
 * Server Components and Server Actions use `auth` from `@/lib/auth` directly.
 */

import { createAuthClient } from "better-auth/client";
import { clientEnv } from "@/config/env";

export const authClient = createAuthClient({
  baseURL: clientEnv.NEXT_PUBLIC_APP_URL,
});

export const { signIn, signOut, signUp, useSession, getSession } = authClient;
