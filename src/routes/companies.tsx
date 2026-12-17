import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Search, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emptyCompanyRepository, validateCompanySearch } from "@/lib/companies";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";
export const Route = createFileRoute("/companies")({
  validateSearch: validateCompanySearch,
  head: () =>
    publicHead(
      "Companies",
      `Verified company information on ${BRAND.name}. No company partnerships are claimed without verification.`,
    ),
  component: Companies,
});
function Companies() {
  const search = Route.useSearch();
  const companies = emptyCompanyRepository.list(search);
  const hasFilters = Boolean(search.q || search.sector || search.year);
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">Institution-specific company intelligence</p>
        <h1>Companies</h1>
        <p>
          Search approved company profiles and historical campus visits when institutional records
          are available.
        </p>
      </div>
      <form action="/companies" method="get" role="search" className="company-search">
        <div className="company-search-field">
          <Label htmlFor="company-query">Company or alias</Label>
          <Input
            id="company-query"
            name="q"
            type="search"
            maxLength={120}
            defaultValue={search.q}
            placeholder="Search company names"
          />
        </div>
        <div className="company-search-field">
          <Label htmlFor="company-sector">Sector</Label>
          <Input
            id="company-sector"
            name="sector"
            maxLength={80}
            defaultValue={search.sector}
            placeholder="Filter by sector"
          />
        </div>
        <div className="company-search-field">
          <Label htmlFor="company-year">Academic year</Label>
          <Input
            id="company-year"
            name="year"
            inputMode="numeric"
            pattern="[0-9]{4}-[0-9]{4}"
            defaultValue={search.year}
            placeholder="2026-2027"
          />
        </div>
        <Button type="submit">
          <Search />
          Search
        </Button>
      </form>
      {hasFilters && (
        <div className="results-header">
          <p>
            {companies.length} verified {companies.length === 1 ? "company" : "companies"} found
          </p>
          <a href="/companies">Clear filters</a>
        </div>
      )}
      <div className="empty-state">
        <Building2 size={40} />
        <h2>
          {hasFilters ? "No verified records match these filters" : "No verified companies yet"}
        </h2>
        <p>
          {hasFilters
            ? "Try changing the company, sector, or academic year filters."
            : "Company profiles and historical visits will appear here after the institution supplies source records and an authorized administrator reviews them."}
        </p>
        <Button variant="outline" asChild>
          <Link to="/opportunities" search={{}}>
            View sample opportunities
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="trust-note">
        <ShieldCheck size={20} />
        <p>Past campus visits do not establish a current partnership or vacancy.</p>
      </div>
    </div>
  );
}
