"use client";

import { useState, useTransition, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  createCheckoutSessionAction,
  getExportStatusAction,
} from "@/features/payments/actions/payment.actions";
import { Button } from "@/components/ui/button";

interface ExportPdfButtonProps {
  resumeId: string;
}

type ExportState = "idle" | "creating" | "polling" | "ready";

function detectCountryCode(): string {
  try {
    const region = new Intl.Locale(navigator.language).region;
    return region ?? "US";
  } catch {
    return "US";
  }
}

export function ExportPdfButton({ resumeId }: ExportPdfButtonProps) {
  const searchParams = useSearchParams();
  const [exportState, setExportState] = useState<ExportState>("idle");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // On mount: check if returning from Stripe Checkout
  useEffect(() => {
    const exportParam = searchParams.get("export");
    const sessionParam = searchParams.get("session");

    if (exportParam === "success" && sessionParam) {
      // Use callback form to avoid setState-in-effect rule
      setTimeout(() => {
        setSessionId(sessionParam);
        setExportState("polling");
      }, 0);
    }
  }, [searchParams]);

  // Poll for PAID status
  useEffect(() => {
    if (exportState !== "polling" || !sessionId) return;

    const interval = setInterval(async () => {
      const result = await getExportStatusAction(sessionId);
      if (result.status === "success" && result.data?.status === "PAID") {
        clearInterval(interval);
        setExportState("ready");
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [exportState, sessionId]);

  function handleCheckout() {
    startTransition(async () => {
      setExportState("creating");
      const countryCode = detectCountryCode();
      const result = await createCheckoutSessionAction(resumeId, countryCode);

      if (result.status === "success") {
        window.location.href = result.data.sessionUrl;
      } else {
        toast.error(result.message);
        setExportState("idle");
      }
    });
  }

  function handleDownload() {
    if (!sessionId) return;
    const url = `/api/resume/${resumeId}/export?sessionId=${sessionId}`;
    window.open(url, "_blank");
  }

  if (exportState === "ready") {
    return (
      <Button size="sm" variant="default" onClick={handleDownload}>
        ↓ Download PDF
      </Button>
    );
  }

  if (exportState === "polling") {
    return (
      <Button size="sm" disabled>
        <span className="mr-2 h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
        Confirming payment…
      </Button>
    );
  }

  if (exportState === "creating" || isPending) {
    return (
      <Button size="sm" disabled>
        <span className="mr-2 h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
        Preparing…
      </Button>
    );
  }

  return (
    <Button size="sm" variant="outline" onClick={handleCheckout}>
      Export PDF — $1
    </Button>
  );
}
