"use client";

import type { Resume } from "@/types/resume";
import { ClassicPreview } from "@/features/templates/components/classic-preview";
import { ModernPreview } from "@/features/templates/components/modern-preview";
import { MinimalPreview } from "@/features/templates/components/minimal-preview";

interface ResumePreviewProps {
  resume: Resume;
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  const previewProps = { resume };

  switch (resume.templateId) {
    case "modern":
      return <ModernPreview {...previewProps} />;
    case "minimal":
      return <MinimalPreview {...previewProps} />;
    default:
      return <ClassicPreview {...previewProps} />;
  }
}
