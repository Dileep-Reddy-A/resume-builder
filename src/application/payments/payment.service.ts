/**
 * Payment Application Service.
 *
 * Orchestrates Stripe Checkout for PDF exports. Stripe is treated as an
 * external dependency — this service owns the integration contract.
 *
 * Flow:
 * 1. User clicks "Export PDF"
 * 2. createCheckoutSession() creates a Stripe session + PENDING PdfExport record
 * 3. User pays on Stripe Checkout hosted page
 * 4. Stripe delivers checkout.session.completed webhook
 * 5. handleWebhookEvent() verifies signature and marks export PAID
 * 6. User polls getExportStatus() until PAID
 * 7. PDF is streamed from /api/resume/[id]/export/pdf
 */

import { stripe } from "@/lib/stripe";
import { pdfExportRepository } from "@/infrastructure/repositories/pdf-export.repository";
import { resumeRepository } from "@/infrastructure/repositories/resume.repository";
import {
  ResumeNotFoundError,
  ResumeOwnershipError,
  PdfExportNotPaidError,
} from "@/domain/resume/errors/resume-errors";
import { serverEnv } from "@/config/env";
import { logger } from "@/lib/logger";
import { clientEnv } from "@/config/env";

type CountryCode = "US" | "GB" | "IN";

const PRICE_MAP: Record<CountryCode, string> = {
  US: serverEnv.STRIPE_PRICE_ID_USD,
  GB: serverEnv.STRIPE_PRICE_ID_GBP,
  IN: serverEnv.STRIPE_PRICE_ID_INR,
};

function getPriceId(countryCode: string): string {
  const code = countryCode.toUpperCase() as CountryCode;
  return PRICE_MAP[code] ?? PRICE_MAP["US"];
}

export async function createCheckoutSession(resumeId: string, userId: string, countryCode: string) {
  const resume = await resumeRepository.findById(resumeId);
  if (!resume) throw new ResumeNotFoundError(resumeId);
  if (resume.userId !== userId) throw new ResumeOwnershipError(resumeId);

  const appUrl = clientEnv.NEXT_PUBLIC_APP_URL;
  const priceId = getPriceId(countryCode);

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/editor/${resumeId}?export=success&session={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/editor/${resumeId}?export=cancelled`,
    metadata: { resumeId, userId },
  });

  await pdfExportRepository.create({
    resumeId,
    userId,
    stripeSessionId: session.id,
  });

  logger.info("Checkout session created", { resumeId, userId, sessionId: session.id });

  return { sessionUrl: session.url, sessionId: session.id };
}

export async function handleWebhookEvent(rawBody: string, signature: string) {
  let event: ReturnType<typeof stripe.webhooks.constructEvent>;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, serverEnv.STRIPE_WEBHOOK_SECRET);
  } catch {
    logger.warn("Stripe webhook signature verification failed");
    throw new Error("Invalid webhook signature");
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const marked = await pdfExportRepository.markPaid(session.id);

    if (marked) {
      logger.info("PDF export marked paid", { sessionId: session.id });
    } else {
      logger.warn("Duplicate or unknown session in webhook", { sessionId: session.id });
    }
  }
}

export async function getExportStatus(sessionId: string, userId: string) {
  const record = await pdfExportRepository.findBySessionId(sessionId);
  if (!record) return null;

  // Never expose another user's export status
  if (record.userId !== userId) throw new ResumeOwnershipError(record.resumeId);

  return { status: record.status, sessionId: record.stripeSessionId };
}

export async function verifyExportPaid(resumeId: string, sessionId: string, userId: string) {
  const record = await pdfExportRepository.findBySessionId(sessionId);

  if (!record || record.resumeId !== resumeId || record.userId !== userId) {
    throw new ResumeOwnershipError(resumeId);
  }

  if (record.status !== "PAID") {
    throw new PdfExportNotPaidError(sessionId);
  }
}
