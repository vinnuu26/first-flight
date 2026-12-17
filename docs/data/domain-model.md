# Firstlight logical data model

The TypeScript contracts live in `src/lib/domain.ts`; input schemas and pure rules live in `src/lib/validation.ts`, `src/lib/eligibility.ts`, and `src/lib/metrics.ts`. These describe logical records only. They do not imply that a backend is configured.

## Record structure

- Institutional records carry institution IDs, stable IDs, academic-year/effective context where relevant, provenance, verification status, reviewer, verification time, and created/updated timestamps.
- Unknown quantities and unrecorded criteria are `null`. A true zero is a numeric value and is distinct from unknown.
- Stage outcome comparisons require the same drive, role, and explicit comparison key; missing or mismatched cohort keys produce no conversion rate.
- Statuses are explicit (`sample`, `unverified`, `pending_review`, `verified`, `rejected`, `expired`, `archived`). Publication and moderation state are modeled separately where the workflow differs.
- Historical eligibility belongs to a drive and role. It must not be carried forward as a current requirement.
- Student profile and resume references are private records. Public institutional records must not contain candidate-level outcome data.
- Interview experiences retain contributor attribution preference and a separate moderation state; they represent individual accounts, not a guaranteed future process.

## Core relationships

`Institution -> Company -> RecruitmentDrive -> Role -> EligibilityRule / SelectionStage -> StageOutcome`

`User + Institution -> Membership -> StudentProfile / InterviewExperience / Bookmark`

`Opportunity`, `PreparationItem`, `ContributionReview`, `AuditEvent`, and optional `Notification` records reference the owning institution and relevant parent records. Recruiter submissions remain pending until an authorized placement administrator approves them.

## Sample mode and repository boundary

The only bundled opportunity examples are in `src/lib/sample-data/opportunities.ts`; every fixture has the literal `status: "sample"` and a demonstration marker. The UI reads these through the read-only `sampleOpportunityRepository` in `src/lib/opportunities.ts`. The repository is an interface seam, not a persistence or auth provider. It must be replaced by a reviewed service before live records are supported.

## Unresolved backend dependencies

No backend/auth/storage provider is configured in the active root. See the [backend schema request](../backend/schema-request.md) for proposed tables, indexes, access policies, private resume storage, audit requirements, and seed policy. Institution identity, allowed source records, privacy thresholds, retention, moderator provisioning, and recruiter verification must be approved before those records can be populated.
