/**
 * Resume Repository.
 *
 * The only layer that talks to Prisma for resume data. All queries live here.
 * No business logic — that belongs in the application service.
 *
 * Ownership is enforced at the service layer; repositories are query-only.
 */

import type { Prisma, SectionType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { ResumeSummary } from "@/types/resume";

const RESUME_WITH_SECTIONS = {
  sections: {
    orderBy: { displayOrder: "asc" as const },
    include: {
      items: {
        orderBy: { displayOrder: "asc" as const },
      },
    },
  },
} satisfies Prisma.ResumeInclude;

export const resumeRepository = {
  async findById(resumeId: string) {
    return prisma.resume.findUnique({
      where: { id: resumeId },
      include: RESUME_WITH_SECTIONS,
    });
  },

  async findBySlug(slug: string) {
    return prisma.resume.findUnique({
      where: { slug },
      include: RESUME_WITH_SECTIONS,
    });
  },

  async findAllByUser(userId: string): Promise<ResumeSummary[]> {
    return prisma.resume.findMany({
      where: { userId },
      select: {
        id: true,
        title: true,
        slug: true,
        templateId: true,
        isPublic: true,
        themeColor: true,
        photoUrl: true,
        fullName: true,
        jobTitle: true,
        updatedAt: true,
        createdAt: true,
      },
      orderBy: { updatedAt: "desc" },
    });
  },

  async countByUser(userId: string): Promise<number> {
    return prisma.resume.count({ where: { userId } });
  },

  async create(data: Prisma.ResumeCreateInput) {
    return prisma.resume.create({
      data,
      include: RESUME_WITH_SECTIONS,
    });
  },

  async update(resumeId: string, data: Prisma.ResumeUpdateInput) {
    return prisma.resume.update({
      where: { id: resumeId },
      data,
      include: RESUME_WITH_SECTIONS,
    });
  },

  async delete(resumeId: string) {
    return prisma.resume.delete({ where: { id: resumeId } });
  },

  async slugExists(slug: string): Promise<boolean> {
    const count = await prisma.resume.count({ where: { slug } });
    return count > 0;
  },

  // ─── Sections ────────────────────────────────────────────────────────────

  async createSection(data: {
    resumeId: string;
    type: SectionType;
    title: string;
    displayOrder: number;
  }) {
    return prisma.resumeSection.create({ data });
  },

  async updateSection(sectionId: string, data: Prisma.ResumeSectionUpdateInput) {
    return prisma.resumeSection.update({
      where: { id: sectionId },
      data,
    });
  },

  async deleteSection(sectionId: string) {
    return prisma.resumeSection.delete({ where: { id: sectionId } });
  },

  async maxSectionOrder(resumeId: string): Promise<number> {
    const result = await prisma.resumeSection.aggregate({
      where: { resumeId },
      _max: { displayOrder: true },
    });
    return result._max.displayOrder ?? -1;
  },

  async reorderSections(updates: Array<{ id: string; displayOrder: number }>) {
    return prisma.$transaction(
      updates.map(({ id, displayOrder }) =>
        prisma.resumeSection.update({
          where: { id },
          data: { displayOrder },
        }),
      ),
    );
  },

  // ─── Section Items ────────────────────────────────────────────────────────

  async createItem(data: {
    sectionId: string;
    displayOrder: number;
    content: Prisma.InputJsonValue;
  }) {
    return prisma.resumeSectionItem.create({ data });
  },

  async updateItem(itemId: string, data: Prisma.ResumeSectionItemUpdateInput) {
    return prisma.resumeSectionItem.update({
      where: { id: itemId },
      data,
    });
  },

  async deleteItem(itemId: string) {
    return prisma.resumeSectionItem.delete({ where: { id: itemId } });
  },

  async maxItemOrder(sectionId: string): Promise<number> {
    const result = await prisma.resumeSectionItem.aggregate({
      where: { sectionId },
      _max: { displayOrder: true },
    });
    return result._max.displayOrder ?? -1;
  },

  async reorderItems(updates: Array<{ id: string; displayOrder: number }>) {
    return prisma.$transaction(
      updates.map(({ id, displayOrder }) =>
        prisma.resumeSectionItem.update({
          where: { id },
          data: { displayOrder },
        }),
      ),
    );
  },

  // ─── Versions ────────────────────────────────────────────────────────────

  async createVersion(data: { resumeId: string; label?: string; snapshot: Prisma.InputJsonValue }) {
    return prisma.resumeVersion.create({ data });
  },

  async findVersionsByResume(resumeId: string) {
    return prisma.resumeVersion.findMany({
      where: { resumeId },
      orderBy: { createdAt: "desc" },
      select: { id: true, label: true, createdAt: true },
    });
  },

  async findVersionById(versionId: string) {
    return prisma.resumeVersion.findUnique({ where: { id: versionId } });
  },
};

export type ResumeRepository = typeof resumeRepository;
