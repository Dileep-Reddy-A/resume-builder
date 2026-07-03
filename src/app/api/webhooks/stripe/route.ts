/**
 * Stripe Webhook Handler.
 *
 * Must use a Route Handler (not Server Action) because:
 * 1. We need the raw request body for Stripe signature verification
 * 2. Stripe delivers via POST from an external service, not the browser
 *
 * Stripe requires the raw body bytes — do not parse as JSON before passing
 * to constructEvent(). Next.js body parsing must be disabled for this route.
 */

import { type NextRequest, NextResponse } from "next/server";
import { handleWebhookEvent } from "@/application/payments/payment.service";
import { logger } from "@/lib/logger";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    logger.warn("Stripe webhook received without signature");
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let rawBody: string;

  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: "Failed to read body" }, { status: 400 });
  }

  try {
    await handleWebhookEvent(rawBody, signature);
    return NextResponse.json({ received: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("Stripe webhook processing failed", { error: message });

    if (message === "Invalid webhook signature") {
      return NextResponse.json({ error: message }, { status: 400 });
    }

    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
