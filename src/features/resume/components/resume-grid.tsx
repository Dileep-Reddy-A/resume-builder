import Link from "next/link";
import type { ResumeSummary } from "@/types/resume";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ResumeCardMenu } from "./resume-card-menu";

interface ResumeGridProps {
  resumes: ResumeSummary[];
}

export function ResumeGrid({ resumes }: ResumeGridProps) {
  if (resumes.length === 0) {
    return (
      <div className="text-muted-foreground py-24 text-center">
        <p className="text-lg">No resumes yet.</p>
        <p className="mt-1 text-sm">Click &ldquo;New Resume&rdquo; to create your first one.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {resumes.map((resume) => (
        <ResumeCard key={resume.id} resume={resume} />
      ))}
    </div>
  );
}

function ResumeCard({ resume }: { resume: ResumeSummary }) {
  const updatedAt = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(new Date(resume.updatedAt));

  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-2 text-base leading-tight">
            <Link href={`/editor/${resume.id}`} className="hover:text-primary transition-colors">
              {resume.title}
            </Link>
          </CardTitle>
          <ResumeCardMenu resumeId={resume.id} resumeTitle={resume.title} />
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        {resume.fullName && <p className="text-muted-foreground text-sm">{resume.fullName}</p>}
        {resume.jobTitle && (
          <p className="text-muted-foreground mt-0.5 text-xs">{resume.jobTitle}</p>
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-0">
        <span className="text-muted-foreground text-xs">{updatedAt}</span>
        <div className="flex gap-2">
          <Badge variant="outline" className="text-xs capitalize">
            {resume.templateId}
          </Badge>
          {resume.isPublic && (
            <Badge variant="secondary" className="text-xs">
              Public
            </Badge>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
