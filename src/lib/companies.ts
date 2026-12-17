import type { Company } from "@/lib/domain";
import { academicYearSchema } from "@/lib/validation";

export interface CompanySearch {
  q?: string;
  sector?: string;
  year?: string;
}

export interface CompanyDirectoryRecord {
  company: Company;
  /** Academic years of approved, verified campus drives for this institution. */
  visitAcademicYears: readonly string[];
}

export interface CompanyRepository {
  list(search: CompanySearch): readonly CompanyDirectoryRecord[];
}

export function validateCompanySearch(input: Record<string, unknown>): CompanySearch {
  const search: CompanySearch = {};
  if (typeof input["q"] === "string") search.q = input["q"].trim().slice(0, 120);
  if (typeof input["sector"] === "string") search.sector = input["sector"].trim().slice(0, 80);
  if (typeof input["year"] === "string" && academicYearSchema.safeParse(input["year"]).success) {
    search.year = input["year"];
  }
  return search;
}

export function filterCompanies(
  companies: readonly CompanyDirectoryRecord[],
  search: CompanySearch,
): CompanyDirectoryRecord[] {
  const query = search.q?.toLocaleLowerCase() ?? "";
  const sector = search.sector?.toLocaleLowerCase() ?? "";
  return companies.filter(
    (record) =>
      record.company.verification.status === "verified" &&
      (!query ||
        [record.company.canonicalName, ...record.company.aliases].some((name) =>
          name.toLocaleLowerCase().includes(query),
        )) &&
      (!sector || record.company.sector?.toLocaleLowerCase().includes(sector)) &&
      (!search.year || record.visitAcademicYears.includes(search.year)),
  );
}

/** Empty read-only adapter until an approved institutional data service exists. */
export const emptyCompanyRepository: CompanyRepository = {
  list: () => [],
};
