export type Id = string;
export type IsoTimestamp = string;
export type RecordStatus =
  "sample" | "unverified" | "pending_review" | "verified" | "rejected" | "expired" | "archived";

export type SourceType =
  "institutional_document" | "official_website" | "contributor" | "recruiter" | "other";

export interface SourceProvenance {
  type: SourceType;
  reference: string | null;
  note: string | null;
}

export interface VerificationMetadata {
  status: RecordStatus;
  source: SourceProvenance;
  verifiedBy: Id | null;
  verifiedAt: IsoTimestamp | null;
  createdAt: IsoTimestamp;
  updatedAt: IsoTimestamp;
  academicYear: string | null;
}

export type MembershipRole =
  "student" | "contributor" | "placement_admin" | "recruiter" | "platform_admin";

export interface Institution {
  id: Id;
  name: string;
  domain: string | null;
  location: string | null;
  createdAt: IsoTimestamp;
  updatedAt: IsoTimestamp;
}

export interface User {
  id: Id;
  displayName: string | null;
  status: "active" | "suspended" | "deleted";
  createdAt: IsoTimestamp;
  updatedAt: IsoTimestamp;
}

export interface UserMembership {
  userId: Id;
  institutionId: Id;
  role: MembershipRole;
  approvedAt: IsoTimestamp | null;
  approvedBy: Id | null;
}

export interface StudentProfile {
  userId: Id;
  institutionId: Id;
  program: string | null;
  branch: string | null;
  graduationYear: number | null;
  cgpa: number | null;
  activeBacklogs: number | null;
  skills: readonly string[];
  resumeObjectId: Id | null;
  createdAt: IsoTimestamp;
  updatedAt: IsoTimestamp;
}

export interface Company {
  id: Id;
  institutionId: Id;
  canonicalName: string;
  aliases: readonly string[];
  sector: string | null;
  website: string | null;
  overview: string | null;
  verification: VerificationMetadata;
}

export interface CompanySource {
  id: Id;
  companyId: Id;
  provenance: SourceProvenance;
  verification: VerificationMetadata;
}

export type DriveType = "campus" | "pooled" | "internship" | "full_time" | "other";

export interface RecruitmentDrive {
  id: Id;
  institutionId: Id;
  companyId: Id;
  academicYear: string;
  startsOn: string | null;
  endsOn: string | null;
  type: DriveType;
  notes: string | null;
  verification: VerificationMetadata;
}

export interface Role {
  id: Id;
  driveId: Id;
  title: string;
  description: string | null;
  employmentType: "internship" | "full_time" | "contract" | "unknown";
  location: string | null;
  compensationMin: number | null;
  compensationMax: number | null;
  compensationCurrency: string | null;
  skills: readonly string[];
  verification: VerificationMetadata;
}

export interface EligibilityRule {
  id: Id;
  driveId: Id;
  roleId: Id;
  branches: readonly string[] | null;
  graduationYears: readonly number[] | null;
  minimumCgpa: number | null;
  maximumActiveBacklogs: number | null;
  effectiveFrom: string | null;
  effectiveUntil: string | null;
  verification: VerificationMetadata;
}

export type StageMode = "online" | "in_person" | "hybrid" | "unknown";

export interface SelectionStage {
  id: Id;
  driveId: Id;
  roleId: Id;
  order: number;
  name: string;
  mode: StageMode;
  durationMinutes: number | null;
  topics: readonly string[] | null;
  format: string | null;
  verification: VerificationMetadata;
}

export type OutcomeMetric = "applied" | "appeared" | "shortlisted" | "offered" | "joined";

export interface StageOutcome {
  id: Id;
  driveId: Id;
  roleId: Id;
  stageId: Id | null;
  metric: OutcomeMetric;
  count: number | null;
  definition: string;
  comparisonKey: string | null;
  privacyThreshold: number | null;
  verification: VerificationMetadata;
}

export type ModerationStatus = "pending_review" | "approved" | "rejected";
export type AttributionPreference = "named" | "anonymous";
export type ExperienceCategory =
  | "aptitude"
  | "coding"
  | "data_structures"
  | "core_subject"
  | "project"
  | "system_design"
  | "behavioral"
  | "hr"
  | "other";

export interface InterviewExperience {
  id: Id;
  institutionId: Id;
  contributorId: Id;
  companyId: Id | null;
  driveId: Id | null;
  roleId: Id | null;
  attribution: AttributionPreference;
  moderation: ModerationStatus;
  submittedAt: IsoTimestamp;
  updatedAt: IsoTimestamp;
  rounds: readonly ExperienceRound[];
}

export interface ExperienceRound {
  id: Id;
  experienceId: Id;
  stageId: Id | null;
  category: ExperienceCategory;
  topic: string;
  difficulty: "easy" | "medium" | "hard" | "unknown";
  advice: string | null;
}

export type OpportunityKind =
  | "campus_placement"
  | "internship"
  | "full_time"
  | "off_campus"
  | "workshop"
  | "hackathon"
  | "career_event"
  | "training_program";
export type OpportunityStatus =
  "draft" | "pending_review" | "published" | "expired" | "closed" | "rejected" | "archived";

export interface Opportunity {
  id: Id;
  institutionId: Id;
  companyId: Id | null;
  title: string;
  kind: OpportunityKind;
  description: string;
  location: string | null;
  deadline: string | null;
  officialUrl: string | null;
  status: OpportunityStatus;
  verification: VerificationMetadata;
}

export interface PreparationItem {
  id: Id;
  institutionId: Id;
  roleId: Id | null;
  stageId: Id | null;
  experienceId: Id | null;
  title: string;
  reason: string;
  resourceUrl: string | null;
  order: number;
  verification: VerificationMetadata;
}

export interface Bookmark {
  id: Id;
  userId: Id;
  targetType: "company" | "drive" | "experience" | "opportunity";
  targetId: Id;
  createdAt: IsoTimestamp;
}

export interface ContributionReview {
  id: Id;
  submissionId: Id;
  reviewerId: Id;
  decision: "approved" | "request_changes" | "rejected";
  reason: string | null;
  createdAt: IsoTimestamp;
}

export interface AuditEvent {
  id: Id;
  institutionId: Id;
  actorId: Id;
  entityType: string;
  entityId: Id;
  action: "created" | "updated" | "verified" | "archived" | "moderated";
  changedFields: readonly string[];
  createdAt: IsoTimestamp;
}

export interface Notification {
  id: Id;
  userId: Id;
  kind: string;
  entityId: Id | null;
  readAt: IsoTimestamp | null;
  createdAt: IsoTimestamp;
}

export interface StudentEligibilityProfile {
  branch: string | null;
  graduationYear: number | null;
  cgpa: number | null;
  activeBacklogs: number | null;
}
