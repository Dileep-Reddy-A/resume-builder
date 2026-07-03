import type { Resume, ExperienceContent, EducationContent, SkillContent } from "@/types/resume";

interface ClassicPreviewProps {
  resume: Resume;
}

export function ClassicPreview({ resume }: ClassicPreviewProps) {
  const visibleSections = resume.sections.filter((s) => s.isVisible);
  const experience = visibleSections.filter((s) => s.type === "EXPERIENCE");
  const education = visibleSections.filter((s) => s.type === "EDUCATION");
  const skills = visibleSections.filter((s) => s.type === "SKILLS");
  const others = visibleSections.filter(
    (s) => !["EXPERIENCE", "EDUCATION", "SKILLS"].includes(s.type),
  );

  return (
    <div className="min-h-[1123px] bg-white p-10 font-serif text-[11pt] leading-relaxed text-gray-900 shadow-sm">
      {/* Header */}
      <div className="mb-4 text-center">
        <h1 className="text-2xl font-bold tracking-wide">{resume.fullName ?? resume.title}</h1>
        {resume.jobTitle && <p className="mt-1 text-sm text-gray-600">{resume.jobTitle}</p>}
        <div className="mt-1 flex flex-wrap justify-center gap-x-3 text-xs text-gray-500">
          {[resume.email, resume.phone, resume.location, resume.website]
            .filter(Boolean)
            .map((v) => (
              <span key={v}>{v}</span>
            ))}
        </div>
      </div>

      {/* Summary */}
      {resume.summary && (
        <>
          <hr className="my-3 border-gray-800" />
          <p className="text-[10.5pt] text-gray-700">{resume.summary}</p>
        </>
      )}

      {/* Experience */}
      {experience.map((section) => (
        <div key={section.id}>
          <hr className="my-3 border-gray-800" />
          <SectionTitle>{section.title}</SectionTitle>
          {section.items.map((item) => {
            const c = item.content as ExperienceContent;
            return (
              <div key={item.id} className="mb-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[10.5pt] font-semibold">{c.company}</span>
                  <span className="text-xs text-gray-500">
                    {c.startDate} – {c.isCurrent ? "Present" : c.endDate}
                  </span>
                </div>
                <div className="text-[10pt] text-gray-600 italic">{c.position}</div>
                {c.bulletPoints.length > 0 && (
                  <ul className="mt-1 ml-4 list-disc space-y-0.5">
                    {c.bulletPoints.map((b, i) => (
                      <li key={i} className="text-[10pt]">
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

      {/* Education */}
      {education.map((section) => (
        <div key={section.id}>
          <hr className="my-3 border-gray-800" />
          <SectionTitle>{section.title}</SectionTitle>
          {section.items.map((item) => {
            const c = item.content as EducationContent;
            return (
              <div key={item.id} className="mb-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[10.5pt] font-semibold">{c.institution}</span>
                  <span className="text-xs text-gray-500">
                    {c.startDate} – {c.isCurrent ? "Present" : c.endDate}
                  </span>
                </div>
                <div className="text-[10pt] text-gray-600 italic">
                  {c.degree}
                  {c.field ? `, ${c.field}` : ""}
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {/* Skills */}
      {skills.map((section) => (
        <div key={section.id}>
          <hr className="my-3 border-gray-800" />
          <SectionTitle>{section.title}</SectionTitle>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {section.items.map((item) => {
              const c = item.content as SkillContent;
              return (
                <span
                  key={item.id}
                  className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
                >
                  {c.name}
                </span>
              );
            })}
          </div>
        </div>
      ))}

      {/* Other sections */}
      {others.map((section) => (
        <div key={section.id}>
          <hr className="my-3 border-gray-800" />
          <SectionTitle>{section.title}</SectionTitle>
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 text-[10pt] font-bold tracking-widest text-gray-800 uppercase">
      {children}
    </h2>
  );
}
