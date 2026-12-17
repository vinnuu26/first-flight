import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/admin")({
  head: () =>
    publicHead(
      "Placement administration unavailable",
      "Placement administrator services are not configured for this Firstlight instance.",
    ),
  component: AdminUnavailable,
});

function AdminUnavailable() {
  return (
    <div className="shell-width page-content">
      <section className="empty-state">
        <LockKeyhole size={36} />
        <h1>Placement administration unavailable</h1>
        <p>
          Administrator authentication, server-side permissions, and audit storage are not
          configured. No administrative actions can be taken here.
        </p>
        <Link to="/">Return to Firstlight</Link>
      </section>
    </div>
  );
}
