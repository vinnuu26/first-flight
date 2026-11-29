import type { ReactNode } from "react";

interface PageHeaderProps {
  /** Short all-caps label above the heading */
  eyebrow: string;
  /** Main h1 — either a plain string or JSX (for serif accent spans) */
  heading: ReactNode;
  /** One-line lead paragraph */
  lead?: string;
  /** Optional action buttons / links rendered below the lead */
  actions?: ReactNode;
}

/**
 * Shared page header used on Companies, About, Contact, and the
 * Opportunities list. Gives every secondary page a consistent opening.
 *
 * Renders one <h1>. The caller is responsible for not adding another h1
 * elsewhere on the same page.
 */
export function PageHeader({ eyebrow, heading, lead, actions }: PageHeaderProps) {
  return (
    <header
      style={{
        paddingBlock: "48px 36px",
        borderBottom: "1px solid var(--border)",
        marginBottom: 36,
      }}
    >
      <p className="text-eyebrow text-primary" style={{ marginBottom: 10 }}>
        {eyebrow}
      </p>
      <h1 className="text-h1" style={{ marginBottom: lead ? 12 : 0 }}>
        {heading}
      </h1>
      {lead && (
        <p className="text-lead text-muted-foreground" style={{ maxWidth: 560, marginTop: 0 }}>
          {lead}
        </p>
      )}
      {actions && (
        <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 10 }}>{actions}</div>
      )}
    </header>
  );
}
