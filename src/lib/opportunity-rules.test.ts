import { describe, expect, it } from "vitest";
import { canTransitionOpportunity, isApplicationAvailable } from "@/lib/opportunity-rules";

const approvedListing = {
  status: "published" as const,
  verificationStatus: "verified" as const,
  officialUrl: "https://example.org/apply",
  deadline: "2027-01-01T00:00:00.000Z",
};

describe("verified opportunity publication rules", () => {
  it("only allows reviewed lifecycle transitions", () => {
    expect(canTransitionOpportunity("draft", "pending_review")).toBe(true);
    expect(canTransitionOpportunity("pending_review", "published")).toBe(true);
    expect(canTransitionOpportunity("published", "draft")).toBe(false);
    expect(canTransitionOpportunity("sample", "published")).toBe(false);
  });

  it("allows an application only for verified, published records with a safe URL and future deadline", () => {
    expect(isApplicationAvailable(approvedListing, Date.parse("2026-12-01T00:00:00.000Z"))).toBe(
      true,
    );
    expect(
      isApplicationAvailable(
        { ...approvedListing, status: "sample" },
        Date.parse("2026-12-01T00:00:00.000Z"),
      ),
    ).toBe(false);
    expect(
      isApplicationAvailable(
        { ...approvedListing, verificationStatus: "pending_review" },
        Date.parse("2026-12-01T00:00:00.000Z"),
      ),
    ).toBe(false);
    expect(
      isApplicationAvailable(
        { ...approvedListing, officialUrl: "javascript:alert(1)" },
        Date.parse("2026-12-01T00:00:00.000Z"),
      ),
    ).toBe(false);
    expect(
      isApplicationAvailable(
        { ...approvedListing, deadline: "2026-01-01T00:00:00.000Z" },
        Date.parse("2026-12-01T00:00:00.000Z"),
      ),
    ).toBe(false);
  });

  it("allows a verified published listing with no stated deadline only when its official URL is valid", () => {
    expect(
      isApplicationAvailable(
        { ...approvedListing, deadline: null },
        Date.parse("2026-12-01T00:00:00.000Z"),
      ),
    ).toBe(true);
  });
});
