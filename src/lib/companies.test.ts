import { describe, expect, it } from "vitest";
import { filterCompanies, validateCompanySearch } from "@/lib/companies";
import type { CompanyDirectoryRecord } from "@/lib/companies";
import type { RecordStatus } from "@/lib/domain";

function directoryRecord(
  status: RecordStatus,
  years: readonly string[] = ["2026-2027"],
): CompanyDirectoryRecord {
  return {
    company: {
      id: "test-company",
      institutionId: "test-institution",
      canonicalName: "Example Company",
      aliases: ["Example"],
      sector: "Technology",
      website: null,
      overview: null,
      verification: {
        status,
        source: { type: "other", reference: "test-only", note: "Test record, never displayed." },
        verifiedBy: status === "verified" ? "test-reviewer" : null,
        verifiedAt: status === "verified" ? "2026-01-01T00:00:00Z" : null,
        createdAt: "2026-01-01T00:00:00Z",
        updatedAt: "2026-01-01T00:00:00Z",
        academicYear: null,
      },
    },
    visitAcademicYears: years,
  };
}

describe("company directory search contract", () => {
  it("accepts bounded query text and a valid academic year only", () => {
    expect(
      validateCompanySearch({ q: "  Example  ", sector: "Technology", year: "2026-2027" }),
    ).toEqual({
      q: "Example",
      sector: "Technology",
      year: "2026-2027",
    });
    expect(validateCompanySearch({ q: 4, sector: "x".repeat(100), year: "2026-2028" })).toEqual({
      sector: "x".repeat(80),
    });
  });

  it("only returns verified companies matching name, sector, and verified visit year", () => {
    expect(
      filterCompanies([directoryRecord("unverified")], {
        q: "Example",
        sector: "Technology",
        year: "2026-2027",
      }),
    ).toEqual([]);
    expect(
      filterCompanies([directoryRecord("verified")], {
        q: "Example",
        sector: "Technology",
        year: "2026-2027",
      }),
    ).toHaveLength(1);
    expect(
      filterCompanies([directoryRecord("verified", ["2025-2026"])], { year: "2026-2027" }),
    ).toEqual([]);
  });
});
