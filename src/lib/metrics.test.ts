import { describe, expect, it } from "vitest";
import { stageConversion, sumKnownMetric } from "@/lib/metrics";

describe("unknown-safe metric helpers", () => {
  it("keeps empty and partially unknown totals null", () => {
    expect(sumKnownMetric([])).toBeNull();
    expect(sumKnownMetric([4, null])).toBeNull();
  });

  it("sums known values and keeps a real zero distinct from unknown", () => {
    expect(sumKnownMetric([0, 0])).toBe(0);
    expect(sumKnownMetric([2, 3])).toBe(5);
  });

  it("computes conversion only for comparable non-increasing stage counts", () => {
    const appeared = {
      driveId: "drive-1",
      roleId: "role-1",
      metric: "appeared" as const,
      count: 20,
      definition: "Candidates who appeared",
      comparisonKey: "same-cohort",
    };
    const offered = {
      driveId: "drive-1",
      roleId: "role-1",
      metric: "offered" as const,
      count: 5,
      definition: "Candidates offered a role",
      comparisonKey: "same-cohort",
    };
    expect(stageConversion(appeared, offered)).toBe(0.25);
    expect(stageConversion(appeared, { ...offered, count: null })).toBeNull();
    expect(stageConversion(appeared, { ...offered, count: 25 })).toBeNull();
    expect(stageConversion(appeared, { ...offered, driveId: "drive-2" })).toBeNull();
    expect(stageConversion(appeared, { ...offered, comparisonKey: "unknown-cohort" })).toBeNull();
    expect(stageConversion(appeared, { ...offered, comparisonKey: null })).toBeNull();
  });

  it("rejects negative and fractional counts", () => {
    expect(sumKnownMetric([-1])).toBeNull();
    expect(sumKnownMetric([1.5])).toBeNull();
  });
});
