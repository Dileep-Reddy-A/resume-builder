/* eslint-disable react-hooks/incompatible-library */
"use client";

import { useTransition } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { updateSectionItemAction } from "@/features/resume/actions/resume.actions";
import type { SectionItemContent, SectionType } from "@/types/resume";
import {
  experienceItemSchema,
  educationItemSchema,
  skillItemSchema,
  projectItemSchema,
  certificationItemSchema,
  languageItemSchema,
  achievementItemSchema,
  customItemSchema,
  type ExperienceItemFormValues,
  type EducationItemFormValues,
  type SkillItemFormValues,
  type ProjectItemFormValues,
  type CertificationItemFormValues,
  type LanguageItemFormValues,
  type AchievementItemFormValues,
  type CustomItemFormValues,
} from "@/features/resume/schemas/resume.schemas";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BulletPointsField } from "./bullet-points-field";

interface SectionItemFormProps {
  sectionType: SectionType;
  existingContent?: SectionItemContent;
  itemId?: string;
  resumeId?: string;
  sectionId?: string;
  onSubmit: (content: SectionItemContent) => void;
  onCancel: () => void;
  isPending?: boolean;
}

export function SectionItemForm({
  sectionType,
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending = false,
}: SectionItemFormProps) {
  const sharedProps = {
    existingContent,
    itemId,
    resumeId,
    sectionId,
    onSubmit,
    onCancel,
    isPending,
  };

  switch (sectionType) {
    case "EXPERIENCE":
      return <ExperienceForm {...sharedProps} />;
    case "EDUCATION":
      return <EducationForm {...sharedProps} />;
    case "SKILLS":
      return <SkillForm {...sharedProps} />;
    case "PROJECTS":
      return <ProjectForm {...sharedProps} />;
    case "CERTIFICATIONS":
      return <CertificationForm {...sharedProps} />;
    case "LANGUAGES":
      return <LanguageForm {...sharedProps} />;
    case "ACHIEVEMENTS":
      return <CustomForm sectionType="ACHIEVEMENTS" {...sharedProps} />;
    case "CUSTOM":
      return <CustomForm sectionType="CUSTOM" {...sharedProps} />;
  }
}

// ─── Shared helpers ────────────────────────────────────────────────────────────

interface SubFormProps {
  existingContent?: SectionItemContent;
  itemId?: string;
  resumeId?: string;
  sectionId?: string;
  onSubmit: (content: SectionItemContent) => void;
  onCancel: () => void;
  isPending: boolean;
}

function FormShell({
  children,
  onCancel,
  isPending,
  submitLabel = "Save",
}: {
  children: React.ReactNode;
  onCancel: () => void;
  isPending: boolean;
  submitLabel?: string;
}) {
  return (
    <div className="space-y-3">
      {children}
      <div className="flex gap-2 pt-1">
        <Button type="submit" size="sm" disabled={isPending} className="flex-1">
          {isPending ? "Saving…" : submitLabel}
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  required,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div className="space-y-1">
      <Label className="text-xs">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </Label>
      {children}
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  );
}

function useItemSave({
  itemId,
  resumeId,
  sectionId,
}: {
  itemId?: string;
  resumeId?: string;
  sectionId?: string;
}) {
  const [isUpdating, startTransition] = useTransition();

  function saveUpdate(content: SectionItemContent, onSuccess: (c: SectionItemContent) => void) {
    if (!itemId || !resumeId || !sectionId) return;
    startTransition(async () => {
      const result = await updateSectionItemAction(resumeId, sectionId, itemId, content);
      if (result.status === "success") {
        onSuccess(content);
        toast.success("Saved");
      } else {
        toast.error(result.message);
      }
    });
  }

  return { saveUpdate, isUpdating };
}

// ─── Experience Form ───────────────────────────────────────────────────────────

