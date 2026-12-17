# Firstlight authentication setup blocker

**Status:** Live authentication and student profiles are not implemented. The active repository has no selected auth provider, server session integration, backend credentials, or configured institution. `/dashboard` is an explicit unavailable state; it does not pretend to sign anyone in.

## Owner and institution actions needed

1. Select and enable an authentication/database provider through the approved Lovable-managed workflow. Database/schema changes must be requested there under the root `AGENTS.md` rules.
2. Confirm the public app origin and allowed sign-in, sign-out, and password-reset redirect URLs for development, preview, and production.
3. Configure only the provider-required public IDs and server-only secrets in the approved environment/secrets manager. Do not commit values. Variable names depend on the selected provider; no `.env.example` is created before that choice.
4. Approve how institution membership is established, who provisions `placement_admin` and `platform_admin`, how recruiter identities are verified, and how suspended/deleted accounts are handled. Role assignment cannot be self-service.
5. Approve which student profile fields are collected, which are optional, their visibility and retention, resume file limits/storage policy, student consent, and account-deletion behavior.
6. Provide test accounts for student, contributor, placement admin, recruiter, and platform admin roles after the provider and policies are configured. Do not send real student records or production credentials through the repository.

## Implementation gate

After those actions, implement provider-backed sign-up/sign-in/sign-out, reset and session restoration; server-side institution/role authorization; private student profile and resume access; and access-control tests. Verify cross-user access is denied. Keep public discovery usable in clearly labelled read-only Sample mode until these checks pass.

`BACKEND_SCHEMA_REQUEST.md` describes the requested logical entities, access policies, private storage and audit requirements. It is not a migration and must be applied by the approved backend owner.
