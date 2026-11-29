import { describe, expect, it } from "vitest";
import { validateOpportunitySearch } from "./opportunities";

describe("Hero form search params", () => {
  it("builds a full search object from all three fields", () => {
    const result = validateOpportunitySearch({
      q: "software",
      type: "Internships",
      location: "Remote",
    });
    expect(result).toEqual({ q: "software", type: "Internships", location: "Remote" });
  });

  it("includes empty string q and location (validateOpportunitySearch does not filter empty strings)", () => {
    // validateOpportunitySearch only checks typeof === "string", so empty strings pass through.
    // The hero form itself trims and skips empty values before calling validate.
    const result = validateOpportunitySearch({ q: "design", type: "", location: "" });
    expect(result).toEqual({ q: "design", location: "" });
  });

  it("rejects an invalid type and keeps valid fields", () => {
    const result = validateOpportunitySearch({ q: "data", type: "not-a-type", location: "Mumbai" });
    expect(result).toEqual({ q: "data", location: "Mumbai" });
  });

  it("produces an object with empty strings when all fields are empty strings", () => {
    // validateOpportunitySearch passes empty strings for q and location through (they are strings).
    // type "" is not a valid opportunityType so it is omitted.
    const result = validateOpportunitySearch({ q: "", type: "", location: "" });
    expect(result).toEqual({ q: "", location: "" });
  });
});
