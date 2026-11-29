import { UserPlus, LogIn } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function AccountIntroduction({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <Button size="sm" asChild>
        <Link to="/register">
          <UserPlus size={14} />
          Register
        </Link>
      </Button>
    );
  }

  return (
    <div className="hero-auth-buttons">
      <Button size="lg" variant="outline" asChild>
        <Link to="/login">
          <LogIn size={15} />
          Sign in
        </Link>
      </Button>
      <Button size="lg" asChild>
        <Link to="/register">
          <UserPlus size={15} />
          Create account
        </Link>
      </Button>
    </div>
  );
}
