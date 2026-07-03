import type { Resume, ExperienceContent, EducationContent, SkillContent } from "@/types/resume";

interface ModernPreviewProps {
  resume: Resume;
}

export function ModernPreview({ resume }: ModernPreviewProps) {
  const themeColor = resume.themeColor;
  const visible = resume.sections.filter((s) => s.isVisible);

  return (
    <div className="min-h-[1123px] bg-white font-sans text-[10.5pt] text-slate-800 shadow-sm">
      {/* Header band */}
      <div className="p-8 text-white" style={{ backgroundColor: themeColor }}>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {resume.fullName ?? resume.title}
        </h1>
        {resume.jobTitle && <p className="mt-1 text-sm opacity-80">{resume.jobTitle}</p>}
        <div className="mt-3 flex flex-wrap gap-3 text-xs opacity-75">
          {[resume.email, resume.phone, resume.location].filter(Boolean).map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>
      </div>

      <div className="space-y-5 p-8">
        {resume.summary && (
          <div>
            <SectionTitle color={themeColor}>Summary</SectionTitle>
            <p className="mt-1 text-[10.5pt] text-slate-600">{resume.summary}</p>
          </div>
        )}

        {visible
          .filter((s) => s.type === "EXPERIENCE")
          .map((section) => (
            <div key={section.id}>
              <SectionTitle color={themeColor}>{section.title}</SectionTitle>
              <div className="mt-2 space-y-3">
                {section.items.map((item) => {
                  const c = item.content as ExperienceContent;
                  return (
                    <div key={item.id} className="border-l-2 border-slate-200 pl-3">
                      <div className="flex justify-between">
                        <span className="text-[10.5pt] font-bold">
                          {c.position} · {c.company}
                        </span>
                        <span className="text-xs text-slate-500">
                          {c.startDate} – {c.isCurrent ? "Present" : c.endDate}
                        </span>
                      </div>
                      {c.bulletPoints.length > 0 && (
                        <ul className="mt-1 ml-4 list-disc space-y-0.5">
                          {c.bulletPoints.map((b, i) => (
                            <li key={i} className="text-[10pt] text-slate-600">
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

        {visible
          .filter((s) => s.type === "EDUCATION")
          .map((section) => (
            <div key={section.id}>
              <SectionTitle color={themeColor}>{section.title}</SectionTitle>
              {section.items.map((item) => {
                const c = item.content as EducationContent;
                return (
                  <div key={item.id} className="mt-2 border-l-2 border-slate-200 pl-3">
                    <div className="flex justify-between">
                      <span className="font-bold">
                        {c.degree}
                        {c.field ? `, ${c.field}` : ""}
                      </span>
                      <span className="text-xs text-slate-500">
                        {c.startDate} – {c.isCurrent ? "Present" : c.endDate}
                      </span>
                    </div>
                    <div className="text-[10pt] text-slate-500">{c.institution}</div>
                  </div>
                );
              })}
            </div>
          ))}

        {visible
          .filter((s) => s.type === "SKILLS")
          .map((section) => (
            <div key={section.id}>
              <SectionTitle color={themeColor}>{section.title}</SectionTitle>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {section.items.map((item) => {
                  const c = item.content as SkillContent;
                  return (
                    <span
                      key={item.id}
                      className="rounded-full px-2.5 py-1 text-xs font-medium"
                      style={{ backgroundColor: `${themeColor}15`, color: themeColor }}
                    >
                      {c.name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function SectionTitle({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <h2
      className="border-b-2 pb-1 text-[9.5pt] font-bold tracking-widest uppercase"
      style={{ color, borderColor: color }}
    >
      {children}
    </h2>
  );
}
