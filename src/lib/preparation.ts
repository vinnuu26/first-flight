import { academicYearSchema } from "@/lib/validation";

export interface PreparationSearch {
  company?: string;
  role?: string;
  year?: string;
}

export function validatePreparationSearch(input: Record<string, unknown>): PreparationSearch {
  const search: PreparationSearch = {};
  const company = input["company"];
  const role = input["role"];
  const year = input["year"];
  if (typeof company === "string" && company.trim()) search.company = company.trim().slice(0, 120);
  if (typeof role === "string" && role.trim()) search.role = role.trim().slice(0, 120);
  if (typeof year === "string" && academicYearSchema.safeParse(year).success) search.year = year;
  return search;
}
