import { describe, expect, it } from "vitest";
import type { EligibilityRule, StudentEligibilityProfile } from "@/lib/domain";
import { evaluateEligibility } from "@/lib/eligibility";

const profile: StudentEligibilityProfile = {
  branch: "Computer Science",
  graduationYear: 2027,
  cgpa: 7.5,
  activeBacklogs: 0,
};

const criteria: Pick<
  EligibilityRule,
  "branches" | "graduationYears" | "minimumCgpa" | "maximumActiveBacklogs"
> = {
  branches: ["computer science"],
  graduationYears: [2027],
  minimumCgpa: 7.5,
  maximumActiveBacklogs: 0,
};

describe("eligibility evaluation", () => {
  it("explains a complete match and matches branch names without case sensitivity", () => {
    const evaluated = evaluateEligibility(profile, criteria);
    expect(evaluated.result).toBe("meets_criteria");
    expect(evaluated.criteria.every((criterion) => criterion.status === "met")).toBe(true);
  });

  it("uses inclusive CGPA, graduation-year, and backlog boundaries", () => {
    expect(evaluateEligibility(profile, criteria).result).toBe("meets_criteria");
  });

  it("reports a failed criterion even when another field is unknown", () => {
    const evaluated = evaluateEligibility({ ...profile, branch: "Physics", cgpa: null }, criteria);
    expect(evaluated.result).toBe("does_not_meet_criteria");
    expect(
      evaluated.criteria.find((criterion) => criterion.criterion === "Minimum CGPA")?.status,
    ).toBe("unknown");
  });

  it("returns cannot determine when profile or listing data is missing", () => {
    const evaluated = evaluateEligibility({ ...profile, cgpa: null }, criteria);
    expect(evaluated.result).toBe("cannot_determine");
    expect(
      evaluated.criteria.find((criterion) => criterion.criterion === "Minimum CGPA")?.status,
    ).toBe("unknown");
  });

  it("treats absent or empty listing criteria as unknown", () => {
    const evaluated = evaluateEligibility(profile, {
      branches: [],
      graduationYears: null,
      minimumCgpa: null,
      maximumActiveBacklogs: null,
    });
    expect(evaluated.result).toBe("cannot_determine");
    expect(evaluated.criteria.every((criterion) => criterion.status === "unknown")).toBe(true);
  });

  it("checks graduation year, CGPA, and backlog limits without rounding values", () => {
    const evaluated = evaluateEligibility(
      { ...profile, graduationYear: 2026, cgpa: 7.499, activeBacklogs: 1 },
      criteria,
    );
    expect(evaluated.result).toBe("does_not_meet_criteria");
    expect(evaluated.criteria.filter((criterion) => criterion.status === "not_met")).toHaveLength(
      3,
    );
  });
});
