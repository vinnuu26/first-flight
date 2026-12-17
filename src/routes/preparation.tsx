import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { validatePreparationSearch } from "@/lib/preparation";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/preparation")({
  validateSearch: validatePreparationSearch,
  head: () =>
    publicHead(
      "Preparation hub",
      "Prepare for campus recruitment using approved selection stages and experience resources.",
    ),
  component: Preparation,
});

function Preparation() {
  const search = Route.useSearch();
  const hasFilters = Boolean(search.company || search.role || search.year);
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">Prepare with context</p>
        <h1>Preparation hub</h1>
        <p>
          Company and role guides connect every recommendation to an approved selection stage,
          interview experience, or learning resource.
        </p>
      </div>
      <form
        action="/preparation"
        method="get"
        role="search"
        className="prep-filters"
        aria-label="Find preparation guides"
      >
        <div className="company-search-field">
          <Label htmlFor="preparation-company">Company</Label>
          <Input
            id="preparation-company"
            name="company"
            maxLength={120}
            defaultValue={search.company}
          />
        </div>
        <div className="company-search-field">
          <Label htmlFor="preparation-role">Role</Label>
          <Input id="preparation-role" name="role" maxLength={120} defaultValue={search.role} />
        </div>
        <div className="company-search-field">
          <Label htmlFor="preparation-year">Academic year</Label>
          <Input
            id="preparation-year"
            name="year"
            inputMode="numeric"
            pattern="[0-9]{4}-[0-9]{4}"
            defaultValue={search.year}
            placeholder="2026-2027"
          />
        </div>
        <Button type="submit">Find guides</Button>
      </form>
      {hasFilters && (
        <div className="results-header">
          <p>No approved guides match these filters.</p>
          <a href="/preparation">Clear filters</a>
        </div>
      )}
      <section className="empty-state" aria-labelledby="preparation-empty-title">
        <ClipboardCheck size={38} aria-hidden="true" />
        <h2 id="preparation-empty-title">Preparation guides are not available yet</h2>
        <p>
          There are no approved company processes or experiences to ground a checklist. Generic
          advice will not be presented as institution-specific evidence.
        </p>
        <div className="trust-note">
          <ShieldCheck size={18} />
          <p>
            Checklist progress is unavailable; Firstlight does not save personal progress in this
            instance.
          </p>
        </div>
        <Link to="/companies">Explore company information</Link>
      </section>
    </div>
  );
}
