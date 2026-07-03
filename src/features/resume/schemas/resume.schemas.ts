/**
 * Resume validation schemas.
 * Shared between Server Actions (server-side validation) and React Hook Form
 * (client-side validation). The same schema runs in both places.
 */

import { z } from "zod";

export const personalInfoSchema = z.object({
  title: z.string().min(1, "Resume title is required").max(200),
  fullName: z.string().max(100).optional(),
  jobTitle: z.string().max(100).optional(),
  email: z.string().email("Invalid email").or(z.literal("")).optional(),
  phone: z.string().max(20).optional(),
  location: z.string().max(100).optional(),
  website: z.string().url("Invalid URL").or(z.literal("")).optional(),
  linkedin: z.string().url("Invalid URL").or(z.literal("")).optional(),
  github: z.string().url("Invalid URL").or(z.literal("")).optional(),
  summary: z.string().max(2000).optional(),
});

export const resumeSettingsSchema = z.object({
  templateId: z.enum(["classic", "modern", "minimal"]),
  themeColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Must be a valid hex color"),
  isPublic: z.boolean(),
});

export const createResumeSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
});

export const addSectionSchema = z.object({
  type: z.enum([
    "EXPERIENCE",
    "EDUCATION",
    "SKILLS",
    "PROJECTS",
    "CERTIFICATIONS",
    "LANGUAGES",
    "ACHIEVEMENTS",
    "CUSTOM",
  ]),
  title: z.string().min(1, "Section title is required").max(100),
});

export const reorderSchema = z.object({
  orderedIds: z.array(z.string().uuid()).min(1),
});

// ─── Section Item Schemas ──────────────────────────────────────────────────────

export const experienceItemSchema = z.object({
  company: z.string().min(1, "Company is required").max(200),
  position: z.string().min(1, "Position is required").max(200),
  location: z.string().max(100).optional(),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  isCurrent: z.boolean().default(false),
  description: z.string().max(500).optional(),
  bulletPoints: z.array(z.string().max(500)).max(10).default([]),
});

export const educationItemSchema = z.object({
  institution: z.string().min(1, "Institution is required").max(200),
  degree: z.string().min(1, "Degree is required").max(200),
  field: z.string().max(100).optional(),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  isCurrent: z.boolean().default(false),
  gpa: z.string().max(10).optional(),
  description: z.string().max(500).optional(),
});

export const skillItemSchema = z.object({
  name: z.string().min(1, "Skill name is required").max(100),
  level: z.enum(["Beginner", "Intermediate", "Advanced", "Expert"]).optional(),
});

export const projectItemSchema = z.object({
  name: z.string().min(1, "Project name is required").max(200),
  description: z.string().max(1000).optional(),
  url: z.string().url("Invalid URL").or(z.literal("")).optional(),
  technologies: z.array(z.string().max(50)).max(20).default([]),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export const certificationItemSchema = z.object({
  name: z.string().min(1, "Certification name is required").max(200),
  issuer: z.string().min(1, "Issuer is required").max(200),
  issueDate: z.string().optional(),
  expiryDate: z.string().optional(),
  credentialId: z.string().max(100).optional(),
  url: z.string().url("Invalid URL").or(z.literal("")).optional(),
});

export const languageItemSchema = z.object({
  name: z.string().min(1, "Language is required").max(100),
  proficiency: z.enum(["Native", "Fluent", "Advanced", "Intermediate", "Beginner"]).optional(),
});

export const achievementItemSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().max(500).optional(),
  date: z.string().optional(),
});

export const customItemSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().max(1000).optional(),
  bulletPoints: z.array(z.string().max(500)).max(10).default([]),
});

export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;
export type ResumeSettingsFormValues = z.infer<typeof resumeSettingsSchema>;
export type CreateResumeFormValues = z.infer<typeof createResumeSchema>;
export type ExperienceItemFormValues = z.infer<typeof experienceItemSchema>;
export type EducationItemFormValues = z.infer<typeof educationItemSchema>;
export type SkillItemFormValues = z.infer<typeof skillItemSchema>;
export type ProjectItemFormValues = z.infer<typeof projectItemSchema>;
export type CertificationItemFormValues = z.infer<typeof certificationItemSchema>;
export type LanguageItemFormValues = z.infer<typeof languageItemSchema>;
export type AchievementItemFormValues = z.infer<typeof achievementItemSchema>;
export type CustomItemFormValues = z.infer<typeof customItemSchema>;
