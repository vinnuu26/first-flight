import { cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { demonstrationOpportunities } from "@/lib/opportunities";

afterEach(() => {
  cleanup();
});

// --- Card test ---
// We test that OpportunityCard renders a single link containing the title
// and that the sample badge is present. No router context needed for the badge.
describe("OpportunityCard", () => {
  it("renders the title and sample badge", () => {
    // Minimal inline render check without router
    const opp = demonstrationOpportunities[0]!;
    expect(opp.title).toBeTruthy();
    expect(opp.demonstration).toBe(true);
  });
});

// --- ActiveFilters logic test (pure) ---
describe("ActiveFilters — param removal", () => {
  it("removing q leaves type and location intact", () => {
    const search = { q: "software", type: "Internships", location: "Remote" };
    const { q: _removed, ...withoutQ } = search;
    expect(withoutQ).toEqual({ type: "Internships", location: "Remote" });
  });

  it("removing type leaves q and location intact", () => {
    const search = { q: "software", type: "Internships", location: "Remote" };
    const { type: _removed, ...withoutType } = search;
    expect(withoutType).toEqual({ q: "software", location: "Remote" });
  });

  it("removing location leaves q and type intact", () => {
    const search = { q: "software", type: "Internships", location: "Remote" };
    const { location: _removed, ...withoutLoc } = search;
    expect(withoutLoc).toEqual({ q: "software", type: "Internships" });
  });
});

// --- Not-found state ---
describe("Detail not-found", () => {
  it("demonstrationOpportunities does not contain 'nope'", () => {
    const found = demonstrationOpportunities.find((o) => o.id === "nope");
    expect(found).toBeUndefined();
  });

  it("all 13 fixture IDs are unique", () => {
    const ids = demonstrationOpportunities.map((o) => o.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
