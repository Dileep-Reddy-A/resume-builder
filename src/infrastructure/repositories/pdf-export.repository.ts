/**
 * PDF Export Repository.
 * Handles persistence for Stripe checkout sessions and export status.
 */

import { prisma } from "@/lib/prisma";
import type { ExportStatus } from "@prisma/client";

export const pdfExportRepository = {
  async create(data: { resumeId: string; userId: string; stripeSessionId: string }) {
    return prisma.pdfExport.create({ data });
  },

  async findBySessionId(stripeSessionId: string) {
    return prisma.pdfExport.findUnique({ where: { stripeSessionId } });
  },

  async findByResumeAndUser(resumeId: string, userId: string) {
    return prisma.pdfExport.findMany({
      where: { resumeId, userId },
      orderBy: { createdAt: "desc" },
    });
  },

  // Idempotent update: only transitions PENDING → PAID.
  // Duplicate Stripe webhook deliveries are safe no-ops.
  async markPaid(stripeSessionId: string): Promise<boolean> {
    const result = await prisma.pdfExport.updateMany({
      where: { stripeSessionId, status: "PENDING" },
      data: { status: "PAID" },
    });
    return result.count > 0;
  },

  async updateStatus(stripeSessionId: string, status: ExportStatus) {
    return prisma.pdfExport.update({
      where: { stripeSessionId },
      data: { status },
    });
  },
};

export type PdfExportRepository = typeof pdfExportRepository;
