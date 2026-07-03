/**
 * PDF Export Route Handler.
 *
 * Route Handler instead of Server Action because:
 * 1. Streams binary PDF bytes (Content-Type: application/pdf)
 * 2. Sets Content-Disposition: attachment for browser download
 *
 * Security: verifies payment and ownership before generating the PDF.
 */

import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { resumeRepository } from "@/infrastructure/repositories/resume.repository";
import { verifyExportPaid } from "@/application/payments/payment.service";
import { generateResumePdf } from "@/infrastructure/services/pdf.service";
import { toPrismaResume } from "@/types/resume";
import {
  ResumeNotFoundError,
  ResumeOwnershipError,
  PdfExportNotPaidError,
} from "@/domain/resume/errors/resume-errors";
import { logger } from "@/lib/logger";

interface RouteParams {
  params: Promise<{ resumeId: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams): Promise<NextResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { resumeId } = await params;
  const sessionId = request.nextUrl.searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
  }

  try {
    await verifyExportPaid(resumeId, sessionId, session.user.id);

    const rawResume = await resumeRepository.findById(resumeId);
    if (!rawResume) throw new ResumeNotFoundError(resumeId);

    const resume = toPrismaResume(rawResume);
    const pdfBytes = await generateResumePdf(resume);
    const filename = `${rawResume.title.replace(/[^a-z0-9]/gi, "_")}.pdf`;

    logger.info("PDF exported", { resumeId, userId: session.user.id });

    return new NextResponse(pdfBytes.buffer as ArrayBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": pdfBytes.byteLength.toString(),
      },
    });
  } catch (error) {
    if (error instanceof ResumeOwnershipError) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 });
    }
    if (error instanceof PdfExportNotPaidError) {
      return NextResponse.json({ error: "Payment required" }, { status: 402 });
    }
    if (error instanceof ResumeNotFoundError) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    logger.error("PDF export failed", { error, resumeId });
    return NextResponse.json({ error: "PDF generation failed" }, { status: 500 });
  }
}
