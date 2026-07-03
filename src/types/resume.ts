/**
 * Shared TypeScript types for the resume domain.
 *
 * These types are derived from the Prisma schema but live in the types layer
 * so both the application and presentation layers can import them without
 * coupling to Prisma's generated types directly.
 */

import type {
  Resume as PrismaResume,
  ResumeSection as PrismaSection,
  ResumeSectionItem as PrismaItem,
  SectionType,
} from "@prisma/client";

export type { SectionType };

// ─── Section Item Content Shapes ──────────────────────────────────────────────
// Each section type has a distinct content structure. These are what gets
// stored in the JSON `content` field on ResumeSectionItem.

export interface ExperienceContent {
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  bulletPoints: string[];
}

export interface EducationContent {
  institution: string;
  degree: string;
  field?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  gpa?: string;
  description?: string;
}

export interface SkillContent {
  name: string;
  level?: "Beginner" | "Intermediate" | "Advanced" | "Expert";
}

export interface ProjectContent {
  name: string;
  description?: string;
  url?: string;
  technologies: string[];
  startDate?: string;
  endDate?: string;
}

export interface CertificationContent {
  name: string;
  issuer: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface LanguageContent {
  name: string;
  proficiency?: "Native" | "Fluent" | "Advanced" | "Intermediate" | "Beginner";
}

export interface AchievementContent {
  title: string;
  description?: string;
  date?: string;
}

export interface CustomContent {
  title: string;
  description?: string;
  bulletPoints: string[];
}

export type SectionItemContent =
  | ExperienceContent
  | EducationContent
  | SkillContent
  | ProjectContent
  | CertificationContent
  | LanguageContent
  | AchievementContent
  | CustomContent;

// ─── Application Types ────────────────────────────────────────────────────────

export interface SectionItem extends Omit<PrismaItem, "content"> {
  content: SectionItemContent;
}

export interface Section extends PrismaSection {
  items: SectionItem[];
}

export interface Resume extends PrismaResume {
  sections: Section[];
}

// Casts a Prisma resume (with JsonValue content) to our typed Resume.
// Safe because we control the schema: content is always a valid SectionItemContent object.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function toPrismaResume(raw: any): Resume {
  return raw as Resume;
}

// Resume without nested relations (used in list views)
export type ResumeSummary = Pick<
  PrismaResume,
  | "id"
  | "title"
  | "slug"
  | "templateId"
  | "isPublic"
  | "themeColor"
  | "photoUrl"
  | "fullName"
  | "jobTitle"
  | "updatedAt"
  | "createdAt"
>;
