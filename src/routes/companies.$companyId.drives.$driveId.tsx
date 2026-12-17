import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/companies/$companyId/drives/$driveId")({
  head: () => publicHead("Recruitment drive", "Drive details, eligibility, and selection stages appear only from approved historical records."),
  component: DriveUnavailable,
});

function DriveUnavailable() {
  return <div className="shell-width page-content"><div className="page-heading"><p className="section-eyebrow">Historical recruitment</p><h1>Recruitment drive</h1><p>Eligibility and selection stages are specific to an approved role and academic year.</p></div><section className="empty-state"><ClipboardCheck size={38} /><h2>No approved drive is available</h2><p>There is no published record for this company and drive. Historical criteria are never treated as current requirements.</p><Link to="/companies">Back to companies</Link></section></div>;
}
