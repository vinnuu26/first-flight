import { describe, expect, it } from "vitest";
import {
  academicYearSchema,
  companyInputSchema,
  eligibilityRuleInputSchema,
  interviewExperienceInputSchema,
  opportunityUrlSchema,
  recruitmentDriveInputSchema,
  selectionStageInputSchema,
  stageOutcomeInputSchema,
} from "@/lib/validation";

describe("domain input validation", () => {
  it("accepts a four-digit academic-year range and rejects malformed ranges", () => {
    expect(academicYearSchema.safeParse("2026-2027").success).toBe(true);
    expect(academicYearSchema.safeParse("26/27").success).toBe(false);
    expect(academicYearSchema.safeParse("2026-2028").success).toBe(false);
  });

  it("validates structured eligibility and non-negative backlog rules", () => {
    expect(
      eligibilityRuleInputSchema.safeParse({
        branches: ["Computer Science"],
        graduationYears: [2027],
        minimumCgpa: 7.5,
        maximumActiveBacklogs: 0,
      }).success,
    ).toBe(true);
    expect(
      eligibilityRuleInputSchema.safeParse({
        branches: [],
        graduationYears: [2027],
        minimumCgpa: 7.5,
        maximumActiveBacklogs: -1,
      }).success,
    ).toBe(false);
  });

  it("checks company URLs, drive years, ordered stages, and nullable outcomes", () => {
    expect(
      companyInputSchema.safeParse({
        canonicalName: "Example Company",
        aliases: [],
        website: "https://example.org",
        sector: null,
      }).success,
    ).toBe(true);
    expect(
      recruitmentDriveInputSchema.safeParse({
        academicYear: "2026-2027",
        type: "campus",
        startsOn: null,
        endsOn: null,
      }).success,
    ).toBe(true);
    expect(
      recruitmentDriveInputSchema.safeParse({
        academicYear: "2026-2027",
        type: "campus",
        startsOn: "2026-10-01",
        endsOn: "2026-09-01",
      }).success,
    ).toBe(false);
    expect(
      selectionStageInputSchema.safeParse({
        order: 0,
        name: "Interview",
        mode: "online",
        durationMinutes: null,
        topics: null,
      }).success,
    ).toBe(false);
    expect(
      stageOutcomeInputSchema.safeParse({
        metric: "offered",
        count: null,
        definition: "Unknown from source",
        comparisonKey: null,
        privacyThreshold: null,
      }).success,
    ).toBe(true);
    expect(
      stageOutcomeInputSchema.safeParse({
        metric: "offered",
        count: -1,
        definition: "Recorded offers",
        comparisonKey: null,
        privacyThreshold: null,
      }).success,
    ).toBe(false);
  });

  it("accepts only http(s) opportunity URLs", () => {
    expect(opportunityUrlSchema.safeParse("https://example.org/apply").success).toBe(true);
    expect(opportunityUrlSchema.safeParse("javascript:alert(1)").success).toBe(false);
    expect(opportunityUrlSchema.safeParse("not a URL").success).toBe(false);
  });

  it("requires a true confidentiality declaration for experience submissions", () => {
    const safeSubmission = {
      topic: "Data structures",
      advice: null,
      attribution: "anonymous",
      confidentialityConfirmed: true,
    };
    expect(interviewExperienceInputSchema.safeParse(safeSubmission).success).toBe(true);
    expect(
      interviewExperienceInputSchema.safeParse({
        ...safeSubmission,
        confidentialityConfirmed: false,
      }).success,
    ).toBe(false);
  });
});
