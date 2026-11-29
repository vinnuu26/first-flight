"use client";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { opportunityTypes, validateOpportunitySearch } from "@/lib/opportunities";
import type { OpportunitySearch } from "@/lib/opportunities";

interface MobileFilterSheetProps {
  search: OpportunitySearch;
}

export function MobileFilterSheet({ search }: MobileFilterSheetProps) {
  const navigate = useNavigate();
  const [type, setType] = useState(search.type ?? "");
  const [location, setLocation] = useState(search.location ?? "");
  const [open, setOpen] = useState(false);

  const activeCount = [search.type, search.location].filter(Boolean).length;

  function apply() {
    const raw: Record<string, string> = {};
    if (search.q) raw["q"] = search.q;
    if (type) raw["type"] = type;
    if (location.trim()) raw["location"] = location.trim();
    const validated = validateOpportunitySearch(raw);
    void navigate({ to: "/opportunities", search: validated });
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" aria-label="Open filters">
          <SlidersHorizontal size={15} />
          Filters
          {activeCount > 0 && (
            <Badge variant="default" style={{ marginLeft: 4, padding: "0 6px", fontSize: 10 }}>
              {activeCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" style={{ maxHeight: "70svh", overflowY: "auto" }}>
        <SheetHeader>
          <SheetTitle>Filter opportunities</SheetTitle>
        </SheetHeader>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 20 }}>
          <div>
            <Label htmlFor="mobile-type" style={{ marginBottom: 8, display: "block" }}>
              Opportunity type
            </Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="mobile-type">
                <SelectValue placeholder="Any type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Any type</SelectItem>
                {opportunityTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="mobile-loc" style={{ marginBottom: 8, display: "block" }}>
              Location
            </Label>
            <Input
              id="mobile-loc"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Remote, Bangalore"
            />
          </div>
          <div style={{ display: "flex", gap: 8, paddingBottom: 8 }}>
            <Button style={{ flex: 1 }} onClick={apply}>
              Apply filters
            </Button>
            <SheetClose asChild>
              <Button variant="outline" style={{ flex: 1 }}>
                Cancel
              </Button>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
