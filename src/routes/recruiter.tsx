import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/recruiter")({
  head: () =>
    publicHead(
      "Recruiter workspace unavailable",
      "Recruiter submissions are not configured for this Firstlight instance.",
    ),
  component: RecruiterUnavailable,
});

function RecruiterUnavailable() {
  return (
    <div className="shell-width page-content">
      <section className="empty-state">
        <LockKeyhole size={36} />
        <h1>Recruiter workspace unavailable</h1>
        <p>
          Recruiter identity checks and administrator review are not configured. No submissions can
          be created or published here.
        </p>
        <Link to="/">Return to Firstlight</Link>
      </section>
    </div>
  );
}
