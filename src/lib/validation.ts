import { z } from "zod";

export const academicYearSchema = z
  .string()
  .regex(/^\d{4}-\d{4}$/)
  .refine((value) => {
    const [start, end] = value.split("-").map(Number);
    if (start === undefined || end === undefined) return false;
    return end === start + 1;
  }, "Use consecutive academic years.");

export const eligibilityRuleInputSchema = z.object({
  branches: z.array(z.string().trim().min(1).max(120)).min(1).nullable(),
  graduationYears: z.array(z.number().int().min(2000).max(2200)).min(1).nullable(),
  // The institution sets the grading scale; validate nonnegative value and precision without assuming a scale.
  minimumCgpa: z
    .number()
    .min(0)
    .refine((value) => Number.isInteger(value * 10_000), "Use at most four decimal places.")
    .nullable(),
  maximumActiveBacklogs: z.number().int().min(0).nullable(),
});

export const opportunityUrlSchema = z
  .string()
  .url()
  .refine((value) => {
    try {
      const protocol = new URL(value).protocol;
      return protocol === "https:" || protocol === "http:";
    } catch {
      return false;
    }
  }, "Use an http or https URL.");

export const companyInputSchema = z.object({
  canonicalName: z.string().trim().min(2).max(160),
  aliases: z.array(z.string().trim().min(1).max(160)).max(30),
  website: opportunityUrlSchema.optional().nullable(),
  sector: z.string().trim().max(120).nullable(),
});

export const recruitmentDriveInputSchema = z
  .object({
    academicYear: academicYearSchema,
    type: z.enum(["campus", "pooled", "internship", "full_time", "other"]),
    startsOn: z.iso.date().nullable(),
    endsOn: z.iso.date().nullable(),
  })
  .refine(
    (drive) => !drive.startsOn || !drive.endsOn || drive.startsOn <= drive.endsOn,
    "The drive end date must be on or after its start date.",
  );

export const selectionStageInputSchema = z.object({
  order: z.number().int().min(1),
  name: z.string().trim().min(2).max(120),
  mode: z.enum(["online", "in_person", "hybrid", "unknown"]),
  durationMinutes: z.number().int().positive().nullable(),
  topics: z.array(z.string().trim().min(1).max(120)).nullable(),
});

export const stageOutcomeInputSchema = z.object({
  metric: z.enum(["applied", "appeared", "shortlisted", "offered", "joined"]),
  count: z.number().int().min(0).nullable(),
  definition: z.string().trim().min(5).max(300),
  comparisonKey: z.string().trim().min(1).nullable(),
  privacyThreshold: z.number().int().min(0).nullable(),
});

export const interviewExperienceInputSchema = z.object({
  topic: z.string().trim().min(3).max(160),
  advice: z.string().trim().max(2000).nullable(),
  attribution: z.enum(["named", "anonymous"]),
  confidentialityConfirmed: z.literal(true),
});
