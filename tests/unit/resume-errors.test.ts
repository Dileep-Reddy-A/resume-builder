/**
 * Unit tests for domain error classes.
 */

import { describe, it, expect } from "vitest";
import {
  ResumeNotFoundError,
  ResumeOwnershipError,
  ResumeLimitExceededError,
} from "@/domain/resume/errors/resume-errors";

describe("Resume Domain Errors", () => {
  it("ResumeNotFoundError has the correct name and message", () => {
    const error = new ResumeNotFoundError("abc-123");
    expect(error.name).toBe("ResumeNotFoundError");
    expect(error.message).toContain("abc-123");
    expect(error).toBeInstanceOf(Error);
  });

  it("ResumeOwnershipError has the correct name", () => {
    const error = new ResumeOwnershipError("abc-123");
    expect(error.name).toBe("ResumeOwnershipError");
    expect(error.kind).toBe("ResumeOwnershipError");
  });

  it("ResumeLimitExceededError exposes the limit", () => {
    const error = new ResumeLimitExceededError(10);
    expect(error.limit).toBe(10);
    expect(error.message).toContain("10");
  });
});
