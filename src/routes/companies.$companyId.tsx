import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, ClipboardCheck, FileSearch, ShieldCheck } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/companies/$companyId")({
  head: () =>
    publicHead(
      "Company profile",
      "Historical company information is shown only when it is verified and approved.",
    ),
  component: CompanyProfile,
});

function CompanyProfile() {
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">Company intelligence</p>
        <h1>Company profile</h1>
        <p>
          Review a company’s verified campus history, then explore role criteria and process by
          academic year.
        </p>
      </div>
      <div className="record-status-note">
        <ShieldCheck size={18} />
        <p>
          No verified profile is available for this identifier. Firstlight does not infer a current
          partnership from a historical visit.
        </p>
      </div>
      <section className="company-history-section" aria-labelledby="visit-history-title">
        <div className="drive-section-heading">
          <CalendarDays size={22} />
          <div>
            <h2 id="visit-history-title">Campus visit history</h2>
            <p>Visits are listed by academic year, with source and verification status.</p>
          </div>
        </div>
        <div className="empty-inline">
          <p>No approved campus visits are recorded.</p>
        </div>
      </section>
      <section className="company-history-grid">
        <div className="drive-section">
          <div className="drive-section-heading">
            <ClipboardCheck size={22} />
            <div>
              <h2>Roles and eligibility</h2>
              <p>Criteria are specific to each historical drive and role.</p>
            </div>
          </div>
          <div className="empty-inline">
            <p>No verified roles or eligibility rules are available.</p>
          </div>
        </div>
        <div className="drive-section">
          <div className="drive-section-heading">
            <FileSearch size={22} />
            <div>
              <h2>Recruitment process</h2>
              <p>Stages are tied to the drive and role where they were recorded.</p>
            </div>
          </div>
          <div className="empty-inline">
            <p>No approved selection stages are available.</p>
          </div>
        </div>
      </section>
      <p className="trust-note">
        <Link to="/companies">Back to companies</Link>
      </p>
    </div>
  );
}
