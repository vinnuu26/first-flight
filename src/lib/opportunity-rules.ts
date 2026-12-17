import type { OpportunityStatus, RecordStatus } from "@/lib/domain";
import { opportunityUrlSchema } from "@/lib/validation";

export type OpportunityLifecycleStatus = OpportunityStatus | "sample";

const transitions: Readonly<Record<OpportunityStatus, readonly OpportunityStatus[]>> = {
  draft: ["pending_review", "archived"],
  pending_review: ["draft", "published", "rejected"],
  published: ["expired", "closed", "archived"],
  expired: ["archived"],
  closed: ["archived"],
  rejected: ["draft", "archived"],
  archived: [],
};

export function canTransitionOpportunity(
  from: OpportunityLifecycleStatus,
  to: OpportunityLifecycleStatus,
): boolean {
  return from !== "sample" && to !== "sample" && transitions[from].includes(to);
}

export function isApplicationAvailable(
  opportunity: {
    status: OpportunityLifecycleStatus;
    verificationStatus: RecordStatus;
    officialUrl: string | null;
    deadline: string | null;
  },
  now = Date.now(),
): boolean {
  if (opportunity.status !== "published" || opportunity.verificationStatus !== "verified")
    return false;
  if (!opportunity.officialUrl || !opportunityUrlSchema.safeParse(opportunity.officialUrl).success)
    return false;
  if (opportunity.deadline === null) return true;
  const deadline = Date.parse(opportunity.deadline);
  return Number.isFinite(deadline) && deadline > now;
}
