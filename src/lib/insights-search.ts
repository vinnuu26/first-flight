import type { DriveType } from "@/lib/domain";
import { academicYearSchema } from "@/lib/validation";

export const driveTypes = [
  "campus",
  "pooled",
  "internship",
  "full_time",
  "other",
] as const satisfies readonly DriveType[];

export interface InsightsSearch {
  year?: string;
  company?: string;
  role?: string;
  branch?: string;
  driveType?: DriveType;
}

export function validateInsightsSearch(input: Record<string, unknown>): InsightsSearch {
  const search: InsightsSearch = {};
  const year = input["year"];
  const company = input["company"];
  const role = input["role"];
  const branch = input["branch"];
  const driveType = input["driveType"];

  if (typeof year === "string" && academicYearSchema.safeParse(year).success) search.year = year;
  if (typeof company === "string") search.company = company.trim().slice(0, 120);
  if (typeof role === "string") search.role = role.trim().slice(0, 120);
  if (typeof branch === "string") search.branch = branch.trim().slice(0, 120);
  const validDriveType = driveTypes.find((type) => type === driveType);
  if (validDriveType) search.driveType = validDriveType;
  return search;
}
