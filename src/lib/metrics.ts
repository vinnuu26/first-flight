import type { OutcomeMetric } from "@/lib/domain";

export interface MetricValue {
  driveId: string;
  roleId: string;
  metric: OutcomeMetric;
  count: number | null;
  definition: string;
  comparisonKey: string | null;
}

/** Returns null for empty or incomplete groups; unknown values are never coerced to zero. */
export function sumKnownMetric(values: readonly (number | null)[]): number | null {
  if (
    values.length === 0 ||
    values.some((value) => value === null || !Number.isInteger(value) || value < 0)
  )
    return null;
  return values.reduce<number>((sum, value) => sum + (value ?? 0), 0);
}

export function stageConversion(
  previous: MetricValue | null,
  next: MetricValue | null,
): number | null {
  if (!previous || !next || previous.count === null || next.count === null) return null;
  if (previous.count <= 0 || previous.metric === next.metric) return null;
  if (
    previous.driveId !== next.driveId ||
    previous.roleId !== next.roleId ||
    !previous.comparisonKey ||
    previous.comparisonKey !== next.comparisonKey ||
    next.count > previous.count
  )
    return null;
  const metricOrder: readonly OutcomeMetric[] = [
    "applied",
    "appeared",
    "shortlisted",
    "offered",
    "joined",
  ];
  if (metricOrder.indexOf(next.metric) <= metricOrder.indexOf(previous.metric)) return null;
  return next.count / previous.count;
}
