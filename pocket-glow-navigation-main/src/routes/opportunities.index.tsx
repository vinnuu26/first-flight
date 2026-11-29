import { createFileRoute, Link } from "@tanstack/react-router";
import { OpportunitySearch } from "@/components/opportunity-search";
import { OpportunityCard } from "@/components/opportunity-card";
import { OpportunityCardSkeleton } from "@/components/opportunities/opportunity-card-skeleton";
import { ActiveFilters } from "@/components/opportunities/active-filters";
import { MobileFilterSheet } from "@/components/opportunities/mobile-filter-sheet";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  demonstrationOpportunities,
  filterOpportunities,
  opportunityTypes,
  validateOpportunitySearch,
} from "@/lib/opportunities";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/opportunities/")({
  validateSearch: validateOpportunitySearch,
  head: () =>
    publicHead(
      "Explore Opportunities",
      "Explore student career opportunities by role, skills, type, and location. Current listings are clearly labeled educational demonstrations.",
    ),
  pendingComponent: OpportunitiesPending,
  component: Opportunities,
});

function OpportunitiesPending() {
  return (
    <div className="shell-width" style={{ paddingBlock: "58px 80px", minHeight: "65svh" }}>
      <div className="opp-grid">
        {[1, 2, 3].map((i) => (
          <OpportunityCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

function Opportunities() {
  const search = Route.useSearch();
  const results = filterOpportunities(demonstrationOpportunities, search);

  // Build a search object without the `type` key
  const searchWithoutType = {
    ...(search.q ? { q: search.q } : {}),
    ...(search.location ? { location: search.location } : {}),
  };

  return (
    <div className="shell-width" style={{ paddingBlock: "58px 80px", minHeight: "65svh" }}>
      <header style={{ marginBottom: 32 }}>
        <p className="text-eyebrow text-primary">Your next step</p>
        <h1 className="text-h1">
          Explore <span className="serif-accent">opportunities.</span>
        </h1>
        <p className="text-lead text-muted-foreground" style={{ maxWidth: 520, marginTop: 8 }}>
          Find a direction that fits your skills and ambitions.
        </p>
      </header>

      {/* Sticky filter bar */}
      <div className="opp-filter-bar">
        {/* Desktop: OpportunitySearch inline */}
        <div className="opp-filter-desktop">
          <OpportunitySearch key={`${search.q ?? ""}-${search.location ?? ""}`} initial={search} />
        </div>
        {/* Mobile: MobileFilterSheet */}
        <div className="opp-filter-mobile">
          <MobileFilterSheet search={search} />
        </div>
      </div>

      {/* Desktop type pills */}
      <div className="opp-type-pills" role="group" aria-label="Filter by opportunity type">
        <Link
          to="/opportunities"
          search={searchWithoutType}
          aria-current={!search.type ? "true" : undefined}
          className="opp-type-pill"
          data-active={!search.type ? "true" : undefined}
        >
          All types
        </Link>
        {opportunityTypes.map((type) => (
          <Link
            key={type}
            to="/opportunities"
            search={{ ...searchWithoutType, type }}
            aria-current={search.type === type ? "true" : undefined}
            className="opp-type-pill"
            data-active={search.type === type ? "true" : undefined}
          >
            {type}
          </Link>
        ))}
      </div>

      {/* Active filter chips */}
      <ActiveFilters search={search} />

      {/* Demo Alert */}
      <Alert className="opp-demo-alert" style={{ marginBottom: 20 }}>
        <Badge variant="sample" style={{ marginRight: 8 }}>
          Demonstration
        </Badge>
        <AlertDescription>
          These educational samples are not real vacancies and do not accept applications. Verified
          opportunities have not been published yet.
        </AlertDescription>
      </Alert>

      {/* Results count */}
      <p aria-live="polite" className="text-sm text-muted-foreground" style={{ marginBottom: 16 }}>
        {results.length} demonstration {results.length === 1 ? "opportunity" : "opportunities"}
        {(search.q || search.type || search.location) && " matching your filters"}
      </p>

      {/* Grid or empty state */}
      {results.length ? (
        <div className="opp-grid">
          {results.map((item, i) => (
            <OpportunityCard
              key={item.id}
              opportunity={item}
              tileVariant={i % 2 === 0 ? "sun" : "peach"}
            />
          ))}
        </div>
      ) : (
        <div className="opp-empty">
          <svg
            aria-hidden="true"
            width="120"
            height="60"
            viewBox="0 0 120 60"
            style={{ marginBottom: 16 }}
          >
            {[20, 35, 50].map((r) => (
              <path
                key={r}
                d={`M ${60 - r} 60 A ${r} ${r} 0 0 1 ${60 + r} 60`}
                fill="none"
                stroke="var(--sun)"
                strokeOpacity="0.6"
                strokeWidth="2"
              />
            ))}
          </svg>
          <h2 className="text-h3">No matching opportunities</h2>
          <p className="text-sm text-muted-foreground">
            Try a different keyword, location, or type.
          </p>
          <Button variant="outline" asChild style={{ marginTop: 8 }}>
            <Link to="/opportunities" search={{}}>
              Reset search
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
