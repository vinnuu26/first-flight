import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/dashboard")({
  head: () =>
    publicHead(
      "Student workspace unavailable",
      "Student accounts are not configured for this Firstlight instance.",
    ),
  component: DashboardUnavailable,
});

function DashboardUnavailable() {
  return (
    <div className="shell-width page-content">
      <section className="empty-state">
        <LockKeyhole size={36} />
        <h1>Student workspace unavailable</h1>
        <p>
          Secure sign-in and student data services have not been configured. This page does not
          create a session or store profile information.
        </p>
        <Link to="/">Return to Firstlight</Link>
      </section>
    </div>
  );
}
