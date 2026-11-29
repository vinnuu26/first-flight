import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { OpportunitySearch } from "@/lib/opportunities";

interface ActiveFiltersProps {
  search: OpportunitySearch;
}

export function ActiveFilters({ search }: ActiveFiltersProps) {
  const hasAny = search.q || search.type || search.location;
  if (!hasAny) return null;

  // Build a search without a specific key
  const without = (key: keyof OpportunitySearch): OpportunitySearch => {
    const copy = { ...search };
    delete copy[key];
    return copy;
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8,
        marginBottom: 16,
      }}
    >
      {search.q && (
        <Link to="/opportunities" search={without("q")}>
          <Badge variant="chip" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            &ldquo;{search.q}&rdquo; <X size={10} aria-hidden="true" />
            <span className="sr-only">Remove keyword filter</span>
          </Badge>
        </Link>
      )}
      {search.type && (
        <Link to="/opportunities" search={without("type")}>
          <Badge variant="chip" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            {search.type} <X size={10} aria-hidden="true" />
            <span className="sr-only">Remove type filter</span>
          </Badge>
        </Link>
      )}
      {search.location && (
        <Link to="/opportunities" search={without("location")}>
          <Badge variant="chip" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            {search.location} <X size={10} aria-hidden="true" />
            <span className="sr-only">Remove location filter</span>
          </Badge>
        </Link>
      )}
      <Button variant="ghost" size="sm" asChild>
        <Link to="/opportunities" search={{}}>
          Clear all
        </Link>
      </Button>
    </div>
  );
}
