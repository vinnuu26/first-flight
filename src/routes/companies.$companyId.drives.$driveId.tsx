import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpenCheck,
  ChartNoAxesColumnIncreasing,
  ClipboardCheck,
  ListOrdered,
  ShieldAlert,
} from "lucide-react";
import { publicHead } from "@/lib/public-metadata";
import { evaluateEligibility } from "@/lib/eligibility";

export const Route = createFileRoute("/companies/$companyId/drives/$driveId")({
  head: () =>
    publicHead(
      "Recruitment drive",
      "Drive details, eligibility, and selection stages appear only from approved historical records.",
    ),
  component: DriveUnavailable,
});

const eligibility = evaluateEligibility(
  { branch: null, graduationYear: null, cgpa: null, activeBacklogs: null },
  { branches: null, graduationYears: null, minimumCgpa: null, maximumActiveBacklogs: null },
);

function DriveUnavailable() {
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">Historical recruitment · academic year not recorded</p>
        <h1>Recruitment drive</h1>
        <p>Eligibility and selection stages are specific to an approved role and academic year.</p>
      </div>
      <div className="record-status-note">
        <ShieldAlert size={18} />
        <p>
          No approved drive record is available. Historical criteria are never treated as current
          requirements.
        </p>
      </div>

      <section className="drive-section" aria-labelledby="eligibility-title">
        <div className="drive-section-heading">
          <ClipboardCheck size={22} />
          <div>
            <h2 id="eligibility-title">Eligibility</h2>
            <p>Based on this drive's criteria and a trusted student profile.</p>
          </div>
        </div>
        <p className="eligibility-result" role="status">
          Cannot determine
        </p>
        <ul className="criteria-list">
          {eligibility.criteria.map((criterion) => (
            <li key={criterion.criterion}>
              <span>{criterion.criterion}</span>
              <span className="criterion-status" data-status={criterion.status}>
                {criterion.status === "unknown"
                  ? "Not recorded"
                  : criterion.status === "met"
                    ? "Meets criteria"
                    : "Does not meet criteria"}
              </span>
              <p>{criterion.explanation}</p>
            </li>
          ))}
        </ul>
        <p className="section-description">
          A profile is not configured in this read-only instance. No personal academic information
          is requested or stored.
        </p>
      </section>

      <section className="drive-section" aria-labelledby="process-title">
        <div className="drive-section-heading">
          <ListOrdered size={22} />
          <div>
            <h2 id="process-title">Selection process</h2>
            <p>Stages may vary by role and academic year.</p>
          </div>
        </div>
        <div className="empty-inline">
          <p>No approved stages are recorded for this drive.</p>
          <p>Missing stages are not treated as stages that did not occur.</p>
        </div>
      </section>

      <section className="drive-detail-grid">
        <div className="drive-section">
          <div className="drive-section-heading">
            <ChartNoAxesColumnIncreasing size={22} />
            <div>
              <h2>Outcomes</h2>
              <p>Applied, appeared, shortlisted, offered, and joined.</p>
            </div>
          </div>
          <div className="empty-inline">
            <p>No comparable, approved outcome counts are available.</p>
            <p>Unknown counts are not shown as zero.</p>
          </div>
        </div>
        <div className="drive-section">
          <div className="drive-section-heading">
            <BookOpenCheck size={22} />
            <div>
              <h2>Experiences and preparation</h2>
              <p>Individual accounts and resources require approval.</p>
            </div>
          </div>
          <div className="empty-inline">
            <p>No approved experiences or preparation items are linked to this drive.</p>
            <Link to="/interview-experiences">Browse the experience library</Link>
          </div>
        </div>
      </section>
      <p className="trust-note">
        <Link to="/companies">Back to companies</Link>
      </p>
    </div>
  );
}
