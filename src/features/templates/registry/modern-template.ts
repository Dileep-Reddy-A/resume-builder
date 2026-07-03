/**
 * Modern Template — bold indigo header, Helvetica, contemporary layout.
 */

import type { Resume, ExperienceContent, EducationContent } from "@/types/resume";

function esc(value: string | null | undefined): string {
  if (!value) return "";
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function modernTemplateHtml(resume: Resume): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Helvetica, Arial, sans-serif; font-size: 10.5pt; color: #1e293b; line-height: 1.5; }
  .header { background: #4338ca; color: white; padding: 32px 40px; }
  h1 { font-size: 24pt; font-weight: 800; letter-spacing: -0.02em; }
  .subtitle { font-size: 12pt; color: #c7d2fe; margin-top: 4px; }
  .contact { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 10px; font-size: 9pt; color: #e0e7ff; }
  .body { padding: 28px 40px; }
  .section { margin-bottom: 22px; }
  .section-title { font-size: 10pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #4338ca; border-bottom: 2px solid #4338ca; padding-bottom: 3px; margin-bottom: 12px; }
  .entry { margin-bottom: 12px; padding-left: 12px; border-left: 3px solid #e2e8f0; }
  .entry-header { display: flex; justify-content: space-between; }
  .entry-title { font-weight: 700; font-size: 10.5pt; }
  .entry-date { font-size: 9pt; color: #64748b; }
  .entry-subtitle { font-size: 10pt; color: #475569; margin-top: 1px; }
  ul { margin-left: 16px; margin-top: 4px; }
  li { margin-bottom: 2px; font-size: 10pt; }
  .skills-list { display: flex; flex-wrap: wrap; gap: 6px; }
  .skill-tag { background: #eef2ff; color: #4338ca; padding: 3px 10px; border-radius: 12px; font-size: 9.5pt; font-weight: 500; }
  .summary { font-size: 10.5pt; color: #334155; }
</style>
</head>
<body>

<div class="header">
  <h1>${esc(resume.fullName ?? resume.title)}</h1>
  ${resume.jobTitle ? `<div class="subtitle">${esc(resume.jobTitle)}</div>` : ""}
  <div class="contact">
    ${[resume.email, resume.phone, resume.location, resume.website, resume.linkedin]
      .filter(Boolean)
      .map((v) => `<span>${esc(v)}</span>`)
      .join("")}
  </div>
</div>

<div class="body">
  ${resume.summary ? `<div class="section"><div class="section-title">Summary</div><p class="summary">${esc(resume.summary)}</p></div>` : ""}

  ${resume.sections
    .filter((s) => s.isVisible && s.type === "EXPERIENCE")
    .map(
      (section) => `
  <div class="section">
    <div class="section-title">${esc(section.title)}</div>
    ${section.items
      .map((item) => {
        const c = item.content as ExperienceContent;
        return `
    <div class="entry">
      <div class="entry-header">
        <div class="entry-title">${esc(c.position)} · ${esc(c.company)}</div>
        <div class="entry-date">${esc(c.startDate)} – ${c.isCurrent ? "Present" : esc(c.endDate)}</div>
      </div>
      ${c.location ? `<div class="entry-subtitle">${esc(c.location)}</div>` : ""}
      ${c.bulletPoints.length > 0 ? `<ul>${c.bulletPoints.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
    </div>`;
      })
      .join("")}
  </div>`,
    )
    .join("")}

  ${resume.sections
    .filter((s) => s.isVisible && s.type === "EDUCATION")
    .map(
      (section) => `
  <div class="section">
    <div class="section-title">${esc(section.title)}</div>
    ${section.items
      .map((item) => {
        const c = item.content as EducationContent;
        return `
    <div class="entry">
      <div class="entry-header">
        <div class="entry-title">${esc(c.degree)}${c.field ? `, ${esc(c.field)}` : ""}</div>
        <div class="entry-date">${esc(c.startDate)} – ${c.isCurrent ? "Present" : esc(c.endDate)}</div>
      </div>
      <div class="entry-subtitle">${esc(c.institution)}</div>
    </div>`;
      })
      .join("")}
  </div>`,
    )
    .join("")}

  ${resume.sections
    .filter((s) => s.isVisible && s.type === "SKILLS")
    .map(
      (section) => `
  <div class="section">
    <div class="section-title">${esc(section.title)}</div>
    <div class="skills-list">
      ${section.items.map((item) => `<span class="skill-tag">${esc((item.content as { name: string }).name)}</span>`).join("")}
    </div>
  </div>`,
    )
    .join("")}
</div>

</body>
</html>`;
}
