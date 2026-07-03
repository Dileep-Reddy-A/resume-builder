/**
 * Template Renderer.
 *
 * Converts a Resume object into a self-contained HTML string for PDF generation.
 * Each template is a pure function: Resume → HTML string.
 *
 * Extension point: to add a new template, add it to TEMPLATE_MAP.
 * The rest of the system picks it up automatically via the templateId field.
 */

import type { Resume } from "@/types/resume";
import { classicTemplateHtml } from "./classic-template";
import { modernTemplateHtml } from "./modern-template";
import { minimalTemplateHtml } from "./minimal-template";

type TemplateRenderer = (resume: Resume) => string;

const TEMPLATE_MAP: Record<string, TemplateRenderer> = {
  classic: classicTemplateHtml,
  modern: modernTemplateHtml,
  minimal: minimalTemplateHtml,
};

export function renderResumeHtml(resume: Resume): string {
  const renderer = TEMPLATE_MAP[resume.templateId] ?? TEMPLATE_MAP["classic"];
  if (!renderer) throw new Error(`Unknown template: ${resume.templateId}`);
  return renderer(resume);
}

export const AVAILABLE_TEMPLATES = [
  { id: "classic", label: "Classic", description: "Clean and traditional" },
  { id: "modern", label: "Modern", description: "Bold and contemporary" },
  { id: "minimal", label: "Minimal", description: "Simple and elegant" },
] as const;

export type TemplateId = (typeof AVAILABLE_TEMPLATES)[number]["id"];
