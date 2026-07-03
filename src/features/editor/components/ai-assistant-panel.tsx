"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import type { Resume } from "@/types/resume";
import { generateSuggestionsAction, tailorResumeAction } from "@/features/ai/actions/ai.actions";
import { updatePersonalInfoAction } from "@/features/resume/actions/resume.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface AiAssistantPanelProps {
  resume: Resume;
  onClose: () => void;
}

export function AiAssistantPanel({ resume, onClose }: AiAssistantPanelProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b p-4">
        <div>
          <h2 className="text-sm font-semibold">AI Assistant</h2>
          <p className="text-muted-foreground mt-0.5 text-xs">Powered by Claude</p>
        </div>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground text-sm transition-colors"
        >
          ✕
        </button>
      </div>

      <Tabs defaultValue="generate" className="flex flex-1 flex-col overflow-hidden">
        <TabsList className="shrink-0 rounded-none border-b">
          <TabsTrigger value="generate" className="text-xs">
            Generate
          </TabsTrigger>
          <TabsTrigger value="tailor" className="text-xs">
            Tailor to Job
          </TabsTrigger>
        </TabsList>
        <div className="flex-1 overflow-y-auto">
          <TabsContent value="generate" className="m-0 p-4">
            <GeneratePanel resumeId={resume.id} />
          </TabsContent>
          <TabsContent value="tailor" className="m-0 p-4">
            <TailorPanel resumeId={resume.id} existingSummary={resume.summary ?? ""} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

function GeneratePanel({ resumeId }: { resumeId: string }) {
  const [isPending, startTransition] = useTransition();
  const [jobTitle, setJobTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [result, setResult] = useState<{
    summary: string;
    bulletPoints: string[];
  } | null>(null);

  function handleGenerate() {
    if (!jobTitle.trim()) {
      toast.error("Job title is required");
      return;
    }

    startTransition(async () => {
      const response = await generateSuggestionsAction({
        jobTitle,
        skills,
        yearsOfExperience,
      });
      if (response.status === "success") {
        setResult(response.data);
      } else {
        toast.error(response.message);
      }
    });
  }

  function handleApplySummary() {
    if (!result) return;

    startTransition(async () => {
      const formData = new FormData();
      formData.set("title", "");
      formData.set("summary", result.summary);

      const response = await updatePersonalInfoAction(resumeId, null, formData);
      if (response.status === "success") {
        toast.success("Summary applied to resume");
      } else {
        toast.error(response.message);
      }
    });
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-xs">Job Title *</Label>
        <Input
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          placeholder="Software Engineer"
          className="text-sm"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs">Key Skills</Label>
        <Input
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          placeholder="React, TypeScript, Node.js"
          className="text-sm"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-xs">Years of Experience</Label>
        <Input
          value={yearsOfExperience}
          onChange={(e) => setYearsOfExperience(e.target.value)}
          placeholder="5"
          className="text-sm"
        />
      </div>
      <Button onClick={handleGenerate} disabled={isPending} className="w-full" size="sm">
        {isPending ? "Generating…" : "Generate Suggestions"}
      </Button>

      {result && (
        <div className="space-y-3 pt-2">
          <Separator />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold">Generated Summary</Label>
              <Button
                size="sm"
                variant="outline"
                className="h-6 text-xs"
                onClick={handleApplySummary}
              >
                Apply
              </Button>
            </div>
            <p className="text-muted-foreground bg-muted/50 rounded p-2 text-xs leading-relaxed">
              {result.summary}
            </p>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-semibold">Achievement Bullets</Label>
            <ul className="space-y-1.5">
              {result.bulletPoints.map((bullet, i) => (
                <li
                  key={i}
                  className="text-muted-foreground bg-muted/50 rounded p-2 text-xs leading-relaxed"
                >
                  • {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function TailorPanel({ resumeId, existingSummary }: { resumeId: string; existingSummary: string }) {
  const [isPending, startTransition] = useTransition();
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<{
    tailoredSummary: string;
    keywords: string[];
    suggestions: string[];
  } | null>(null);

  function handleTailor() {
    if (!jobDescription.trim()) {
      toast.error("Job description is required");
      return;
    }

    startTransition(async () => {
      const response = await tailorResumeAction(existingSummary, jobDescription);
      if (response.status === "success") {
        setResult(response.data);
      } else {
        toast.error(response.message);
      }
    });
  }

  function handleApplySummary() {
    if (!result) return;

    startTransition(async () => {
      const formData = new FormData();
      formData.set("title", "");
      formData.set("summary", result.tailoredSummary);
      const response = await updatePersonalInfoAction(resumeId, null, formData);
      if (response.status === "success") {
        toast.success("Tailored summary applied");
      } else {
        toast.error(response.message);
      }
    });
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-xs">Job Description *</Label>
        <Textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here…"
          className="resize-none text-xs"
          rows={6}
        />
      </div>
      <Button onClick={handleTailor} disabled={isPending} className="w-full" size="sm">
        {isPending ? "Tailoring…" : "Tailor Resume"}
      </Button>

      {result && (
        <div className="space-y-3 pt-2">
          <Separator />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-semibold">Tailored Summary</Label>
              <Button
                size="sm"
                variant="outline"
                className="h-6 text-xs"
                onClick={handleApplySummary}
              >
                Apply
              </Button>
            </div>
            <p className="text-muted-foreground bg-muted/50 rounded p-2 text-xs leading-relaxed">
              {result.tailoredSummary}
            </p>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-semibold">ATS Keywords</Label>
            <div className="flex flex-wrap gap-1">
              {result.keywords.map((kw) => (
                <Badge key={kw} variant="secondary" className="text-xs">
                  {kw}
                </Badge>
              ))}
            </div>
          </div>
          {result.suggestions.length > 0 && (
            <div className="space-y-2">
              <Label className="text-xs font-semibold">Suggestions</Label>
              <ul className="space-y-1.5">
                {result.suggestions.map((s, i) => (
                  <li key={i} className="text-muted-foreground text-xs">
                    → {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
