import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicResume } from "@/application/resume/resume.service";
import { ClassicPreview } from "@/features/templates/components/classic-preview";
import { ModernPreview } from "@/features/templates/components/modern-preview";
import { MinimalPreview } from "@/features/templates/components/minimal-preview";
import { toPrismaResume } from "@/types/resume";

interface PublicResumePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PublicResumePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resume = await getPublicResume(slug);

  if (!resume) return { title: "Resume Not Found" };

  return {
    title: resume.fullName ? `${resume.fullName} — Resume` : resume.title,
    description: resume.summary ?? undefined,
  };
}

export default async function PublicResumePage({ params }: PublicResumePageProps) {
  const { slug } = await params;
  const resume = await getPublicResume(slug);

  if (!resume) notFound();

  const fullResume = toPrismaResume(resume);

  return (
    <div className="bg-muted/30 min-h-screen px-4 py-8">
      <div className="mx-auto max-w-[794px]">
        {resume.templateId === "modern" ? (
          <ModernPreview resume={fullResume} />
        ) : resume.templateId === "minimal" ? (
          <MinimalPreview resume={fullResume} />
        ) : (
          <ClassicPreview resume={fullResume} />
        )}
      </div>
    </div>
  );
}
