"use server";

/**
 * Resume Server Actions.
 *
 * These are the entry points for all resume mutations from the client.
 * Every action:
 * 1. Authenticates the caller
 * 2. Validates input with Zod
 * 3. Delegates to the application service
 * 4. Returns an ActionResult discriminated union
 *
 * The presentation layer (components, hooks) never calls services directly.
 */

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import * as resumeService from "@/application/resume/resume.service";
import {
  personalInfoSchema,
  resumeSettingsSchema,
  createResumeSchema,
  addSectionSchema,
  reorderSchema,
} from "@/features/resume/schemas/resume.schemas";
import {
  ResumeNotFoundError,
  ResumeOwnershipError,
  ResumeLimitExceededError,
} from "@/domain/resume/errors/resume-errors";
import { logger } from "@/lib/logger";
import type { ActionResult } from "@/types";
import type { SectionItemContent, SectionType } from "@/types/resume";
import type { ResumeSummary } from "@/types/resume";

// ─── Auth Helper ──────────────────────────────────────────────────────────────

async function requireSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  return session.user;
}

function handleDomainError(error: unknown): ActionResult<never> {
  if (error instanceof ResumeLimitExceededError) {
    return { status: "error", message: error.message };
  }
  if (error instanceof ResumeOwnershipError) {
    return { status: "error", message: "Access denied" };
  }
  if (error instanceof ResumeNotFoundError) {
    return { status: "error", message: "Resume not found" };
  }

  logger.error("Unexpected error in resume action", { error });
  return { status: "error", message: "Something went wrong. Please try again." };
}

// ─── Resume CRUD ──────────────────────────────────────────────────────────────

export async function createResumeAction(
  _prev: ActionResult<{ id: string }>,
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  try {
    const user = await requireSession();
    const parsed = createResumeSchema.safeParse({
      title: formData.get("title"),
    });

    if (!parsed.success) {
      return {
        status: "error",
        message: "Validation failed",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    const resume = await resumeService.createResume(user.id, parsed.data.title);
    revalidatePath("/dashboard");

    return { status: "success", data: { id: resume.id } };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function updatePersonalInfoAction(
  resumeId: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    const parsed = personalInfoSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!parsed.success) {
      return {
        status: "error",
        message: "Validation failed",
        fieldErrors: parsed.error.flatten().fieldErrors,
      };
    }

    await resumeService.updateResumePersonalInfo(resumeId, user.id, parsed.data);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function updateResumeSettingsAction(
  resumeId: string,
  data: { templateId?: string; themeColor?: string; isPublic?: boolean },
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    const parsed = resumeSettingsSchema.partial().safeParse(data);

    if (!parsed.success) {
      return { status: "error", message: "Invalid settings" };
    }

    await resumeService.updateResumeSettings(resumeId, user.id, parsed.data);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function deleteResumeAction(resumeId: string): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.deleteResume(resumeId, user.id);
    revalidatePath("/dashboard");

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function listResumesAction(): Promise<ActionResult<ResumeSummary[]>> {
  try {
    const user = await requireSession();
    const resumes = await resumeService.listResumes(user.id);
    return { status: "success", data: resumes };
  } catch (error) {
    return handleDomainError(error);
  }
}

// ─── Sections ─────────────────────────────────────────────────────────────────

export async function addSectionAction(
  resumeId: string,
  data: { type: SectionType; title: string },
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    const parsed = addSectionSchema.safeParse(data);

    if (!parsed.success) {
      return { status: "error", message: "Invalid section data" };
    }

    await resumeService.addSection(resumeId, user.id, parsed.data.type, parsed.data.title);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function updateSectionAction(
  resumeId: string,
  sectionId: string,
  data: { title?: string; isVisible?: boolean },
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.updateSection(resumeId, sectionId, user.id, data);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function deleteSectionAction(
  resumeId: string,
  sectionId: string,
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.deleteSection(resumeId, sectionId, user.id);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function reorderSectionsAction(
  resumeId: string,
  orderedIds: string[],
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    const parsed = reorderSchema.safeParse({ orderedIds });

    if (!parsed.success) {
      return { status: "error", message: "Invalid order data" };
    }

    await resumeService.reorderSections(resumeId, user.id, parsed.data.orderedIds);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

// ─── Section Items ─────────────────────────────────────────────────────────────

export async function addSectionItemAction(
  resumeId: string,
  sectionId: string,
  content: SectionItemContent,
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.addSectionItem(resumeId, sectionId, user.id, content);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function updateSectionItemAction(
  resumeId: string,
  sectionId: string,
  itemId: string,
  content: SectionItemContent,
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.updateSectionItem(resumeId, sectionId, itemId, user.id, content);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function deleteSectionItemAction(
  resumeId: string,
  sectionId: string,
  itemId: string,
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.deleteSectionItem(resumeId, sectionId, itemId, user.id);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

export async function reorderSectionItemsAction(
  resumeId: string,
  sectionId: string,
  orderedIds: string[],
): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.reorderSectionItems(resumeId, sectionId, user.id, orderedIds);
    revalidatePath(`/editor/${resumeId}`);

    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}

// ─── Version History ──────────────────────────────────────────────────────────

export async function saveVersionAction(resumeId: string, label?: string): Promise<ActionResult> {
  try {
    const user = await requireSession();
    await resumeService.saveVersion(resumeId, user.id, label);
    return { status: "success", data: undefined };
  } catch (error) {
    return handleDomainError(error);
  }
}
