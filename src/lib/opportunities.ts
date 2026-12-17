import {
  demonstrationOpportunities,
  opportunityTypes,
  type DemonstrationOpportunity,
} from "@/lib/sample-data/opportunities";

export { demonstrationOpportunities, opportunityTypes };
export type Opportunity = DemonstrationOpportunity;
export type OpportunitySearch = { q?: string; type?: string; location?: string };

export interface OpportunityRepository {
  list(search?: OpportunitySearch): readonly Opportunity[];
  findById(id: string): Opportunity | undefined;
}

export function validateOpportunitySearch(input: Record<string, unknown>): OpportunitySearch {
  const output: OpportunitySearch = {};
  if (typeof input["q"] === "string") output.q = input["q"].slice(0, 200);
  if (
    typeof input["type"] === "string" &&
    opportunityTypes.some((type) => type === input["type"])
  ) {
    output.type = input["type"];
  }
  if (typeof input["location"] === "string") output.location = input["location"].slice(0, 100);
  return output;
}

export function filterOpportunities(
  items: readonly Opportunity[],
  search: OpportunitySearch,
): Opportunity[] {
  const query = search.q?.trim().toLowerCase() ?? "";
  const location = search.location?.trim().toLowerCase() ?? "";
  return items.filter(
    (item) =>
      (!search.type || item.type === search.type) &&
      (!location || item.location.toLowerCase().includes(location)) &&
      (!query ||
        [item.title, item.company, item.type, item.eligibility, ...item.skills]
          .join(" ")
          .toLowerCase()
          .includes(query)),
  );
}

/** Read-only demonstration repository. Replace only when an approved service exists. */
export const sampleOpportunityRepository: OpportunityRepository = {
  list: (search) =>
    search ? filterOpportunities(demonstrationOpportunities, search) : demonstrationOpportunities,
  findById: (id) => demonstrationOpportunities.find((opportunity) => opportunity.id === id),
};
