import { describe, expect, it } from "vitest";
import { validatePreparationSearch } from "@/lib/preparation";

describe("preparation hub URL filters", () => {
  it("keeps bounded company and role values with valid year context", () => {
    expect(
      validatePreparationSearch({ company: "Example", role: "Engineer", year: "2026-2027" }),
    ).toEqual({ company: "Example", role: "Engineer", year: "2026-2027" });
    expect(validatePreparationSearch({ year: "unknown", company: "" })).toEqual({});
  });
});
