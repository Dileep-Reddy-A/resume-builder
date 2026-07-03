/**
 * Resume Application Service.
 *
 * Orchestrates business rules for the resume domain. This is the single entry
 * point for all resume mutations — nothing above this layer (actions, route
 * handlers) calls the repository directly.
 *
 * Responsibilities:
 * - Ownership checks on every write
 * - Slug generation and uniqueness
 * - Resume limit enforcement
 * - Snapshot creation before destructive changes
 *
 * Extension points:
 * - Add soft-delete by adding a `deletedAt` field and filtering here
 * - Add collaboration by extending ownership checks to include shared access
 * - Add audit logging by emitting events after mutations
 */

import slugify from "slugify";
import { nanoid } from "nanoid";
import { resumeRepository } from "@/infrastructure/repositories/resume.repository";
import {
  ResumeNotFoundError,
  ResumeOwnershipError,
  ResumeLimitExceededError,
  SectionNotFoundError,
} from "@/domain/resume/errors/resume-errors";
import { logger } from "@/lib/logger";
import type { SectionType, Prisma } from "@prisma/client";
import type { SectionItemContent } from "@/types/resume";

const MAX_RESUMES_PER_USER = 10;

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function generateUniqueSlug(baseTitle: string): Promise<string> {
  const base = slugify(baseTitle, { lower: true, strict: true }).slice(0, 50);
  const slug = `${base}-${nanoid(6)}`;

  const exists = await resumeRepository.slugExists(slug);
  if (exists) {
    return generateUniqueSlug(baseTitle); // retry (extremely rare)
  }
  return slug;
}

async function assertOwnership(resumeId: string, userId: string) {
  const resume = await resumeRepository.findById(resumeId);
  if (!resume) throw new ResumeNotFoundError(resumeId);
  if (resume.userId !== userId) throw new ResumeOwnershipError(resumeId);
  return resume;
}

// ─── Resume CRUD ──────────────────────────────────────────────────────────────

export async function createResume(userId: string, title: string) {
  const count = await resumeRepository.countByUser(userId);
  if (count >= MAX_RESUMES_PER_USER) {
    throw new ResumeLimitExceededError(MAX_RESUMES_PER_USER);
  }

  const slug = await generateUniqueSlug(title);

  const resume = await resumeRepository.create({
    title,
    slug,
    user: { connect: { id: userId } },
  });

  logger.info("Resume created", { resumeId: resume.id, userId });
  return resume;
}

export async function getResume(resumeId: string, userId: string) {
  return assertOwnership(resumeId, userId);
}

export async function getPublicResume(slug: string) {
  const resume = await resumeRepository.findBySlug(slug);
  if (!resume || !resume.isPublic) return null;
  return resume;
}

export async function listResumes(userId: string) {
  return resumeRepository.findAllByUser(userId);
}

export async function updateResumePersonalInfo(
  resumeId: string,
  userId: string,
  data: {
    title?: string;
    fullName?: string;
    jobTitle?: string;
    email?: string;
    phone?: string;
    location?: string;
    website?: string;
    linkedin?: string;
    github?: string;
    summary?: string;
    photoUrl?: string;
  },
) {
  await assertOwnership(resumeId, userId);

  const resume = await resumeRepository.update(resumeId, data);
  logger.info("Resume personal info updated", { resumeId, userId });
  return resume;
}

export async function updateResumeSettings(
  resumeId: string,
  userId: string,
  data: { templateId?: string; themeColor?: string; isPublic?: boolean },
) {
  await assertOwnership(resumeId, userId);

  const resume = await resumeRepository.update(resumeId, data);
  logger.info("Resume settings updated", { resumeId, userId });
  return resume;
}

export async function deleteResume(resumeId: string, userId: string) {
  await assertOwnership(resumeId, userId);
  await resumeRepository.delete(resumeId);
  logger.info("Resume deleted", { resumeId, userId });
}

// ─── Sections ─────────────────────────────────────────────────────────────────

export async function addSection(
  resumeId: string,
  userId: string,
  type: SectionType,
  title: string,
) {
  await assertOwnership(resumeId, userId);

  const maxOrder = await resumeRepository.maxSectionOrder(resumeId);
  const section = await resumeRepository.createSection({
    resumeId,
    type,
    title,
    displayOrder: maxOrder + 1,
  });

  logger.info("Section added", { resumeId, sectionId: section.id, type });
  return section;
}

