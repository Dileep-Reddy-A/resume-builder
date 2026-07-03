/**
 * Unit tests for the template renderer.
 */

import { describe, it, expect } from "vitest";
import {
  renderResumeHtml,
  AVAILABLE_TEMPLATES,
} from "@/features/templates/registry/template-renderer";
import type { Resume } from "@/types/resume";

const MOCK_RESUME = {
  id: "r1",
  userId: "u1",
  title: "Jane Smith Resume",
  slug: "jane-smith-abc",
  templateId: "classic",
  isPublic: false,
  themeColor: "#4F46E5",
  photoUrl: null,
  fullName: "Jane Smith",
  jobTitle: "Software Engineer",
  email: "jane@example.com",
  phone: "+1 555 000 0000",
  location: "San Francisco, CA",
  website: null,
  linkedin: null,
  github: null,
  summary: "Experienced software engineer with a passion for clean code.",
  sections: [
    {
      id: "s1",
      resumeId: "r1",
      type: "SKILLS" as const,
      title: "Skills",
      displayOrder: 0,
      isVisible: true,
      items: [
        {
          id: "i1",
          sectionId: "s1",
          displayOrder: 0,
          content: { name: "TypeScript" },
        },
      ],
    },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
} as unknown as Resume;

describe("Template Renderer", () => {
  it("renders classic template HTML containing the full name", () => {
    const html = renderResumeHtml(MOCK_RESUME);
    expect(html).toContain("Jane Smith");
  });

  it("renders modern template HTML for templateId=modern", () => {
    const resume = { ...MOCK_RESUME, templateId: "modern" };
    const html = renderResumeHtml(resume);
    expect(html).toContain("Jane Smith");
    expect(html).toContain("4338ca"); // modern template uses its own indigo color
  });

  it("renders minimal template HTML for templateId=minimal", () => {
    const resume = { ...MOCK_RESUME, templateId: "minimal" };
    const html = renderResumeHtml(resume);
    expect(html).toContain("Jane Smith");
    expect(html).toContain("Courier");
  });

  it("falls back to classic template for unknown templateId", () => {
    const resume = { ...MOCK_RESUME, templateId: "unknown-template" };
    const html = renderResumeHtml(resume);
    expect(html).toContain("Jane Smith");
  });

  it("escapes HTML entities to prevent XSS", () => {
    const resume = {
      ...MOCK_RESUME,
      fullName: '<script>alert("xss")</script>',
    };
    const html = renderResumeHtml(resume);
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("exports the correct available templates", () => {
    expect(AVAILABLE_TEMPLATES).toHaveLength(3);
    const ids = AVAILABLE_TEMPLATES.map((t) => t.id);
    expect(ids).toContain("classic");
    expect(ids).toContain("modern");
    expect(ids).toContain("minimal");
  });
});
