"use server";

/**
 * Payment Server Actions.
 */

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import * as paymentService from "@/application/payments/payment.service";
import type { ActionResult } from "@/types";
import { logger } from "@/lib/logger";

async function requireSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) throw new Error("Unauthorized");
  return session.user;
}

export async function createCheckoutSessionAction(
  resumeId: string,
  countryCode: string,
): Promise<ActionResult<{ sessionUrl: string; sessionId: string }>> {
  try {
    const user = await requireSession();
    const result = await paymentService.createCheckoutSession(resumeId, user.id, countryCode);

    if (!result.sessionUrl) {
      return { status: "error", message: "Failed to create checkout session" };
    }

    return {
      status: "success",
      data: { sessionUrl: result.sessionUrl, sessionId: result.sessionId },
    };
  } catch (error) {
    logger.error("Checkout session creation failed", { error });
    return { status: "error", message: "Payment setup failed. Please try again." };
  }
}

export async function getExportStatusAction(
  sessionId: string,
): Promise<ActionResult<{ status: string; sessionId: string } | null>> {
  try {
    const user = await requireSession();
    const result = await paymentService.getExportStatus(sessionId, user.id);
    return { status: "success", data: result };
  } catch (error) {
    logger.error("Export status check failed", { error });
    return { status: "error", message: "Failed to check export status." };
  }
}
