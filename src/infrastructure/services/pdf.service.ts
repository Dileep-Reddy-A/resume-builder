/**
 * PDF Generation Service.
 *
 * Uses Puppeteer to render the resume HTML template and export as PDF.
 * Puppeteer was chosen over Flying Saucer (Java) or jsPDF (client-side)
 * because it supports full CSS (Tailwind-like styles, flexbox, grid)
 * and produces pixel-accurate output matching the live preview.
 *
 * Performance note: Puppeteer launch is expensive (~300ms).
 * In production, consider a dedicated PDF microservice or browser pool.
 */

import puppeteer from "puppeteer";
import type { Resume } from "@/types/resume";
import { renderResumeHtml } from "@/features/templates/registry/template-renderer";

export async function generateResumePdf(resume: Resume): Promise<Buffer> {
  const html = renderResumeHtml(resume);

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();

    await page.setContent(html, { waitUntil: "domcontentloaded" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });

    return Buffer.from(pdfBuffer);
  } finally {
    await browser.close();
  }
}
