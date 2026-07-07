/* eslint-disable react-hooks/incompatible-library */
"use client";

import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { Resume } from "@/types/resume";
import {
  personalInfoSchema,
  type PersonalInfoFormValues,
} from "@/features/resume/schemas/resume.schemas";
import { updatePersonalInfoAction } from "@/features/resume/actions/resume.actions";
import { useAutosave } from "@/shared/hooks/use-autosave";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface PersonalInfoFormProps {
  resume: Resume;
}

const SAVE_DELAY_MS = 1500;

export function PersonalInfoForm({ resume }: PersonalInfoFormProps) {
  const {
    register,
    watch,
    formState: { errors },
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      title: resume.title,
      fullName: resume.fullName ?? "",
      jobTitle: resume.jobTitle ?? "",
      email: resume.email ?? "",
      phone: resume.phone ?? "",
      location: resume.location ?? "",
      website: resume.website ?? "",
      linkedin: resume.linkedin ?? "",
      github: resume.github ?? "",
      summary: resume.summary ?? "",
    },
  });

  const formValues = watch();

  const handleSave = useCallback(
    async (values: PersonalInfoFormValues) => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.set(key, String(value));
        }
      });
      const result = await updatePersonalInfoAction(resume.id, null, formData);
      if (result.status === "error") {
        toast.error(result.message);
      }
      return result;
    },
    [resume.id],
  );

  const { saveState } = useAutosave({
    data: formValues,
    onSave: handleSave,
    delayMs: SAVE_DELAY_MS,
  });

  return (
    <div className="space-y-4">
      {/* Autosave indicator */}
      <div className="flex h-4 justify-end">
        <AutosaveIndicator state={saveState} />
      </div>

      <Field label="Resume Title" error={errors.title?.message}>
        <Input {...register("title")} placeholder="My Professional Resume" />
      </Field>
      <Field label="Full Name" error={errors.fullName?.message}>
        <Input {...register("fullName")} placeholder="Jane Smith" />
      </Field>
      <Field label="Job Title" error={errors.jobTitle?.message}>
        <Input {...register("jobTitle")} placeholder="Senior Software Engineer" />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <Input {...register("email")} type="email" placeholder="jane@example.com" />
      </Field>
      <Field label="Phone" error={errors.phone?.message}>
        <Input {...register("phone")} placeholder="+1 (555) 000-0000" />
      </Field>
      <Field label="Location" error={errors.location?.message}>
        <Input {...register("location")} placeholder="San Francisco, CA" />
      </Field>
      <Field label="Website" error={errors.website?.message}>
        <Input {...register("website")} placeholder="https://janedoe.com" />
      </Field>
      <Field label="LinkedIn" error={errors.linkedin?.message}>
        <Input {...register("linkedin")} placeholder="https://linkedin.com/in/jane" />
      </Field>
      <Field label="GitHub" error={errors.github?.message}>
        <Input {...register("github")} placeholder="https://github.com/jane" />
      </Field>
      <Field label="Professional Summary" error={errors.summary?.message}>
        <Textarea
          {...register("summary")}
          placeholder="Brief professional summary…"
          rows={4}
          className="resize-none"
        />
      </Field>
    </div>
  );
}

function AutosaveIndicator({ state }: { state: ReturnType<typeof useAutosave>["saveState"] }) {
  if (state === "idle") return null;

  const config = {
    saving: { text: "Saving…", className: "text-muted-foreground" },
    saved: { text: "Saved ✓", className: "text-emerald-600" },
    error: { text: "Save failed", className: "text-destructive" },
  } as const;

  const { text, className } = config[state];
  return <span className={`text-xs transition-opacity ${className}`}>{text}</span>;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
        {label}
      </Label>
      {children}
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  );
}
