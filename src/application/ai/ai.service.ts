/**
 * AI Application Service.
 *
 * Wraps the Anthropic Claude API for resume-specific AI features.
 * All prompts live here — the presentation layer never constructs prompts.
 *
 * Extension points:
 * - Add usage tracking / rate limiting per user
 * - Add prompt versioning for A/B testing
 * - Cache common suggestions to reduce API cost
 */

import Anthropic from "@anthropic-ai/sdk";
import { serverEnv } from "@/config/env";
import { logger } from "@/lib/logger";

const claude = new Anthropic({ apiKey: serverEnv.ANTHROPIC_API_KEY });

const MODEL = "claude-opus-4-8";
const MAX_TOKENS = 1024;
const TIMEOUT_MS = 60_000;

async function callClaude(prompt: string): Promise<string> {
  const response = await claude.messages.create(
    {
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [{ role: "user", content: prompt }],
    },
    { timeout: TIMEOUT_MS },
  );

  const content = response.content[0];
  if (content?.type !== "text") {
    throw new Error("Unexpected response type from Claude API");
  }

  return content.text;
}

export interface GenerateSuggestionInput {
  jobTitle: string;
  skills?: string;
  yearsOfExperience?: string;
  industries?: string[];
}

export interface GenerateSuggestionOutput {
  summary: string;
  bulletPoints: string[];
}

export async function generateResumeSuggestions(
  input: GenerateSuggestionInput,
): Promise<GenerateSuggestionOutput> {
  const { jobTitle, skills, yearsOfExperience, industries } = input;

  const prompt = `You are a professional resume writer. Generate a compelling resume summary and 5 achievement-focused bullet points for a ${jobTitle}.

Details:
- Skills: ${skills ?? "not specified"}
- Years of experience: ${yearsOfExperience ?? "not specified"}
- Industries: ${industries?.join(", ") ?? "not specified"}

Respond ONLY with valid JSON in this exact format:
{
  "summary": "Professional summary here (2-3 sentences)",
  "bulletPoints": [
    "Bullet point 1",
    "Bullet point 2",
    "Bullet point 3",
    "Bullet point 4",
    "Bullet point 5"
  ]
}`;

  logger.info("Generating resume suggestions", { jobTitle });

  const raw = await callClaude(prompt);
  const parsed = JSON.parse(raw) as GenerateSuggestionOutput;

  return {
    summary: parsed.summary,
    bulletPoints: parsed.bulletPoints,
  };
}

export interface TailorResumeInput {
  resumeSummary: string;
  jobDescription: string;
}

export interface TailorResumeOutput {
  tailoredSummary: string;
  keywords: string[];
  suggestions: string[];
}

export async function tailorResumeToJob(input: TailorResumeInput): Promise<TailorResumeOutput> {
  const { resumeSummary, jobDescription } = input;

  const prompt = `You are an expert resume coach. Tailor the following resume summary to the job description and extract key ATS keywords.

Resume Summary:
${resumeSummary}

Job Description:
${jobDescription}

Respond ONLY with valid JSON in this exact format:
{
  "tailoredSummary": "Rewritten summary targeting this specific role",
  "keywords": ["keyword1", "keyword2", "keyword3"],
  "suggestions": ["Suggestion for improving resume", "Another suggestion"]
}`;

  logger.info("Tailoring resume to job description");

  const raw = await callClaude(prompt);
  return JSON.parse(raw) as TailorResumeOutput;
}
