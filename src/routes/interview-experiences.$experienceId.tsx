import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/interview-experiences/$experienceId")({
  head: () =>
    publicHead(
      "Interview experience",
      "Individual experiences are published only after moderation approval.",
    ),
  component: ExperienceUnavailable,
});

function ExperienceUnavailable() {
  return (
    <div className="shell-width page-content">
      <section className="empty-state">
        <BookOpenCheck size={36} />
        <h1>Experience unavailable</h1>
        <p>
          This identifier does not resolve to an approved experience. Individual accounts are
          moderated and may not reflect future recruitment processes.
        </p>
        <Link to="/interview-experiences">Back to interview experiences</Link>
      </section>
    </div>
  );
}
