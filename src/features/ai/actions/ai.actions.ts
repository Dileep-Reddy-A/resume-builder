"use server";

/**
 * AI Server Actions.
 * Thin wrappers that authenticate the caller and delegate to the AI service.
 */

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import * as aiService from "@/application/ai/ai.service";
import type { ActionResult } from "@/types";
import type {
  GenerateSuggestionInput,
  GenerateSuggestionOutput,
  TailorResumeOutput,
} from "@/application/ai/ai.service";
import { logger } from "@/lib/logger";

async function requireSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) throw new Error("Unauthorized");
  return session.user;
}

export async function generateSuggestionsAction(
  input: GenerateSuggestionInput,
): Promise<ActionResult<GenerateSuggestionOutput>> {
  try {
    await requireSession();
    const result = await aiService.generateResumeSuggestions(input);
    return { status: "success", data: result };
  } catch (error) {
    logger.error("AI generation failed", { error });
    return { status: "error", message: "AI generation failed. Please try again." };
  }
}

export async function tailorResumeAction(
  resumeSummary: string,
  jobDescription: string,
): Promise<ActionResult<TailorResumeOutput>> {
  try {
    await requireSession();
    const result = await aiService.tailorResumeToJob({
      resumeSummary,
      jobDescription,
    });
    return { status: "success", data: result };
  } catch (error) {
    logger.error("AI tailoring failed", { error });
    return { status: "error", message: "AI tailoring failed. Please try again." };
  }
}
