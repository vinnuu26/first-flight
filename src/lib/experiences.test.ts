import { describe, expect, it } from "vitest";
import {
  filterApprovedExperiences,
  validateExperienceSearch,
  type PublicExperienceRecord,
} from "@/lib/experiences";

const records: PublicExperienceRecord[] = [
  {
    id: "approved-test",
    company: "Example Company",
    role: "Engineer",
    year: "2026-2027",
    category: "coding",
    difficulty: "medium",
    topic: "Arrays",
    moderation: "approved",
  },
  {
    id: "pending-test",
    company: "Example Company",
    role: "Engineer",
    year: "2026-2027",
    category: "coding",
    difficulty: "medium",
    topic: "Arrays",
    moderation: "pending_review",
  },
];

describe("moderated interview experience visibility", () => {
  it("validates shareable search fields", () => {
    expect(
      validateExperienceSearch({
        company: " Example ",
        year: "2026-2027",
        category: "coding",
        difficulty: "medium",
        topic: "Arrays",
      }),
    ).toEqual({
      company: "Example",
      year: "2026-2027",
      category: "coding",
      difficulty: "medium",
      topic: "Arrays",
    });
    expect(
      validateExperienceSearch({ year: "2026-2028", category: "invented", difficulty: "extreme" }),
    ).toEqual({});
  });

  it("never returns pending content and filters approved content by topic and round", () => {
    expect(
      filterApprovedExperiences(records, {
        company: "example",
        category: "coding",
        topic: "array",
      }).map((record) => record.id),
    ).toEqual(["approved-test"]);
    expect(filterApprovedExperiences(records, { difficulty: "hard" })).toEqual([]);
  });
});
