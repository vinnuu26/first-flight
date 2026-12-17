# Firstlight placement administration blocker

**Status:** No authenticated placement-admin role, institutional records, moderation queue, or audit store is configured. `/admin` is an explicit unavailable state. It does not show fabricated queue counts or pretend that actions were saved.

## Required backend and owner decisions

- Configure the institution and provision placement-admin membership through an owner-controlled process. Never infer a role from a client field or public email domain.
- Supply approved evidence sources and policy for companies, academic-year drives, roles, eligibility, stages, outcomes, opportunities, recruiter identity, and experience moderation.
- Confirm allowed reviewer roles, two-person review needs (if any), rejection/request-changes feedback, retention/deletion, source evidence storage, and who can publish or archive a verified record.
- Enable the server-side data layer and policies in the approved Lovable workflow. See the [backend schema request](../backend/schema-request.md); do not hand-edit protected schema/migration files.

## Admin capabilities required before this route can be enabled

1. Queue views for verification, recruiter submissions, and experiences with real server-authorized pagination and error states.
2. Create/update/archive companies, drives, roles, historical eligibility rules, stages, opportunities, and preparation resources with input validation and duplicate checks.
3. Attach provenance and evidence, then explicitly approve or reject with reviewer identity, time, and reason.
4. Write immutable audit events for changes to verified records and moderation decisions.
5. Preview imports and validate them before any write; never silently import placement records.
6. Derive data-quality indicators from stored records; never render static or invented operational counts.

Student, contributor, and recruiter sessions must not be able to perform these actions. Authorization belongs in the server/data policies as well as the UI. Do not enable the admin route until the role matrix and cross-role access tests pass.
