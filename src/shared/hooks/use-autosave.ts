/**
 * Autosave hook.
 *
 * Fires the provided save function when `data` stops changing for `delayMs`.
 * Returns the current save state so the UI can show "Saving…" / "Saved" / error.
 *
 * Usage:
 *   const { saveState } = useAutosave(formValues, (values) => saveAction(id, values));
 */

import { useState, useEffect, useRef } from "react";
import { useDebounce } from "./use-debounce";

export type SaveState = "idle" | "saving" | "saved" | "error";

interface UseAutosaveOptions<T> {
  data: T;
  onSave: (data: T) => Promise<{ status: "success" | "error" }>;
  delayMs?: number;
  enabled?: boolean;
}

export function useAutosave<T>({
  data,
  onSave,
  delayMs = 1500,
  enabled = true,
}: UseAutosaveOptions<T>) {
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const debouncedData = useDebounce(data, delayMs);

  // Track whether this is the first render — don't save on mount
  const isFirstRender = useRef(true);
  const lastSavedRef = useRef<T>(data);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      lastSavedRef.current = debouncedData;
      return;
    }

    if (!enabled) return;

    // Only save if something actually changed
    if (JSON.stringify(debouncedData) === JSON.stringify(lastSavedRef.current)) {
      return;
    }

    setSaveState("saving");

    onSave(debouncedData).then((result) => {
      if (result.status === "success") {
        setSaveState("saved");
        lastSavedRef.current = debouncedData;
        // Reset to idle after 2s so the indicator fades
        setTimeout(() => setSaveState("idle"), 2000);
      } else {
        setSaveState("error");
      }
    });
  }, [debouncedData, enabled, onSave]);

  return { saveState };
}
