import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { publicHead } from "@/lib/public-metadata";
import { BRAND, CONTACT_EMAIL } from "@/lib/brand";
export const Route = createFileRoute("/contact")({
  head: () =>
    publicHead(
      "Contact Us",
      `Contact information for ${BRAND.name}, including questions about opportunities and the student career platform.`,
    ),
  component: Contact,
});
function Contact() {
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">Let's connect</p>
        <h1>Contact Firstlight</h1>
        <p>Questions about opportunities, company information, or the platform?</p>
      </div>
      <section className="contact-section">
        <Mail size={32} />
        <h2>A conversation starts here.</h2>
        {CONTACT_EMAIL ? (
          <p>
            Reach the Firstlight team at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        ) : (
          <p>
            The public contact email has not been confirmed yet. This page does not collect personal
            information.
          </p>
        )}
        <div className="contact-topics">
          <h3>Opportunity questions</h3>
          <p>
            For real vacancies, use the verified employer contact and official application
            information provided with the listing.
          </p>
          <h3>Company information</h3>
          <p>Company profiles will appear only after their information has been reviewed.</p>
        </div>
        <Button variant="outline" asChild>
          <Link to="/opportunities" search={{}}>
            Explore opportunities
            <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
