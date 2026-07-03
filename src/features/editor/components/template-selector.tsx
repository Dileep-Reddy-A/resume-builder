"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import type { Resume } from "@/types/resume";
import { updateResumeSettingsAction } from "@/features/resume/actions/resume.actions";
import { AVAILABLE_TEMPLATES } from "@/features/templates/registry/template-renderer";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const THEME_COLORS = [
  { label: "Indigo", value: "#4F46E5" },
  { label: "Slate", value: "#334155" },
  { label: "Emerald", value: "#059669" },
  { label: "Rose", value: "#E11D48" },
  { label: "Amber", value: "#D97706" },
  { label: "Sky", value: "#0284C7" },
];

interface TemplateSelectorProps {
  resume: Resume;
}

export function TemplateSelector({ resume }: TemplateSelectorProps) {
  const [isPending, startTransition] = useTransition();

  function update(data: { templateId?: string; themeColor?: string; isPublic?: boolean }) {
    startTransition(async () => {
      const result = await updateResumeSettingsAction(resume.id, data);
      if (result.status === "error") {
        toast.error(result.message);
      }
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <Label className="text-muted-foreground mb-3 block text-xs font-medium tracking-wide uppercase">
          Template
        </Label>
        <div className="grid grid-cols-1 gap-2">
          {AVAILABLE_TEMPLATES.map((template) => (
            <button
              key={template.id}
              onClick={() => update({ templateId: template.id })}
              disabled={isPending}
              className={cn(
                "rounded-lg border-2 p-3 text-left transition-colors",
                resume.templateId === template.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50",
              )}
            >
              <span className="text-sm font-medium">{template.label}</span>
              <span className="text-muted-foreground mt-0.5 block text-xs">
                {template.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-muted-foreground mb-3 block text-xs font-medium tracking-wide uppercase">
          Accent Color
        </Label>
        <div className="flex flex-wrap gap-2">
          {THEME_COLORS.map((color) => (
            <button
              key={color.value}
              onClick={() => update({ themeColor: color.value })}
              disabled={isPending}
              title={color.label}
              className={cn(
                "h-8 w-8 rounded-full border-2 transition-transform hover:scale-110",
                resume.themeColor === color.value
                  ? "border-foreground scale-110"
                  : "border-transparent",
              )}
              style={{ backgroundColor: color.value }}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <Label className="text-sm font-medium">Public Resume</Label>
          <p className="text-muted-foreground mt-0.5 text-xs">Share a public link to your resume</p>
        </div>
        <Switch
          checked={resume.isPublic}
          onCheckedChange={(checked) => update({ isPublic: checked })}
          disabled={isPending}
        />
      </div>
    </div>
  );
}
