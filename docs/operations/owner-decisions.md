# Owner decisions required before pilot

The product remains read-only until these institution and platform choices are made. Schema and Lovable-managed integration work must follow the root `AGENTS.md` workflow.

## Platform and access

- Select and configure the approved backend, authentication, and private-storage provider.
- Name the institution and allowed email domain; define membership approval and role provisioning.
- Assign authorized placement admins and moderators. Decide recruiter identity verification and account suspension/deletion behavior.
- Approve the public origin and authentication redirect URLs after a provider is selected.

## Data and privacy

- Approve historical source records, publishable fields, evidence requirements, and who verifies them.
- Define student profile fields, consent, visibility, retention, account deletion, resume file limits, malware scanning, and private storage rules.
- Set contribution attribution, moderation, reporting, appeals, and retention policies.
- Choose the minimum cohort size for aggregate outcome reporting and suppression of identifiable details.
- Define compensation display rules and source requirements.

## Operations

- Supply an approved public support email and institution contact.
- Provision non-production test accounts for student, contributor, recruiter, placement-admin, and platform-admin roles after policies exist.
- Approve test data and cross-role access expectations before enabling private or administrative workflows.

See [authentication setup](auth-setup.md), [admin workflow](admin-workflow.md), [backend schema request](../backend/schema-request.md), and [pilot readiness](pilot-readiness.md) for implementation gates.
