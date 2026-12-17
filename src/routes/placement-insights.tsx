import { createFileRoute, Link } from "@tanstack/react-router";
import { ChartNoAxesCombined, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { driveTypes, validateInsightsSearch } from "@/lib/insights-search";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/placement-insights")({
  validateSearch: validateInsightsSearch,
  head: () =>
    publicHead(
      "Placement insights",
      "Transparent institution-specific placement insights with clear sources and definitions.",
    ),
  component: PlacementInsights,
});

function PlacementInsights() {
  const search = Route.useSearch();
  const hasFilters = Boolean(
    search.year || search.company || search.role || search.branch || search.driveType,
  );
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">Evidence-led analytics</p>
        <h1>Placement insights</h1>
        <p>
          Explore verified campus recruitment patterns by academic year when approved institutional
          data is available.
        </p>
      </div>
      <form
        action="/placement-insights"
        method="get"
        role="search"
        className="insights-filters"
        aria-label="Filter placement insights"
      >
        <div className="company-search-field">
          <Label htmlFor="insight-year">Academic year</Label>
          <Input
            id="insight-year"
            name="year"
            inputMode="numeric"
            pattern="[0-9]{4}-[0-9]{4}"
            defaultValue={search.year}
            placeholder="2026-2027"
          />
        </div>
        <div className="company-search-field">
          <Label htmlFor="insight-company">Company</Label>
          <Input
            id="insight-company"
            name="company"
            maxLength={120}
            defaultValue={search.company}
          />
        </div>
        <div className="company-search-field">
          <Label htmlFor="insight-role">Role</Label>
          <Input id="insight-role" name="role" maxLength={120} defaultValue={search.role} />
        </div>
        <div className="company-search-field">
          <Label htmlFor="insight-branch">Branch</Label>
          <Input id="insight-branch" name="branch" maxLength={120} defaultValue={search.branch} />
        </div>
        <div className="company-search-field">
          <Label htmlFor="insight-drive-type">Drive type</Label>
          <Input
            id="insight-drive-type"
            name="driveType"
            list="insight-drive-types"
            defaultValue={search.driveType}
            placeholder="Select a type"
          />
          <datalist id="insight-drive-types">
            {driveTypes.map((type) => (
              <option key={type} value={type} />
            ))}
          </datalist>
        </div>
        <Button type="submit">Apply filters</Button>
      </form>
      {hasFilters && (
        <div className="results-header">
          <p>Filters are in the URL. No approved records currently match.</p>
          <a href="/placement-insights">Clear filters</a>
        </div>
      )}
      <section className="empty-state" aria-labelledby="insights-empty-title">
        <ChartNoAxesCombined size={38} aria-hidden="true" />
        <h2 id="insights-empty-title">No approved records to summarize yet</h2>
        <p>
          There are no verified drives or outcome records to display. Firstlight will not fill
          missing values with zero or publish a chart without a source and metric definition.
        </p>
        <div className="trust-note">
          <ShieldCheck size={18} />
          <p>
            Source coverage: no approved institutional records. Aggregate outcomes require
            institutional approval and privacy review.
          </p>
        </div>
        <Link to="/companies">Explore company directory</Link>
      </section>
      <section className="metric-definitions" aria-labelledby="definitions-title">
        <p className="section-eyebrow">Metric definitions</p>
        <h2 id="definitions-title">What Firstlight will count</h2>
        <dl>
          <div>
            <dt>Companies visited</dt>
            <dd>
              Distinct verified companies with at least one approved drive in the selected academic
              year.
            </dd>
          </div>
          <div>
            <dt>Drives conducted</dt>
            <dd>Approved recruitment drives, not a count of companies.</dd>
          </div>
          <div>
            <dt>Stage conversion</dt>
            <dd>
              Compared only within the same drive, role, and explicitly matched cohort. Missing or
              incomparable counts produce no rate.
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
