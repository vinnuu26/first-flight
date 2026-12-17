import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  emptyExperienceRepository,
  experienceCategories,
  experienceDifficulties,
  validateExperienceSearch,
} from "@/lib/experiences";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/interview-experiences")({
  validateSearch: validateExperienceSearch,
  head: () =>
    publicHead(
      "Interview experiences",
      "Browse moderated student interview experiences when approved contributions are available.",
    ),
  component: InterviewExperiences,
});

function InterviewExperiences() {
  const search = Route.useSearch();
  const experiences = emptyExperienceRepository.list(search);
  const hasFilters = Boolean(
    search.company ||
    search.role ||
    search.year ||
    search.category ||
    search.difficulty ||
    search.topic,
  );
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">Learn from individual accounts</p>
        <h1>Interview experiences</h1>
        <p>
          Experiences can offer preparation context; recruitment processes may change and no account
          guarantees a future outcome.
        </p>
      </div>
      <form
        action="/interview-experiences"
        method="get"
        role="search"
        className="experience-filters"
        aria-label="Filter interview experiences"
      >
        <div className="company-search-field">
          <Label htmlFor="experience-company">Company</Label>
          <Input
            id="experience-company"
            name="company"
            maxLength={120}
            defaultValue={search.company}
          />
        </div>
        <div className="company-search-field">
          <Label htmlFor="experience-role">Role</Label>
          <Input id="experience-role" name="role" maxLength={120} defaultValue={search.role} />
        </div>
        <div className="company-search-field">
          <Label htmlFor="experience-year">Academic year</Label>
          <Input
            id="experience-year"
            name="year"
            inputMode="numeric"
            pattern="[0-9]{4}-[0-9]{4}"
            defaultValue={search.year}
            placeholder="2026-2027"
          />
        </div>
        <div className="company-search-field">
          <Label htmlFor="experience-category">Round or topic category</Label>
          <Input
            id="experience-category"
            name="category"
            list="experience-categories"
            defaultValue={search.category}
          />
          <datalist id="experience-categories">
            {experienceCategories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </div>
        <div className="company-search-field">
          <Label htmlFor="experience-difficulty">Difficulty</Label>
          <Input
            id="experience-difficulty"
            name="difficulty"
            list="experience-difficulties"
            defaultValue={search.difficulty}
          />
          <datalist id="experience-difficulties">
            {experienceDifficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty} />
            ))}
          </datalist>
        </div>
        <div className="company-search-field">
          <Label htmlFor="experience-topic">Topic</Label>
          <Input id="experience-topic" name="topic" maxLength={120} defaultValue={search.topic} />
        </div>
        <Button type="submit">Apply filters</Button>
      </form>
      {hasFilters && (
        <div className="results-header">
          <p>{experiences.length} approved experiences found</p>
          <a href="/interview-experiences">Clear filters</a>
        </div>
      )}
      {experiences.length > 0 ? (
        <div className="experience-list">
          {experiences.map((experience) => (
            <article className="experience-card" key={experience.id}>
              <div>
                <Badge variant="outline">{experience.year}</Badge>{" "}
                <Badge variant="chip">{experience.category}</Badge>
              </div>
              <h2>{experience.topic}</h2>
              <p>
                {experience.company}
                {experience.role ? ` · ${experience.role}` : ""}
              </p>
              <p>Individual account; the process may change.</p>
              <a href={`/interview-experiences/${encodeURIComponent(experience.id)}`}>
                Read experience
              </a>
            </article>
          ))}
        </div>
      ) : (
        <section className="empty-state" aria-labelledby="experience-empty-title">
          <BookOpenCheck size={38} aria-hidden="true" />
          <h2 id="experience-empty-title">
            {hasFilters
              ? "No approved experiences match these filters"
              : "No approved experiences yet"}
          </h2>
          <p>
            Contributions are not being collected until secure accounts, private storage, and a
            moderation workflow are configured.
          </p>
          <div className="trust-note">
            <ShieldCheck size={18} />
            <p>
              Only approved experiences will appear here. Confidential or personally identifying
              material is not allowed.
            </p>
          </div>
          <Link to="/companies">Explore company information</Link>
        </section>
      )}
    </div>
  );
}
