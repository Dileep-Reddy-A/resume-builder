import type { Resume, ExperienceContent, EducationContent, SkillContent } from "@/types/resume";

interface MinimalPreviewProps {
  resume: Resume;
}

export function MinimalPreview({ resume }: MinimalPreviewProps) {
  const visible = resume.sections.filter((s) => s.isVisible);

  return (
    <div className="min-h-[1123px] bg-white p-12 font-mono text-[10pt] text-gray-900 shadow-sm">
      <h1 className="text-lg font-bold">{resume.fullName ?? resume.title}</h1>
      {resume.jobTitle && <div className="mt-0.5 text-sm text-gray-500">{resume.jobTitle}</div>}
      <div className="mt-1 text-xs text-gray-400">
        {[resume.email, resume.phone, resume.location].filter(Boolean).join(" | ")}
      </div>

      {resume.summary && (
        <>
          <Divider />
          <p className="text-[10pt] text-gray-700">{resume.summary}</p>
        </>
      )}

      {visible
        .filter((s) => s.type === "EXPERIENCE")
        .map((section) => (
          <div key={section.id}>
            <Divider />
            <SectionTitle>{section.title}</SectionTitle>
            {section.items.map((item) => {
              const c = item.content as ExperienceContent;
              return (
                <div key={item.id} className="mb-3">
                  <div className="flex justify-between">
                    <span className="font-bold">
                      {c.company} — {c.position}
                    </span>
                    <span className="text-xs text-gray-400">
                      {c.startDate} → {c.isCurrent ? "now" : c.endDate}
                    </span>
                  </div>
                  {c.bulletPoints.length > 0 && (
                    <ul className="mt-1 space-y-0.5">
                      {c.bulletPoints.map((b, i) => (
                        <li key={i} className="text-[9.5pt] text-gray-600 before:content-['»_']">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        ))}

      {visible
        .filter((s) => s.type === "EDUCATION")
        .map((section) => (
          <div key={section.id}>
            <Divider />
            <SectionTitle>{section.title}</SectionTitle>
            {section.items.map((item) => {
              const c = item.content as EducationContent;
              return (
                <div key={item.id} className="mb-2">
                  <div className="flex justify-between">
                    <span className="font-bold">{c.institution}</span>
                    <span className="text-xs text-gray-400">
                      {c.startDate} → {c.isCurrent ? "now" : c.endDate}
                    </span>
                  </div>
                  <div className="text-[9.5pt] text-gray-500">
                    {c.degree}
                    {c.field ? `, ${c.field}` : ""}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

      {visible
        .filter((s) => s.type === "SKILLS")
        .map((section) => (
          <div key={section.id}>
            <Divider />
            <SectionTitle>{section.title}</SectionTitle>
            <div className="text-[9.5pt] text-gray-600">
              {section.items.map((item) => (item.content as SkillContent).name).join(" · ")}
            </div>
          </div>
        ))}
    </div>
  );
}

function Divider() {
  return <hr className="my-4 border-dotted border-gray-300" />;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 text-[9pt] font-bold tracking-widest text-gray-400 uppercase">
      {children}
    </h2>
  );
}
