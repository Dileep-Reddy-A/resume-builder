"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Resume, Section } from "@/types/resume";
import {
  addSectionAction,
  deleteSectionAction,
  reorderSectionsAction,
  updateSectionAction,
} from "@/features/resume/actions/resume.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import type { SectionType } from "@/types/resume";
import { SectionItemsList } from "./section-items-list";

const SECTION_TYPE_LABELS: Record<SectionType, string> = {
  EXPERIENCE: "Experience",
  EDUCATION: "Education",
  SKILLS: "Skills",
  PROJECTS: "Projects",
  CERTIFICATIONS: "Certifications",
  LANGUAGES: "Languages",
  ACHIEVEMENTS: "Achievements",
  CUSTOM: "Custom",
};

interface SectionManagerProps {
  resume: Resume;
}

export function SectionManager({ resume }: SectionManagerProps) {
  const [sections, setSections] = useState(resume.sections);
  const [isPending, startTransition] = useTransition();
  const [newType, setNewType] = useState<SectionType>("EXPERIENCE");
  const [newTitle, setNewTitle] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sections.findIndex((s) => s.id === active.id);
    const newIndex = sections.findIndex((s) => s.id === over.id);
    const reordered = arrayMove(sections, oldIndex, newIndex);
    setSections(reordered);

    startTransition(async () => {
      const result = await reorderSectionsAction(
        resume.id,
        reordered.map((s) => s.id),
      );
      if (result.status === "error") {
        setSections(sections); // revert
        toast.error(result.message);
      }
    });
  }

  function handleAddSection() {
    if (!newTitle.trim()) {
      toast.error("Section title is required");
      return;
    }

    startTransition(async () => {
      const result = await addSectionAction(resume.id, {
        type: newType,
        title: newTitle.trim(),
      });
      if (result.status === "success") {
        setNewTitle("");
        setIsAdding(false);
        toast.success("Section added");
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <div className="space-y-3">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          {sections.map((section) => (
            <SortableSection key={section.id} section={section} resumeId={resume.id} />
          ))}
        </SortableContext>
      </DndContext>

      {isAdding ? (
        <div className="bg-muted/30 space-y-3 rounded-lg border p-3">
          <Select value={newType} onValueChange={(v) => setNewType(v as SectionType)}>
            <SelectTrigger className="h-8 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(SECTION_TYPE_LABELS).map(([type, label]) => (
                <SelectItem key={type} value={type} className="text-sm">
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Section title"
            className="h-8 text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddSection();
              if (e.key === "Escape") setIsAdding(false);
            }}
            autoFocus
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleAddSection} disabled={isPending}>
              Add
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="outline" size="sm" className="w-full" onClick={() => setIsAdding(true)}>
          + Add Section
        </Button>
      )}
    </div>
  );
}

function SortableSection({ section, resumeId }: { section: Section; resumeId: string }) {
  const [isPending, startTransition] = useTransition();
  const [isExpanded, setIsExpanded] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteSectionAction(resumeId, section.id);
      if (result.status === "error") {
        toast.error(result.message);
      }
    });
  }

  function handleToggleVisibility(visible: boolean) {
    startTransition(async () => {
      await updateSectionAction(resumeId, section.id, { isVisible: visible });
    });
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-background group overflow-hidden rounded-lg border"
    >
      {/* Header row */}
      <div className="flex items-center gap-2 px-3 py-2">
        <button
          {...attributes}
          {...listeners}
          className="text-muted-foreground shrink-0 cursor-grab touch-none active:cursor-grabbing"
          aria-label="Drag to reorder"
        >
          ⠿
        </button>

        <button
          onClick={() => setIsExpanded((v) => !v)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          <span className="truncate text-sm font-medium">{section.title}</span>
          <Badge variant="outline" className="shrink-0 text-xs">
            {SECTION_TYPE_LABELS[section.type]}
          </Badge>
          {section.items.length > 0 && (
            <span className="text-muted-foreground shrink-0 text-xs">({section.items.length})</span>
          )}
          <span className="text-muted-foreground ml-auto shrink-0 text-xs">
            {isExpanded ? "▲" : "▼"}
          </span>
        </button>

        <Switch
          checked={section.isVisible}
          onCheckedChange={handleToggleVisibility}
          disabled={isPending}
          aria-label="Toggle visibility"
        />

        <button
          onClick={handleDelete}
          disabled={isPending}
          className="text-muted-foreground hover:text-destructive shrink-0 opacity-0 transition-colors group-hover:opacity-100"
          aria-label="Delete section"
        >
          ✕
        </button>
      </div>

      {/* Expandable items list */}
      {isExpanded && (
        <div className="border-t px-3 pb-3">
          <SectionItemsList section={section} resumeId={resumeId} />
        </div>
      )}
    </div>
  );
}
