/**
 * Minimal Template — monospace, understated, developer-focused.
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

export function minimalTemplateHtml(resume: Resume): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: "Courier New", Courier, monospace; font-size: 10pt; color: #111; line-height: 1.6; padding: 48px; }
  h1 { font-size: 18pt; font-weight: bold; }
  .subtitle { font-size: 10pt; color: #555; }
  .contact { font-size: 9.5pt; color: #555; margin-top: 4px; }
  .divider { border: none; border-top: 1px dotted #999; margin: 16px 0 10px; }
  .section-title { font-size: 9.5pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.15em; color: #333; margin-bottom: 10px; }
  .section { margin-bottom: 20px; }
  .entry { margin-bottom: 10px; }
  .entry-header { display: flex; justify-content: space-between; }
  .entry-title { font-weight: bold; }
  .entry-date { font-size: 9pt; color: #666; }
  .entry-sub { font-size: 9.5pt; color: #555; }
  ul { margin-left: 16px; }
  li::marker { content: "» "; }
  li { margin-bottom: 2px; }
  .skills { font-size: 9.5pt; }
</style>
</head>
<body>

<h1>${esc(resume.fullName ?? resume.title)}</h1>
${resume.jobTitle ? `<div class="subtitle">${esc(resume.jobTitle)}</div>` : ""}
<div class="contact">${[resume.email, resume.phone, resume.location].filter(Boolean).map(esc).join(" | ")}</div>

${resume.summary ? `<hr class="divider" /><div class="section"><div class="section-title">About</div><p>${esc(resume.summary)}</p></div>` : ""}

${resume.sections
  .filter((s) => s.isVisible && s.type === "EXPERIENCE")
  .map(
    (section) => `
<hr class="divider" />
<div class="section">
  <div class="section-title">${esc(section.title)}</div>
  ${section.items
    .map((item) => {
      const c = item.content as ExperienceContent;
      return `
  <div class="entry">
    <div class="entry-header">
      <div class="entry-title">${esc(c.company)} — ${esc(c.position)}</div>
      <div class="entry-date">${esc(c.startDate)} → ${c.isCurrent ? "now" : esc(c.endDate)}</div>
    </div>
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
<hr class="divider" />
<div class="section">
  <div class="section-title">${esc(section.title)}</div>
  ${section.items
    .map((item) => {
      const c = item.content as EducationContent;
      return `<div class="entry"><div class="entry-header"><div class="entry-title">${esc(c.institution)}</div><div class="entry-date">${esc(c.startDate)} → ${c.isCurrent ? "now" : esc(c.endDate)}</div></div><div class="entry-sub">${esc(c.degree)}${c.field ? `, ${esc(c.field)}` : ""}</div></div>`;
    })
    .join("")}
</div>`,
  )
  .join("")}

${resume.sections
  .filter((s) => s.isVisible && s.type === "SKILLS")
  .map(
    (section) => `
<hr class="divider" />
<div class="section">
  <div class="section-title">${esc(section.title)}</div>
  <div class="skills">${section.items.map((item) => esc((item.content as { name: string }).name)).join(" · ")}</div>
</div>`,
  )
  .join("")}

</body>
</html>`;
}
