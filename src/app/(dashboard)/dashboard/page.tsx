import type { Metadata } from "next";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { listResumes } from "@/application/resume/resume.service";
import { ResumeGrid } from "@/features/resume/components/resume-grid";
import { CreateResumeButton } from "@/features/resume/components/create-resume-button";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  // Layout guarantees session exists — safe assertion
  const userId = session!.user.id;

  const resumes = await listResumes(userId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Resumes</h1>
          <p className="text-muted-foreground mt-1">
            {resumes.length === 0
              ? "Create your first resume to get started"
              : `${resumes.length} resume${resumes.length === 1 ? "" : "s"}`}
          </p>
        </div>
        <CreateResumeButton />
      </div>

      <ResumeGrid resumes={resumes} />
    </div>
  );
}
