"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Resume } from "@/types/resume";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PersonalInfoForm } from "./personal-info-form";
import { SectionManager } from "./section-manager";
import { TemplateSelector } from "./template-selector";
import { ResumePreview } from "./resume-preview";
import { AiAssistantPanel } from "./ai-assistant-panel";
import { ExportPdfButton } from "./export-pdf-button";
import { Separator } from "@/components/ui/separator";

interface ResumeEditorProps {
  resume: Resume;
}

export function ResumeEditor({ resume }: ResumeEditorProps) {
  const router = useRouter();
  const [showAiPanel, setShowAiPanel] = useState(false);

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Toolbar */}
      <div className="bg-background flex h-12 shrink-0 items-center gap-3 border-b px-4">
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => router.push("/dashboard")}
        >
          ← Dashboard
        </Button>
        <Separator orientation="vertical" className="h-5" />
        <span className="max-w-[200px] truncate text-sm font-medium">{resume.title}</span>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowAiPanel(!showAiPanel)}>
            ✨ AI Assist
          </Button>
          <ExportPdfButton resumeId={resume.id} />
        </div>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel — editor */}
        <aside className="flex w-[400px] shrink-0 flex-col overflow-hidden border-r">
          <Tabs defaultValue="info" className="flex flex-1 flex-col overflow-hidden">
            <TabsList className="h-10 shrink-0 justify-start rounded-none border-b px-4">
              <TabsTrigger value="info" className="text-xs">
                Info
              </TabsTrigger>
              <TabsTrigger value="sections" className="text-xs">
                Sections
              </TabsTrigger>
              <TabsTrigger value="design" className="text-xs">
                Design
              </TabsTrigger>
            </TabsList>

            <div className="flex-1 overflow-y-auto">
              <TabsContent value="info" className="m-0 p-4">
                <PersonalInfoForm resume={resume} />
              </TabsContent>
              <TabsContent value="sections" className="m-0 p-4">
                <SectionManager resume={resume} />
              </TabsContent>
              <TabsContent value="design" className="m-0 p-4">
                <TemplateSelector resume={resume} />
              </TabsContent>
            </div>
          </Tabs>
        </aside>

        {/* Center — preview */}
        <main className="bg-muted/30 flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-[794px]">
            <ResumePreview resume={resume} />
          </div>
        </main>

        {/* Right — AI panel (conditional) */}
        {showAiPanel && (
          <aside className="w-[340px] shrink-0 overflow-y-auto border-l">
            <AiAssistantPanel resume={resume} onClose={() => setShowAiPanel(false)} />
          </aside>
        )}
      </div>
    </div>
  );
}
