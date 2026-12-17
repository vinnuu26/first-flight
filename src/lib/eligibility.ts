import type { EligibilityRule, StudentEligibilityProfile } from "@/lib/domain";

export type CriterionStatus = "met" | "not_met" | "unknown";
export interface EligibilityCriterionResult {
  criterion: string;
  status: CriterionStatus;
  explanation: string;
}
export type EligibilityResult = "meets_criteria" | "does_not_meet_criteria" | "cannot_determine";

export function evaluateEligibility(
  profile: StudentEligibilityProfile,
  rule: Pick<
    EligibilityRule,
    "branches" | "graduationYears" | "minimumCgpa" | "maximumActiveBacklogs"
  >,
): { result: EligibilityResult; criteria: EligibilityCriterionResult[] } {
  const criteria: EligibilityCriterionResult[] = [];

  if (rule.branches === null || rule.branches.length === 0) {
    criteria.push({
      criterion: "Branch",
      status: "unknown",
      explanation: "Branch requirements were not recorded.",
    });
  } else if (profile.branch === null) {
    criteria.push({
      criterion: "Branch",
      status: "unknown",
      explanation: "Your branch is not available to compare.",
    });
  } else {
    const allowed = rule.branches.map((branch) => branch.trim().toLocaleLowerCase());
    const matches = allowed.includes(profile.branch.trim().toLocaleLowerCase());
    criteria.push({
      criterion: "Branch",
      status: matches ? "met" : "not_met",
      explanation: matches
        ? "Your branch is listed as eligible."
        : "Your branch is not in the recorded eligible branches.",
    });
  }

  if (rule.graduationYears === null || rule.graduationYears.length === 0) {
    criteria.push({
      criterion: "Graduation year",
      status: "unknown",
      explanation: "Graduation year requirements were not recorded.",
    });
  } else if (profile.graduationYear === null) {
    criteria.push({
      criterion: "Graduation year",
      status: "unknown",
      explanation: "Your graduation year is not available to compare.",
    });
  } else {
    const matches = rule.graduationYears.includes(profile.graduationYear);
    criteria.push({
      criterion: "Graduation year",
      status: matches ? "met" : "not_met",
      explanation: matches
        ? "Your graduation year is included."
        : "Your graduation year is not included.",
    });
  }

  if (rule.minimumCgpa === null) {
    criteria.push({
      criterion: "Minimum CGPA",
      status: "unknown",
      explanation: "A minimum CGPA was not recorded.",
    });
  } else if (profile.cgpa === null) {
    criteria.push({
      criterion: "Minimum CGPA",
      status: "unknown",
      explanation: "Your CGPA is not available to compare.",
    });
  } else {
    const matches = profile.cgpa >= rule.minimumCgpa;
    criteria.push({
      criterion: "Minimum CGPA",
      status: matches ? "met" : "not_met",
      explanation: matches
        ? `Your CGPA meets the recorded minimum of ${rule.minimumCgpa}.`
        : `Your CGPA is below the recorded minimum of ${rule.minimumCgpa}.`,
    });
  }

  if (rule.maximumActiveBacklogs === null) {
    criteria.push({
      criterion: "Active backlogs",
      status: "unknown",
      explanation: "The active backlog rule was not recorded.",
    });
  } else if (profile.activeBacklogs === null) {
    criteria.push({
      criterion: "Active backlogs",
      status: "unknown",
      explanation: "Your active backlog count is not available to compare.",
    });
  } else {
    const matches = profile.activeBacklogs <= rule.maximumActiveBacklogs;
    criteria.push({
      criterion: "Active backlogs",
      status: matches ? "met" : "not_met",
      explanation: matches
        ? `Your count is within the recorded limit of ${rule.maximumActiveBacklogs}.`
        : `Your count exceeds the recorded limit of ${rule.maximumActiveBacklogs}.`,
    });
  }

  const result: EligibilityResult = criteria.some((criterion) => criterion.status === "not_met")
    ? "does_not_meet_criteria"
    : criteria.every((criterion) => criterion.status === "met")
      ? "meets_criteria"
      : "cannot_determine";

  return { result, criteria };
}
