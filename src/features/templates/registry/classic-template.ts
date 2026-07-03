/**
 * Classic Template — traditional resume with serif typography.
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

export function classicTemplateHtml(resume: Resume): string {
  const experienceSections = resume.sections.filter((s) => s.type === "EXPERIENCE" && s.isVisible);
  const educationSections = resume.sections.filter((s) => s.type === "EDUCATION" && s.isVisible);
  const skillSections = resume.sections.filter((s) => s.type === "SKILLS" && s.isVisible);
  const otherSections = resume.sections.filter(
    (s) => !["EXPERIENCE", "EDUCATION", "SKILLS"].includes(s.type) && s.isVisible,
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; font-size: 11pt; color: #1a1a1a; line-height: 1.5; padding: 40px; }
  h1 { font-size: 22pt; font-weight: bold; text-align: center; letter-spacing: 0.05em; }
  .subtitle { text-align: center; font-size: 11pt; color: #444; margin-top: 4px; }
  .contact { text-align: center; font-size: 9.5pt; color: #555; margin-top: 6px; }
  .contact span + span::before { content: " · "; }
  hr { border: none; border-top: 1.5px solid #1a1a1a; margin: 16px 0 8px; }
  .section-title { font-size: 11pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; }
  .section { margin-bottom: 18px; }
  .entry { margin-bottom: 10px; }
  .entry-header { display: flex; justify-content: space-between; align-items: baseline; }
  .entry-title { font-weight: bold; font-size: 11pt; }
  .entry-date { font-size: 9.5pt; color: #555; white-space: nowrap; }
  .entry-subtitle { font-style: italic; font-size: 10pt; color: #444; }
  ul { margin-left: 18px; margin-top: 4px; }
  li { margin-bottom: 2px; font-size: 10.5pt; }
  .skills-list { display: flex; flex-wrap: wrap; gap: 6px; }
  .skill-tag { background: #f0f0f0; padding: 2px 8px; border-radius: 3px; font-size: 9.5pt; }
  .summary { font-size: 10.5pt; color: #333; }
</style>
</head>
<body>

<h1>${esc(resume.fullName ?? resume.title)}</h1>
${resume.jobTitle ? `<div class="subtitle">${esc(resume.jobTitle)}</div>` : ""}

<div class="contact">
  ${[resume.email, resume.phone, resume.location, resume.website, resume.linkedin, resume.github]
    .filter(Boolean)
    .map((v) => `<span>${esc(v)}</span>`)
    .join("")}
</div>

${resume.summary ? `<hr /><div class="section"><div class="section-title">Summary</div><p class="summary">${esc(resume.summary)}</p></div>` : ""}

${experienceSections
  .map(
    (section) => `
<hr />
<div class="section">
  <div class="section-title">${esc(section.title)}</div>
  ${section.items
    .map((item) => {
      const c = item.content as ExperienceContent;
      return `
  <div class="entry">
    <div class="entry-header">
      <div class="entry-title">${esc(c.company)}</div>
      <div class="entry-date">${esc(c.startDate)} – ${c.isCurrent ? "Present" : esc(c.endDate)}</div>
    </div>
    <div class="entry-subtitle">${esc(c.position)}${c.location ? ` · ${esc(c.location)}` : ""}</div>
    ${c.description ? `<p style="margin-top:4px;font-size:10.5pt">${esc(c.description)}</p>` : ""}
    ${
      c.bulletPoints.length > 0
        ? `<ul>${c.bulletPoints.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
        : ""
    }
  </div>`;
    })
    .join("")}
</div>`,
  )
  .join("")}

${educationSections
  .map(
    (section) => `
<hr />
<div class="section">
  <div class="section-title">${esc(section.title)}</div>
  ${section.items
    .map((item) => {
      const c = item.content as EducationContent;
      return `
  <div class="entry">
    <div class="entry-header">
      <div class="entry-title">${esc(c.institution)}</div>
      <div class="entry-date">${esc(c.startDate)} – ${c.isCurrent ? "Present" : esc(c.endDate)}</div>
    </div>
    <div class="entry-subtitle">${esc(c.degree)}${c.field ? `, ${esc(c.field)}` : ""}${c.gpa ? ` · GPA: ${esc(c.gpa)}` : ""}</div>
  </div>`;
    })
    .join("")}
</div>`,
  )
  .join("")}

${skillSections
  .map(
    (section) => `
<hr />
<div class="section">
  <div class="section-title">${esc(section.title)}</div>
  <div class="skills-list">
    ${section.items.map((item) => `<span class="skill-tag">${esc((item.content as { name: string }).name)}</span>`).join("")}
  </div>
</div>`,
  )
  .join("")}

${otherSections.map((section) => `<hr /><div class="section"><div class="section-title">${esc(section.title)}</div></div>`).join("")}

</body>
</html>`;
}
