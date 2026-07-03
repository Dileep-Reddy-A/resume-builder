import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getResume } from "@/application/resume/resume.service";
import { ResumeEditor } from "@/features/editor/components/resume-editor";
import { ResumeNotFoundError, ResumeOwnershipError } from "@/domain/resume/errors/resume-errors";
import { toPrismaResume } from "@/types/resume";
import type { Metadata } from "next";

interface EditorPageProps {
  params: Promise<{ resumeId: string }>;
}

export async function generateMetadata({ params }: EditorPageProps): Promise<Metadata> {
  const { resumeId } = await params;
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return { title: "Editor" };

  try {
    const resume = await getResume(resumeId, session.user.id);
    return { title: resume.title };
  } catch {
    return { title: "Editor" };
  }
}

export default async function EditorPage({ params }: EditorPageProps) {
  const { resumeId } = await params;
  const session = await auth.api.getSession({ headers: await headers() });

  // Layout guarantees session
  const userId = session!.user.id;

  let rawResume;
  try {
    rawResume = await getResume(resumeId, userId);
  } catch (error) {
    if (error instanceof ResumeNotFoundError || error instanceof ResumeOwnershipError) {
      notFound();
    }
    throw error;
  }

  const resume = toPrismaResume(rawResume);
  return <ResumeEditor resume={resume} />;
}
