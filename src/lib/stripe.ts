/**
 * Stripe client singleton.
 *
 * We pin the API version so upgrades to the stripe npm package don't
 * silently change API behaviour in production.
 */

import Stripe from "stripe";
import { serverEnv } from "@/config/env";

export const stripe = new Stripe(serverEnv.STRIPE_SECRET_KEY, {
  apiVersion: "2026-06-24.dahlia",
  typescript: true,
});

export type { Stripe };
