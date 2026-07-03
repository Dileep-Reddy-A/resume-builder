/**
 * Domain errors for the resume bounded context.
 *
 * Using specific error classes instead of generic Error objects lets callers
 * handle each case explicitly and avoids stringly-typed error messages.
 */

export class ResumeNotFoundError extends Error {
  readonly kind = "ResumeNotFoundError" as const;

  constructor(resumeId: string) {
    super(`Resume not found: ${resumeId}`);
    this.name = "ResumeNotFoundError";
  }
}

export class ResumeOwnershipError extends Error {
  readonly kind = "ResumeOwnershipError" as const;

  constructor(resumeId: string) {
    super(`Access denied to resume: ${resumeId}`);
    this.name = "ResumeOwnershipError";
  }
}

export class ResumeLimitExceededError extends Error {
  readonly kind = "ResumeLimitExceededError" as const;
  readonly limit: number;

  constructor(limit: number) {
    super(`Resume limit of ${limit} reached`);
    this.name = "ResumeLimitExceededError";
    this.limit = limit;
  }
}

export class SectionNotFoundError extends Error {
  readonly kind = "SectionNotFoundError" as const;

  constructor(sectionId: string) {
    super(`Section not found: ${sectionId}`);
    this.name = "SectionNotFoundError";
  }
}

export class SectionItemNotFoundError extends Error {
  readonly kind = "SectionItemNotFoundError" as const;

  constructor(itemId: string) {
    super(`Section item not found: ${itemId}`);
    this.name = "SectionItemNotFoundError";
  }
}

export class PdfExportNotPaidError extends Error {
  readonly kind = "PdfExportNotPaidError" as const;

  constructor(sessionId: string) {
    super(`PDF export not paid: ${sessionId}`);
    this.name = "PdfExportNotPaidError";
  }
}

export type ResumeDomainError =
  | ResumeNotFoundError
  | ResumeOwnershipError
  | ResumeLimitExceededError
  | SectionNotFoundError
  | SectionItemNotFoundError
  | PdfExportNotPaidError;
