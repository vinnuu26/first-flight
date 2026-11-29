import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, LogIn, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/login")({
  head: () =>
    publicHead(
      "Student Login",
      `Sign in to your ${BRAND.name} student account to access your dashboard, saved opportunities, and application tracker.`,
    ),
  component: Login,
});

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  // Authentication is not yet configured.
  // Replace this handler with a Supabase auth.signInWithPassword() call
  // once the Supabase project is connected.
  async function onSubmit(_data: LoginForm) {
    await new Promise((r) => setTimeout(r, 600));
    setError("root", {
      message:
        "Authentication is not configured yet. Student login will be available once the platform backend is connected.",
    });
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-mark">
            <GraduationCap size={24} strokeWidth={1.7} />
          </span>
          <span className="auth-brand-name">{BRAND.name}</span>
        </div>

        <div className="auth-heading">
          <h1>Welcome back</h1>
          <p>Sign in to access your student account</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-field">
            <Label htmlFor="login-email">Email address</Label>
            <Input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register("email")}
              aria-invalid={!!errors.email}
            />
            {errors.email && <p className="field-error">{errors.email.message}</p>}
          </div>

          <div className="form-field">
            <div className="field-label-row">
              <Label htmlFor="login-password">Password</Label>
              <a href="#" className="forgot-link" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </a>
            </div>
            <div className="password-field">
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Your password"
                autoComplete="current-password"
                {...register("password")}
                aria-invalid={!!errors.password}
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="field-error">{errors.password.message}</p>}
          </div>

          {errors.root && <div className="form-info-notice">{errors.root.message}</div>}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              "Signing in…"
            ) : (
              <>
                <LogIn size={15} />
                Sign in
              </>
            )}
          </Button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create a free account</Link>
        </p>
      </div>
    </div>
  );
}
