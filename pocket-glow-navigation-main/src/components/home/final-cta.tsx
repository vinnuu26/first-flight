import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function FinalCta() {
  return (
    <section
      style={{
        paddingBlock: "72px",
        background: "var(--background)",
        textAlign: "center",
      }}
    >
      <div className="shell-width">
        <h2 className="text-h2">Your next opportunity is waiting.</h2>
        <p
          className="text-lead text-muted-foreground"
          style={{ marginTop: 16, marginBottom: 32, maxWidth: 480, marginInline: "auto" }}
        >
          Browse demonstrations and prepare for the listings that follow.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <Button size="lg" asChild>
            <Link to="/opportunities" search={{}}>
              Explore opportunities
            </Link>
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" variant="ink">
                Create account
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create your free account</DialogTitle>
                <DialogDescription>
                  Student registration is not configured yet. The account system will be available
                  once the platform backend is connected.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
