import type { ExperienceCategory, ModerationStatus } from "@/lib/domain";
import { academicYearSchema } from "@/lib/validation";

export const experienceCategories = [
  "aptitude",
  "coding",
  "data_structures",
  "core_subject",
  "project",
  "system_design",
  "behavioral",
  "hr",
  "other",
] as const satisfies readonly ExperienceCategory[];
export const experienceDifficulties = ["easy", "medium", "hard", "unknown"] as const;

export interface ExperienceSearch {
  company?: string;
  role?: string;
  year?: string;
  category?: ExperienceCategory;
  difficulty?: (typeof experienceDifficulties)[number];
  topic?: string;
}

export interface PublicExperienceRecord {
  id: string;
  company: string;
  role: string | null;
  year: string;
  category: ExperienceCategory;
  difficulty: (typeof experienceDifficulties)[number];
  topic: string;
  moderation: ModerationStatus;
}

export interface ExperienceRepository {
  list(search: ExperienceSearch): readonly PublicExperienceRecord[];
}

export function validateExperienceSearch(input: Record<string, unknown>): ExperienceSearch {
  const search: ExperienceSearch = {};
  const company = input["company"];
  const role = input["role"];
  const year = input["year"];
  const category = input["category"];
  const difficulty = input["difficulty"];
  const topic = input["topic"];
  if (typeof company === "string" && company.trim()) search.company = company.trim().slice(0, 120);
  if (typeof role === "string" && role.trim()) search.role = role.trim().slice(0, 120);
  if (typeof year === "string" && academicYearSchema.safeParse(year).success) search.year = year;
  const validCategory = experienceCategories.find((value) => value === category);
  const validDifficulty = experienceDifficulties.find((value) => value === difficulty);
  if (validCategory) search.category = validCategory;
  if (validDifficulty) search.difficulty = validDifficulty;
  if (typeof topic === "string" && topic.trim()) search.topic = topic.trim().slice(0, 120);
  return search;
}

export function filterApprovedExperiences(
  records: readonly PublicExperienceRecord[],
  search: ExperienceSearch,
): PublicExperienceRecord[] {
  return records.filter(
    (record) =>
      record.moderation === "approved" &&
      (!search.company ||
        record.company.toLocaleLowerCase().includes(search.company.toLocaleLowerCase())) &&
      (!search.role ||
        record.role?.toLocaleLowerCase().includes(search.role.toLocaleLowerCase())) &&
      (!search.year || record.year === search.year) &&
      (!search.category || record.category === search.category) &&
      (!search.difficulty || record.difficulty === search.difficulty) &&
      (!search.topic ||
        record.topic.toLocaleLowerCase().includes(search.topic.toLocaleLowerCase())),
  );
}

/** No institution-approved service is configured, so the public repository has no records. */
export const emptyExperienceRepository: ExperienceRepository = {
  list: () => [],
};
