import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/preparation")({
  head: () => publicHead("Preparation hub", "Prepare for campus recruitment using approved selection stages and experience resources."),
  component: Preparation,
});

function Preparation() {
  return (
    <div className="shell-width page-content">
      <div className="page-heading"><p className="section-eyebrow">Prepare with context</p><h1>Preparation hub</h1><p>Company and role guides will connect each recommendation to an approved selection stage or learning resource.</p></div>
      <section className="empty-state" aria-labelledby="preparation-empty-title">
        <ClipboardCheck size={38} aria-hidden="true" />
        <h2 id="preparation-empty-title">Preparation guides are not available yet</h2>
        <p>There are no approved company processes or experiences to ground a checklist. We will not present generic advice as institution-specific evidence.</p>
        <Link to="/companies">Explore company information</Link>
      </section>
    </div>
  );
}
