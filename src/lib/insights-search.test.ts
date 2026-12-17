import { describe, expect, it } from "vitest";
import { validateInsightsSearch } from "@/lib/insights-search";

describe("placement insight URL filters", () => {
  it("keeps only bounded values with valid academic year and drive type", () => {
    expect(
      validateInsightsSearch({
        year: "2026-2027",
        company: "Example",
        role: "Engineer",
        branch: "Computing",
        driveType: "campus",
      }),
    ).toEqual({
      year: "2026-2027",
      company: "Example",
      role: "Engineer",
      branch: "Computing",
      driveType: "campus",
    });
    expect(
      validateInsightsSearch({ year: "2026-2028", driveType: "invalid", role: "x".repeat(150) }),
    ).toEqual({ role: "x".repeat(120) });
  });
});