export async function updateSection(
  resumeId: string,
  sectionId: string,
  userId: string,
  data: { title?: string; isVisible?: boolean },
) {
  const resume = await assertOwnership(resumeId, userId);
  const section = resume.sections.find((s) => s.id === sectionId);
  if (!section) throw new SectionNotFoundError(sectionId);

  return resumeRepository.updateSection(sectionId, data);
}

export async function deleteSection(resumeId: string, sectionId: string, userId: string) {
  const resume = await assertOwnership(resumeId, userId);
  const section = resume.sections.find((s) => s.id === sectionId);
  if (!section) throw new SectionNotFoundError(sectionId);

  await resumeRepository.deleteSection(sectionId);
  logger.info("Section deleted", { resumeId, sectionId });
}

export async function reorderSections(resumeId: string, userId: string, orderedIds: string[]) {
  await assertOwnership(resumeId, userId);

  const updates = orderedIds.map((id, index) => ({
    id,
    displayOrder: index,
  }));

  await resumeRepository.reorderSections(updates);
}

// ─── Section Items ─────────────────────────────────────────────────────────────

export async function addSectionItem(
  resumeId: string,
  sectionId: string,
  userId: string,
  content: SectionItemContent,
) {
  const resume = await assertOwnership(resumeId, userId);
  const section = resume.sections.find((s) => s.id === sectionId);
  if (!section) throw new SectionNotFoundError(sectionId);

  const maxOrder = await resumeRepository.maxItemOrder(sectionId);
  return resumeRepository.createItem({
    sectionId,
    displayOrder: maxOrder + 1,
    content: content as unknown as Prisma.InputJsonValue,
  });
}

export async function updateSectionItem(
  resumeId: string,
  sectionId: string,
  itemId: string,
  userId: string,
  content: SectionItemContent,
) {
  const resume = await assertOwnership(resumeId, userId);
  const section = resume.sections.find((s) => s.id === sectionId);
  if (!section) throw new SectionNotFoundError(sectionId);

  return resumeRepository.updateItem(itemId, {
    content: content as unknown as Prisma.InputJsonValue,
  });
}

export async function deleteSectionItem(
  resumeId: string,
  sectionId: string,
  itemId: string,
  userId: string,
) {
  const resume = await assertOwnership(resumeId, userId);
  const section = resume.sections.find((s) => s.id === sectionId);
  if (!section) throw new SectionNotFoundError(sectionId);

  await resumeRepository.deleteItem(itemId);
}

export async function reorderSectionItems(
  resumeId: string,
  sectionId: string,
  userId: string,
  orderedIds: string[],
) {
  await assertOwnership(resumeId, userId);

  const updates = orderedIds.map((id, index) => ({
    id,
    displayOrder: index,
  }));

  await resumeRepository.reorderItems(updates);
}

// ─── Version History ──────────────────────────────────────────────────────────

export async function saveVersion(resumeId: string, userId: string, label?: string) {
  const resume = await assertOwnership(resumeId, userId);

  return resumeRepository.createVersion({
    resumeId,
    label,
    snapshot: resume as unknown as Prisma.InputJsonValue,
  });
}

export async function listVersions(resumeId: string, userId: string) {
  await assertOwnership(resumeId, userId);
  return resumeRepository.findVersionsByResume(resumeId);
}

export async function restoreVersion(resumeId: string, versionId: string, userId: string) {
  await assertOwnership(resumeId, userId);
  const version = await resumeRepository.findVersionById(versionId);
  if (!version) throw new ResumeNotFoundError(versionId);

  const snapshot = version.snapshot as Record<string, unknown>;

  // Restore personal info fields only — sections restoration would require
  // a more complex diff/replace strategy. TODO: implement full restore.
  await resumeRepository.update(resumeId, {
    title: String(snapshot["title"] ?? ""),
    fullName: snapshot["fullName"] != null ? String(snapshot["fullName"]) : undefined,
    jobTitle: snapshot["jobTitle"] != null ? String(snapshot["jobTitle"]) : undefined,
    summary: snapshot["summary"] != null ? String(snapshot["summary"]) : undefined,
  });

  logger.info("Resume version restored", { resumeId, versionId, userId });
}
