# Firstlight backend schema request

**Status:** Owner action required. This document describes a logical schema request only; no migration or schema file has been changed. The active repository has no configured database/auth provider. An approved backend owner must implement schema and policy changes through the selected provider's supported workflow.

## Required platform choices and decisions

Before provisioning, confirm the institution identity/domain, authentication provider, user role provisioning process, allowed historical data sources/fields, privacy/retention policy, contribution attribution policy, recruiter verification process, and minimum aggregate cohort size. Keep private operations server-side and privileged credentials out of browser code.

## Tables and relationships

Use UUID primary keys, UTC timestamps, foreign keys, and an `institution_id` on every institutional record. Use soft archival for public institutional history where retention policy requires it.

| Table                      | Required fields and relationships                                                                                                                                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `institutions`             | `id`, `name`, nullable `domain`/`location`, settings JSON, created/updated timestamps                                                                                                                                                                               |
| `user_profiles`            | `user_id` FK to auth identity, nullable display name, account status, timestamps                                                                                                                                                                                    |
| `memberships`              | `user_id`, `institution_id`, role enum (`student`, `contributor`, `placement_admin`, `recruiter`, `platform_admin`), approval actor/time, status                                                                                                                    |
| `student_profiles`         | `user_id`, `institution_id`, nullable program/branch/graduation year/CGPA/backlog count, skills, timestamps; no public resume URL                                                                                                                                   |
| `companies`                | institution, canonical name, aliases, nullable sector/website/overview, verification status, source reference, verifier/time, timestamps                                                                                                                            |
| `company_sources`          | company FK, source type/reference/note, status, reviewer/time, created/updated timestamps                                                                                                                                                                           |
| `recruitment_drives`       | institution/company FKs, academic year, nullable date range, drive type, source, status, reviewer/time, timestamps                                                                                                                                                  |
| `roles`                    | drive FK, title, description, employment type, location, nullable verified compensation range/currency, skills, status, timestamps                                                                                                                                  |
| `eligibility_rules`        | drive/role FKs, nullable eligible branches and graduation years, nullable minimum CGPA/backlog limit, effective period, source/status/reviewer metadata                                                                                                             |
| `selection_stages`         | drive/role FKs, stable order, name, mode, nullable duration/topics/format, source/status/reviewer metadata                                                                                                                                                          |
| `stage_outcomes`           | drive/role/stage FKs, metric enum (`applied`, `appeared`, `shortlisted`, `offered`, `joined`), nullable aggregate count, metric definition, nullable shared `comparison_key` proving counts use the same cohort, privacy threshold, source/status/reviewer metadata |
| `interview_experiences`    | institution/contributor FKs, nullable company/drive/role FKs, attribution preference, moderation status, submission/update timestamps                                                                                                                               |
| `experience_rounds`        | experience FK, nullable selection-stage FK, category/topic/difficulty/advice, timestamps                                                                                                                                                                            |
| `experience_reports`       | experience FK, reporter FK, reason, status, timestamps; private to moderation staff and reporter as policy allows                                                                                                                                                   |
| `opportunities`            | institution/company FKs, title, role/type/description/location, eligibility fields, nullable deadline/official URL, source/status/reviewer/time, created/updated timestamps                                                                                         |
| `preparation_items`        | institution FK, nullable role/stage/approved-experience FKs, title/reason, approved resource URL, order, status/source/reviewer metadata                                                                                                                            |
| `bookmarks`                | user FK, typed target ID, created timestamp                                                                                                                                                                                                                         |
| `contribution_reviews`     | submission FK/type, reviewer FK, decision/reason, created timestamp                                                                                                                                                                                                 |
| `audit_events`             | institution/actor, entity type/ID, action, changed-field summary, created timestamp; immutable to clients                                                                                                                                                           |
| `notifications` (optional) | recipient FK, kind/reference, nullable read timestamp, created timestamp; only if notifications are enabled                                                                                                                                                         |

## Constraints and indexes

- Unique `(user_id, institution_id)` membership. Role assignment and membership approval must be administrator-controlled.
- Canonical company uniqueness should use a normalized key scoped by institution; aliases must not silently create or merge records.
- Academic years must use a validated format. Effective date ranges must be ordered.
- CGPA must be within the institution-approved scale; backlog limits and outcome counts must be non-negative integers. Unknown values remain SQL `NULL`, never default to zero.
- Compensation min/max must be ordered and include currency; show only when source and reviewer approve it.
- Stage order must be unique per drive/role. Stage outcome references must remain within the same drive/role.
- Published opportunity requires `verified` approval, an allowed `http`/`https` official URL, and a non-expired deadline. Sample records must not be seeded as published.
- Index institutional reads by `(institution_id, status, academic_year)`, company reads by normalized name, drives by `(company_id, academic_year)`, roles/stages by parent plus order, opportunities by `(institution_id, status, deadline)`, experiences by `(institution_id, moderation_status, submitted_at)`, and reviews/audit events by parent/entity and timestamp.
- Enforce nonnegative checks, foreign-key cascades appropriate to retention rules, and immutable audit event storage.
- Add a configurable cohort suppression threshold to aggregate outcomes. Do not expose branch or stage breakdowns below the institution-approved threshold.

## Row-level authorization requirements

- Anonymous users may read only verified/published, non-expired institutional records for the selected institution. Pending/rejected/archived records are not public.
- Students may read and modify only their own profile, bookmarks, and private notification state. They must not read another student's profile or resume object.
- Contributors may create submissions for themselves and read/edit only their own pending submissions. Approval is placement-admin-only.
- Recruiters may create/read/update their own pending submissions for a verified linked company. They cannot edit historical drives/outcomes, approve submissions, or publish opportunities.
- Placement admins may manage records only within their approved institution membership. Platform admins have separate, audited exceptional access.
- Clients cannot set or change role, verification state, reviewer IDs, approval timestamps, institution membership, or audit events. Enforce these restrictions in server actions/RPCs and database policies.
- Add server-side rate limits and input validation for authentication, contribution, report, and recruiter endpoints.

## Private resume storage

- Use a private bucket/container with no public object listing or public URLs.
- Key each object by user and institution; authorize reads through short-lived server-issued access after checking the session, membership, and owner.
- Enforce file type/size limits, malware scanning where available, safe filenames, retention/deletion rules, and audit access events. Never expose privileged storage keys to the browser.

## Audit and moderation events

Record actor, institution, entity, action, changed field names, source/evidence, decision/reason, and timestamp for every verification, publish, moderation, and archive transition. Prevent client updates/deletes to audit history. Rejecting or requesting changes must not silently remove the submission owner's status visibility.

## Seed data policy

Do not seed real college, company, recruiter, alumni, salary, outcome, or opportunity records without approved source evidence and permission. If a development seed is needed, use fictional values explicitly labeled `sample`, segregate them from public verified queries, and ensure they cannot display an application CTA. Do not promote sample status through ordinary update flows.

## Environment and setup handoff

No `.env.example` is supplied yet because the provider is unselected; inventing variable names could imply an integration that does not exist. Once the owner enables a provider, document only its required variable names and safe placeholder values, and store real values in the approved secrets manager.
