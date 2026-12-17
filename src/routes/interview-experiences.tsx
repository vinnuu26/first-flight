import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck, ShieldCheck } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/interview-experiences")({
  head: () => publicHead("Interview experiences", "Browse moderated student interview experiences when approved contributions are available."),
  component: InterviewExperiences,
});

function InterviewExperiences() {
  return (
    <div className="shell-width page-content">
      <div className="page-heading"><p className="section-eyebrow">Learn from individual accounts</p><h1>Interview experiences</h1><p>Experiences can offer preparation context; recruitment processes may change and no account guarantees a future outcome.</p></div>
      <section className="empty-state" aria-labelledby="experience-empty-title">
        <BookOpenCheck size={38} aria-hidden="true" />
        <h2 id="experience-empty-title">No approved experiences yet</h2>
        <p>Contributions are not being collected until secure accounts, storage, and a moderation workflow are configured.</p>
        <div className="trust-note"><ShieldCheck size={18} /><p>Only approved experiences will appear here. Confidential or personally identifying material is not allowed.</p></div>
        <Link to="/companies">Explore company information</Link>
      </section>
    </div>
  );
}