function ExperienceForm({
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending,
}: SubFormProps) {
  const { saveUpdate, isUpdating } = useItemSave({ itemId, resumeId, sectionId });
  const isEdit = !!itemId;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ExperienceItemFormValues>({
    resolver: zodResolver(experienceItemSchema) as unknown as Resolver<ExperienceItemFormValues>,
    defaultValues: (existingContent as ExperienceItemFormValues | undefined) ?? {
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
      description: "",
      bulletPoints: [],
    },
  });

  const isCurrent = watch("isCurrent");
  const bulletPoints = watch("bulletPoints") ?? [];

  function onFormSubmit(values: ExperienceItemFormValues) {
    if (isEdit) {
      saveUpdate(values as SectionItemContent, onSubmit);
    } else {
      onSubmit(values as SectionItemContent);
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <FormShell
        onCancel={onCancel}
        isPending={isPending || isUpdating}
        submitLabel={isEdit ? "Update" : "Add"}
      >
        <div className="grid grid-cols-2 gap-2">
          <Field label="Company" required error={errors.company?.message}>
            <Input {...register("company")} placeholder="Acme Corp" className="h-7 text-xs" />
          </Field>
          <Field label="Position" required error={errors.position?.message}>
            <Input
              {...register("position")}
              placeholder="Software Engineer"
              className="h-7 text-xs"
            />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Start Date" required error={errors.startDate?.message}>
            <Input {...register("startDate")} placeholder="Jan 2022" className="h-7 text-xs" />
          </Field>
          <Field label="End Date" error={errors.endDate?.message}>
            <Input
              {...register("endDate")}
              placeholder="Dec 2023"
              className="h-7 text-xs"
              disabled={isCurrent}
            />
          </Field>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            checked={isCurrent}
            onCheckedChange={(v) => setValue("isCurrent", v)}
            id="exp-isCurrent"
          />
          <Label htmlFor="exp-isCurrent" className="cursor-pointer text-xs">
            Currently working here
          </Label>
        </div>
        <Field label="Location" error={errors.location?.message}>
          <Input
            {...register("location")}
            placeholder="San Francisco, CA"
            className="h-7 text-xs"
          />
        </Field>
        <Field label="Description" error={errors.description?.message}>
          <Textarea
            {...register("description")}
            placeholder="Brief description…"
            rows={2}
            className="resize-none text-xs"
          />
        </Field>
        <Field label="Key Achievements">
          <BulletPointsField
            value={bulletPoints}
            onChange={(pts) => setValue("bulletPoints", pts)}
            placeholder="Increased team productivity by 30%…"
          />
        </Field>
      </FormShell>
    </form>
  );
}

// ─── Education Form ────────────────────────────────────────────────────────────

function EducationForm({
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending,
}: SubFormProps) {
  const { saveUpdate, isUpdating } = useItemSave({ itemId, resumeId, sectionId });
  const isEdit = !!itemId;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<EducationItemFormValues>({
    resolver: zodResolver(educationItemSchema) as unknown as Resolver<EducationItemFormValues>,
    defaultValues: (existingContent as EducationItemFormValues | undefined) ?? {
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
      gpa: "",
      description: "",
    },
  });

  const isCurrent = watch("isCurrent");

  function onFormSubmit(values: EducationItemFormValues) {
    if (isEdit) {
      saveUpdate(values as SectionItemContent, onSubmit);
    } else {
      onSubmit(values as SectionItemContent);
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <FormShell
        onCancel={onCancel}
        isPending={isPending || isUpdating}
        submitLabel={isEdit ? "Update" : "Add"}
      >
        <Field label="Institution" required error={errors.institution?.message}>
          <Input {...register("institution")} placeholder="MIT" className="h-7 text-xs" />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Degree" required error={errors.degree?.message}>
            <Input
              {...register("degree")}
              placeholder="Bachelor of Science"
              className="h-7 text-xs"
            />
          </Field>
          <Field label="Field of Study" error={errors.field?.message}>
            <Input {...register("field")} placeholder="Computer Science" className="h-7 text-xs" />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Start" required error={errors.startDate?.message}>
            <Input {...register("startDate")} placeholder="Sep 2018" className="h-7 text-xs" />
          </Field>
          <Field label="End" error={errors.endDate?.message}>
            <Input
              {...register("endDate")}
              placeholder="May 2022"
              className="h-7 text-xs"
              disabled={isCurrent}
            />
          </Field>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            checked={isCurrent}
            onCheckedChange={(v) => setValue("isCurrent", v)}
            id="edu-isCurrent"
          />
          <Label htmlFor="edu-isCurrent" className="cursor-pointer text-xs">
            Currently studying
          </Label>
        </div>
        <Field label="GPA" error={errors.gpa?.message}>
          <Input {...register("gpa")} placeholder="3.9 / 4.0" className="h-7 text-xs" />
        </Field>
      </FormShell>
    </form>
  );
}

// ─── Skill Form ────────────────────────────────────────────────────────────────

function SkillForm({
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending,
}: SubFormProps) {
  const { saveUpdate, isUpdating } = useItemSave({ itemId, resumeId, sectionId });
  const isEdit = !!itemId;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SkillItemFormValues>({
    resolver: zodResolver(skillItemSchema) as unknown as Resolver<SkillItemFormValues>,
    defaultValues: (existingContent as SkillItemFormValues | undefined) ?? {
      name: "",
      level: undefined,
    },
  });

  const level = watch("level");

  function onFormSubmit(values: SkillItemFormValues) {
    if (isEdit) {
      saveUpdate(values as SectionItemContent, onSubmit);
    } else {
      onSubmit(values as SectionItemContent);
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <FormShell
        onCancel={onCancel}
        isPending={isPending || isUpdating}
        submitLabel={isEdit ? "Update" : "Add"}
      >
        <Field label="Skill Name" required error={errors.name?.message}>
          <Input {...register("name")} placeholder="TypeScript" className="h-7 text-xs" autoFocus />
        </Field>
        <Field label="Level" error={errors.level?.message}>
          <Select
            value={level ?? ""}
            onValueChange={(v) =>
              setValue("level", v === "" ? undefined : (v as SkillItemFormValues["level"]))
            }
          >
            <SelectTrigger className="h-7 text-xs">
              <SelectValue placeholder="Select level (optional)" />
            </SelectTrigger>
            <SelectContent>
              {["Beginner", "Intermediate", "Advanced", "Expert"].map((l) => (
                <SelectItem key={l} value={l} className="text-xs">
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </FormShell>
    </form>
  );
}

// ─── Project Form ──────────────────────────────────────────────────────────────

function ProjectForm({
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending,
}: SubFormProps) {
  const { saveUpdate, isUpdating } = useItemSave({ itemId, resumeId, sectionId });
  const isEdit = !!itemId;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProjectItemFormValues>({
    resolver: zodResolver(projectItemSchema) as unknown as Resolver<ProjectItemFormValues>,
    defaultValues: (existingContent as ProjectItemFormValues | undefined) ?? {
      name: "",
      description: "",
      url: "",
      technologies: [],
      startDate: "",
      endDate: "",
    },
  });

  const technologies = watch("technologies") ?? [];

  function onFormSubmit(values: ProjectItemFormValues) {
    if (isEdit) {
      saveUpdate(values as SectionItemContent, onSubmit);
    } else {
      onSubmit(values as SectionItemContent);
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <FormShell
        onCancel={onCancel}
        isPending={isPending || isUpdating}
        submitLabel={isEdit ? "Update" : "Add"}
      >
        <Field label="Project Name" required error={errors.name?.message}>
          <Input {...register("name")} placeholder="Open Source CLI" className="h-7 text-xs" />
        </Field>
        <Field label="Description" error={errors.description?.message}>
          <Textarea
            {...register("description")}
            placeholder="Brief description…"
            rows={2}
            className="resize-none text-xs"
          />
        </Field>
        <Field label="URL" error={errors.url?.message}>
          <Input
            {...register("url")}
            placeholder="https://github.com/user/project"
            className="h-7 text-xs"
          />
        </Field>
        <Field label="Technologies (comma-separated)">
          <Input
            placeholder="React, TypeScript, Node.js"
            className="h-7 text-xs"
            defaultValue={technologies.join(", ")}
            onChange={(e) =>
              setValue(
                "technologies",
                e.target.value
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              )
            }
          />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Start" error={errors.startDate?.message}>
            <Input {...register("startDate")} placeholder="Jan 2023" className="h-7 text-xs" />
          </Field>
          <Field label="End" error={errors.endDate?.message}>
            <Input {...register("endDate")} placeholder="Mar 2023" className="h-7 text-xs" />
          </Field>
        </div>
      </FormShell>
    </form>
  );
}

// ─── Certification Form ────────────────────────────────────────────────────────

function CertificationForm({
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending,
}: SubFormProps) {
  const { saveUpdate, isUpdating } = useItemSave({ itemId, resumeId, sectionId });
  const isEdit = !!itemId;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CertificationItemFormValues>({
    resolver: zodResolver(
      certificationItemSchema,
    ) as unknown as Resolver<CertificationItemFormValues>,
    defaultValues: (existingContent as CertificationItemFormValues | undefined) ?? {
      name: "",
      issuer: "",
      issueDate: "",
      expiryDate: "",
      credentialId: "",
      url: "",
    },
  });

  function onFormSubmit(values: CertificationItemFormValues) {
    if (isEdit) {
      saveUpdate(values as SectionItemContent, onSubmit);
    } else {
      onSubmit(values as SectionItemContent);
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <FormShell
        onCancel={onCancel}
        isPending={isPending || isUpdating}
        submitLabel={isEdit ? "Update" : "Add"}
      >
        <Field label="Certification Name" required error={errors.name?.message}>
          <Input
            {...register("name")}
            placeholder="AWS Solutions Architect"
            className="h-7 text-xs"
          />
        </Field>
        <Field label="Issuing Organization" required error={errors.issuer?.message}>
          <Input
            {...register("issuer")}
            placeholder="Amazon Web Services"
            className="h-7 text-xs"
          />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Issue Date">
            <Input {...register("issueDate")} placeholder="Jan 2024" className="h-7 text-xs" />
          </Field>
          <Field label="Expiry Date">
            <Input {...register("expiryDate")} placeholder="Jan 2027" className="h-7 text-xs" />
          </Field>
        </div>
        <Field label="Credential ID">
          <Input {...register("credentialId")} placeholder="ABC-123" className="h-7 text-xs" />
        </Field>
        <Field label="Verification URL">
          <Input
            {...register("url")}
            placeholder="https://verify.example.com"
            className="h-7 text-xs"
          />
        </Field>
      </FormShell>
    </form>
  );
}

// ─── Language Form ─────────────────────────────────────────────────────────────

function LanguageForm({
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending,
}: SubFormProps) {
  const { saveUpdate, isUpdating } = useItemSave({ itemId, resumeId, sectionId });
  const isEdit = !!itemId;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<LanguageItemFormValues>({
    resolver: zodResolver(languageItemSchema) as unknown as Resolver<LanguageItemFormValues>,
    defaultValues: (existingContent as LanguageItemFormValues | undefined) ?? {
      name: "",
      proficiency: undefined,
    },
  });

  const proficiency = watch("proficiency");

  function onFormSubmit(values: LanguageItemFormValues) {
    if (isEdit) {
      saveUpdate(values as SectionItemContent, onSubmit);
    } else {
      onSubmit(values as SectionItemContent);
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <FormShell
        onCancel={onCancel}
        isPending={isPending || isUpdating}
        submitLabel={isEdit ? "Update" : "Add"}
      >
        <Field label="Language" required error={errors.name?.message}>
          <Input {...register("name")} placeholder="Spanish" className="h-7 text-xs" autoFocus />
        </Field>
        <Field label="Proficiency" error={errors.proficiency?.message}>
          <Select
            value={proficiency ?? ""}
            onValueChange={(v) =>
              setValue(
                "proficiency",
                v === "" ? undefined : (v as LanguageItemFormValues["proficiency"]),
              )
            }
          >
            <SelectTrigger className="h-7 text-xs">
              <SelectValue placeholder="Select proficiency (optional)" />
            </SelectTrigger>
            <SelectContent>
              {["Native", "Fluent", "Advanced", "Intermediate", "Beginner"].map((l) => (
                <SelectItem key={l} value={l} className="text-xs">
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </FormShell>
    </form>
  );
}

// ─── Achievement / Custom Form ─────────────────────────────────────────────────

function CustomForm({
  sectionType,
  existingContent,
  itemId,
  resumeId,
  sectionId,
  onSubmit,
  onCancel,
  isPending,
}: SubFormProps & { sectionType: "CUSTOM" | "ACHIEVEMENTS" }) {
  const { saveUpdate, isUpdating } = useItemSave({ itemId, resumeId, sectionId });
  const isEdit = !!itemId;
  const isAchievement = sectionType === "ACHIEVEMENTS";

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AchievementItemFormValues & CustomItemFormValues>({
    resolver: zodResolver(
      isAchievement ? achievementItemSchema : customItemSchema,
    ) as unknown as Resolver<AchievementItemFormValues & CustomItemFormValues>,
    defaultValues:
      (existingContent as (AchievementItemFormValues & CustomItemFormValues) | undefined) ??
      (isAchievement
        ? { title: "", description: "", date: "", bulletPoints: [] }
        : { title: "", description: "", bulletPoints: [], date: "" }),
  });

  const bulletPoints = watch("bulletPoints") ?? [];
  const titleError = errors.title?.message;

  function onFormSubmit(values: AchievementItemFormValues & CustomItemFormValues) {
    if (isEdit) {
      saveUpdate(values as SectionItemContent, onSubmit);
    } else {
      onSubmit(values as SectionItemContent);
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      <FormShell
        onCancel={onCancel}
        isPending={isPending || isUpdating}
        submitLabel={isEdit ? "Update" : "Add"}
      >
        <Field label="Title" required error={titleError}>
          <Input {...register("title")} placeholder="Title" className="h-7 text-xs" autoFocus />
        </Field>
        <Field label="Description">
          <Textarea
            {...register("description")}
            placeholder="Description…"
            rows={2}
            className="resize-none text-xs"
          />
        </Field>
        {isAchievement && (
          <Field label="Date">
            <Input {...register("date")} placeholder="Mar 2024" className="h-7 text-xs" />
          </Field>
        )}
        {!isAchievement && (
          <Field label="Bullet Points">
            <BulletPointsField
              value={bulletPoints}
              onChange={(pts) => setValue("bulletPoints", pts)}
              placeholder="Add a bullet point…"
            />
          </Field>
        )}
      </FormShell>
    </form>
  );
}
