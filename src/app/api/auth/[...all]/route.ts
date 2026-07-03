/**
 * Better Auth catch-all route handler.
 * All auth endpoints (/api/auth/sign-in, /api/auth/sign-up, /api/auth/callback/google, etc.)
 * are handled by Better Auth here.
 */

import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth.handler);
