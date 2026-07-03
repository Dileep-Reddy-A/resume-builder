"use client";

import { useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface BulletPointsFieldProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  maxItems?: number;
}

export function BulletPointsField({
  value,
  onChange,
  placeholder = "Add a bullet point…",
  maxItems = 10,
}: BulletPointsFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addFromInput();
    }
  }

  function addFromInput() {
    const text = inputRef.current?.value.trim();
    if (!text || value.length >= maxItems) return;
    onChange([...value, text]);
    if (inputRef.current) inputRef.current.value = "";
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  function update(index: number, text: string) {
    const next = [...value];
    next[index] = text;
    onChange(next);
  }

  return (
    <div className="space-y-1.5">
      {value.map((point, i) => (
        <div key={i} className="flex items-center gap-1">
          <span className="text-muted-foreground shrink-0 text-xs">•</span>
          <Input
            value={point}
            onChange={(e) => update(i, e.target.value)}
            className="h-6 flex-1 text-xs"
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !e.currentTarget.value) {
                e.preventDefault();
                remove(i);
              }
            }}
          />
          <button
            type="button"
            onClick={() => remove(i)}
            className="text-muted-foreground hover:text-destructive px-0.5 text-xs transition-colors"
            aria-label="Remove"
          >
            ✕
          </button>
        </div>
      ))}

      {value.length < maxItems && (
        <div className="flex gap-1">
          <Input
            ref={inputRef}
            placeholder={placeholder}
            className="h-6 flex-1 text-xs"
            onKeyDown={handleKeyDown}
          />
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-6 px-2 text-xs"
            onClick={addFromInput}
          >
            Add
          </Button>
        </div>
      )}
    </div>
  );
}
