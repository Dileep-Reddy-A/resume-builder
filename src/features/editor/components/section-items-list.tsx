"use client";

import { useState, useTransition } from "react";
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
import { toast } from "sonner";
import type { Section, SectionItem, SectionItemContent } from "@/types/resume";
import {
  addSectionItemAction,
  deleteSectionItemAction,
  reorderSectionItemsAction,
} from "@/features/resume/actions/resume.actions";
import { SectionItemForm } from "./section-item-form";
import { Button } from "@/components/ui/button";

interface SectionItemsListProps {
  section: Section;
  resumeId: string;
}

export function SectionItemsList({ section, resumeId }: SectionItemsListProps) {
  const [items, setItems] = useState(section.items);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isPending, startTransition] = useTransition();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => i.id === active.id);
    const newIndex = items.findIndex((i) => i.id === over.id);
    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);

    startTransition(async () => {
      const result = await reorderSectionItemsAction(
        resumeId,
        section.id,
        reordered.map((i) => i.id),
      );
      if (result.status === "error") {
        setItems(items);
        toast.error(result.message);
      }
    });
  }

  function handleAdd(content: SectionItemContent) {
    startTransition(async () => {
      const result = await addSectionItemAction(resumeId, section.id, content);
      if (result.status === "success") {
        setShowAddForm(false);
        toast.success("Entry added");
      } else {
        toast.error(result.message);
      }
    });
  }

  function handleDelete(itemId: string) {
    startTransition(async () => {
      const result = await deleteSectionItemAction(resumeId, section.id, itemId);
      if (result.status === "success") {
        setItems((prev) => prev.filter((i) => i.id !== itemId));
        toast.success("Entry deleted");
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <div className="space-y-2 pt-1">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          {items.map((item) => (
            <SortableItem
              key={item.id}
              item={item}
              sectionType={section.type}
              resumeId={resumeId}
              sectionId={section.id}
              isEditing={editingItemId === item.id}
              onEditStart={() => setEditingItemId(item.id)}
              onEditClose={() => setEditingItemId(null)}
              onDelete={() => handleDelete(item.id)}
              isPending={isPending}
            />
          ))}
        </SortableContext>
      </DndContext>

      {showAddForm ? (
        <div className="bg-muted/30 rounded-lg border p-3">
          <p className="text-muted-foreground mb-3 text-xs font-medium">
            New {section.title} entry
          </p>
          <SectionItemForm
            sectionType={section.type}
            onSubmit={handleAdd}
            onCancel={() => setShowAddForm(false)}
            isPending={isPending}
          />
        </div>
      ) : (
        <Button
          variant="outline"
          size="sm"
          className="w-full text-xs"
          onClick={() => setShowAddForm(true)}
        >
          + Add entry
        </Button>
      )}
    </div>
  );
}

function SortableItem({
  item,
  sectionType,
  resumeId,
  sectionId,
  isEditing,
  onEditStart,
  onEditClose,
  onDelete,
  isPending,
}: {
  item: SectionItem;
  sectionType: Section["type"];
  resumeId: string;
  sectionId: string;
  isEditing: boolean;
  onEditStart: () => void;
  onEditClose: () => void;
  onDelete: () => void;
  isPending: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const label = getItemLabel(item.content as unknown as Record<string, unknown>, sectionType);

  if (isEditing) {
    return (
      <div ref={setNodeRef} style={style} className="bg-muted/30 rounded-lg border p-3">
        <SectionItemForm
          sectionType={sectionType}
          existingContent={item.content as SectionItemContent}
          itemId={item.id}
          resumeId={resumeId}
          sectionId={sectionId}
          onSubmit={onEditClose}
          onCancel={onEditClose}
          isPending={isPending}
        />
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-background group flex items-center gap-2 rounded-lg border px-3 py-2"
    >
      <button
        {...attributes}
        {...listeners}
        className="text-muted-foreground shrink-0 cursor-grab touch-none text-sm active:cursor-grabbing"
        aria-label="Drag to reorder"
      >
        ⠿
      </button>
      <span className="flex-1 truncate text-sm">{label}</span>
      <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        <button
          onClick={onEditStart}
          className="text-muted-foreground hover:text-foreground px-1 text-xs transition-colors"
        >
          Edit
        </button>
        <DeleteButton onDelete={onDelete} isPending={isPending} />
      </div>
    </div>
  );
}

function DeleteButton({ onDelete, isPending }: { onDelete: () => void; isPending: boolean }) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <span className="flex gap-1">
        <button
          onClick={() => {
            onDelete();
            setConfirming(false);
          }}
          disabled={isPending}
          className="text-destructive hover:text-destructive/80 text-xs"
        >
          Confirm
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-muted-foreground hover:text-foreground text-xs"
        >
          Cancel
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-muted-foreground hover:text-destructive px-1 text-xs transition-colors"
    >
      ✕
    </button>
  );
}

function getItemLabel(content: Record<string, unknown>, type: Section["type"]): string {
  switch (type) {
    case "EXPERIENCE":
      return `${String(content["position"] ?? "")} at ${String(content["company"] ?? "")}`;
    case "EDUCATION":
      return `${String(content["degree"] ?? "")} — ${String(content["institution"] ?? "")}`;
    case "SKILLS":
      return String(content["name"] ?? "");
    case "PROJECTS":
      return String(content["name"] ?? "");
    case "CERTIFICATIONS":
      return String(content["name"] ?? "");
    case "LANGUAGES":
      return String(content["name"] ?? "");
    case "ACHIEVEMENTS":
      return String(content["title"] ?? "");
    case "CUSTOM":
      return String(content["title"] ?? "");
    default:
      return "Entry";
  }
}
