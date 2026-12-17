import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, ShieldCheck } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/companies/$companyId")({
  head: () => publicHead("Company profile", "Historical company information is shown only when it is verified and approved."),
  component: CompanyProfile,
});

function CompanyProfile() {
  return <div className="shell-width page-content"><div className="page-heading"><p className="section-eyebrow">Company intelligence</p><h1>Company profile</h1><p>Profiles are tied to approved institutional records and historical academic years.</p></div><section className="empty-state"><Building2 size={38} /><h2>No verified profile is available</h2><p>This identifier does not resolve to a published company record. Firstlight does not infer a current partnership from a historical visit.</p><div className="trust-note"><ShieldCheck size={18} /><p>Company information requires a source and authorized review.</p></div><Link to="/companies">Back to companies</Link></section></div>;
}
