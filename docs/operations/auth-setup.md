# Firstlight authentication setup blocker

**Status:** Live authentication and student profiles are not implemented. The active repository has no selected auth provider, server session integration, backend credentials, or configured institution. `/dashboard` is an explicit unavailable state; it does not pretend to sign anyone in.

## Owner and institution actions needed

The provider, redirect, membership, role provisioning, profile, resume, consent, retention, and test-account choices are listed in the [owner decisions checklist](owner-decisions.md). Do not commit credentials or real student records.

## Implementation gate

After those actions, implement provider-backed sign-up/sign-in/sign-out, reset and session restoration; server-side institution/role authorization; private student profile and resume access; and access-control tests. Verify cross-user access is denied. Keep public discovery usable in clearly labelled read-only Sample mode until these checks pass.

The [backend schema request](../backend/schema-request.md) describes the requested logical entities, access policies, private storage and audit requirements. It is not a migration and must be applied by the approved backend owner. Resolve provider and privacy decisions in the [owner checklist](owner-decisions.md).
