import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export function OpportunityCardSkeleton() {
  return (
    <Card style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <Skeleton style={{ width: 48, height: 48, borderRadius: "50%" }} />
        <Skeleton style={{ width: 90, height: 20, borderRadius: 999 }} />
      </div>
      <Skeleton style={{ width: "55%", height: 11, borderRadius: 4, marginBottom: 8 }} />
      <Skeleton style={{ width: "80%", height: 16, borderRadius: 4, marginBottom: 8 }} />
      <Skeleton style={{ width: 70, height: 20, borderRadius: 999, marginBottom: 16 }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Skeleton style={{ width: "60%", height: 11, borderRadius: 4 }} />
        <Skeleton style={{ width: "75%", height: 11, borderRadius: 4 }} />
        <Skeleton style={{ width: "50%", height: 11, borderRadius: 4 }} />
      </div>
    </Card>
  );
}
