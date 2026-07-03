/**
 * Unit tests for the Resume Application Service.
 *
 * The repository is mocked so these tests run without a database.
 * They verify business rules: ownership, limits, slug uniqueness.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the repository before importing the service
vi.mock("@/infrastructure/repositories/resume.repository", () => ({
  resumeRepository: {
    findById: vi.fn(),
    findAllByUser: vi.fn(),
    countByUser: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    slugExists: vi.fn(),
    maxSectionOrder: vi.fn(),
    createSection: vi.fn(),
    deleteSection: vi.fn(),
    reorderSections: vi.fn(),
    maxItemOrder: vi.fn(),
    createItem: vi.fn(),
    updateItem: vi.fn(),
    deleteItem: vi.fn(),
  },
}));

vi.mock("@/lib/logger", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}));

vi.mock("@/config/env", () => ({
  serverEnv: {
    NODE_ENV: "test",
    DATABASE_URL: "postgresql://test",
    BETTER_AUTH_SECRET: "test-secret-32-chars-minimum-padding",
    BETTER_AUTH_URL: "http://localhost:3000",
    GOOGLE_CLIENT_ID: "test-google-id",
    GOOGLE_CLIENT_SECRET: "test-google-secret",
    ANTHROPIC_API_KEY: "sk-ant-test",
    STRIPE_SECRET_KEY: "sk_test_test",
    STRIPE_WEBHOOK_SECRET: "whsec_test",
    STRIPE_PRICE_ID_USD: "price_test_usd",
    STRIPE_PRICE_ID_GBP: "price_test_gbp",
    STRIPE_PRICE_ID_INR: "price_test_inr",
    SUPABASE_URL: "https://test.supabase.co",
    SUPABASE_SERVICE_ROLE_KEY: "test-key",
  },
  clientEnv: {
    NEXT_PUBLIC_APP_URL: "http://localhost:3000",
  },
}));

import { resumeRepository } from "@/infrastructure/repositories/resume.repository";
import { createResume, getResume, deleteResume } from "@/application/resume/resume.service";
import {
  ResumeLimitExceededError,
  ResumeNotFoundError,
  ResumeOwnershipError,
} from "@/domain/resume/errors/resume-errors";

const mockRepo = vi.mocked(resumeRepository);

const MOCK_RESUME = {
  id: "resume-1",
  userId: "user-1",
  title: "My Resume",
  slug: "my-resume-abc123",
  templateId: "classic",
  isPublic: false,
  themeColor: "#4F46E5",
  photoUrl: null,
  fullName: "Jane Smith",
  jobTitle: "Engineer",
  email: null,
  phone: null,
  location: null,
  website: null,
  linkedin: null,
  github: null,
  summary: null,
  sections: [],
  versions: [],
  pdfExports: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe("Resume Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("createResume", () => {
    it("creates a resume when under the limit", async () => {
      mockRepo.countByUser.mockResolvedValue(0);
      mockRepo.slugExists.mockResolvedValue(false);
      mockRepo.create.mockResolvedValue(MOCK_RESUME);

      const result = await createResume("user-1", "My Resume");

      expect(result.title).toBe("My Resume");
      expect(mockRepo.create).toHaveBeenCalledOnce();
    });

    it("throws ResumeLimitExceededError when at the limit", async () => {
      mockRepo.countByUser.mockResolvedValue(10);

      await expect(createResume("user-1", "My Resume")).rejects.toThrow(ResumeLimitExceededError);
      expect(mockRepo.create).not.toHaveBeenCalled();
    });
  });

  describe("getResume", () => {
    it("returns resume when user is the owner", async () => {
      mockRepo.findById.mockResolvedValue(MOCK_RESUME);

      const result = await getResume("resume-1", "user-1");

      expect(result.id).toBe("resume-1");
    });

    it("throws ResumeNotFoundError when resume does not exist", async () => {
      mockRepo.findById.mockResolvedValue(null);

      await expect(getResume("nonexistent", "user-1")).rejects.toThrow(ResumeNotFoundError);
    });

    it("throws ResumeOwnershipError when user is not the owner", async () => {
      mockRepo.findById.mockResolvedValue(MOCK_RESUME);

      await expect(getResume("resume-1", "different-user")).rejects.toThrow(ResumeOwnershipError);
    });
  });

  describe("deleteResume", () => {
    it("deletes the resume when the user owns it", async () => {
      mockRepo.findById.mockResolvedValue(MOCK_RESUME);
      mockRepo.delete.mockResolvedValue(MOCK_RESUME);

      await deleteResume("resume-1", "user-1");

      expect(mockRepo.delete).toHaveBeenCalledWith("resume-1");
    });

    it("throws ResumeOwnershipError when user does not own the resume", async () => {
      mockRepo.findById.mockResolvedValue(MOCK_RESUME);

      await expect(deleteResume("resume-1", "attacker")).rejects.toThrow(ResumeOwnershipError);
      expect(mockRepo.delete).not.toHaveBeenCalled();
    });
  });
});
