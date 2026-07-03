"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { createResumeAction } from "@/features/resume/actions/resume.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { ActionResult } from "@/types";

const initialState: ActionResult<{ id: string }> = {
  status: "error",
  message: "",
};

export function CreateResumeButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(createResumeAction, initialState);

  useEffect(() => {
    if (state.status === "success") {
      const id = state.data.id;
      setTimeout(() => {
        setOpen(false);
        router.push(`/editor/${id}`);
      }, 0);
    }
  }, [state, router]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button>New Resume</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Resume</DialogTitle>
        </DialogHeader>
        <form action={formAction} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="title">Resume Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="e.g. Software Engineer Resume"
              autoFocus
              required
            />
            {state.status === "error" && state.fieldErrors?.["title"] && (
              <p className="text-destructive text-sm">{state.fieldErrors["title"]?.[0]}</p>
            )}
          </div>
          {state.status === "error" && !state.fieldErrors && state.message && (
            <p className="text-destructive text-sm">{state.message}</p>
          )}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="border-border bg-background hover:bg-muted inline-flex h-8 items-center justify-center rounded-lg border px-2.5 text-sm font-medium transition-colors"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating…" : "Create"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
