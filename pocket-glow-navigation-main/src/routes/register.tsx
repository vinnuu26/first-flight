import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, UserPlus, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/register")({
  head: () =>
    publicHead(
      "Create Student Account",
      `Register for a free ${BRAND.name} student account and start exploring opportunities, tracking applications, and preparing for your career.`,
    ),
  component: Register,
});

const years = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Final Year",
  "Postgraduate",
  "Alumni",
] as const;

const registerSchema = z
  .object({
    fullName: z.string().min(2, "Full name must be at least 2 characters").max(100),
    email: z.string().email("Please enter a valid email address"),
    college: z.string().min(3, "College name must be at least 3 characters").max(200),
    yearOfStudy: z.string().min(1, "Please select your year of study"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  // Authentication is not yet configured.
  // Replace this handler with a Supabase auth.signUp() call
  // once the Supabase project is connected.
  async function onSubmit(_data: RegisterForm) {
    await new Promise((r) => setTimeout(r, 600));
    setError("root", {
      message:
        "Student registration is not configured yet. The account system will be available once the platform backend is connected. Your information was not stored.",
    });
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <div className="auth-brand">
          <span className="brand-mark">
            <GraduationCap size={24} strokeWidth={1.7} />
          </span>
          <span className="auth-brand-name">{BRAND.name}</span>
        </div>

        <div className="auth-heading">
          <h1>Create your account</h1>
          <p>Free for students. No credit card needed.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-row">
            <div className="form-field">
              <Label htmlFor="reg-name">Full name</Label>
              <Input
                id="reg-name"
                placeholder="Your full name"
                autoComplete="name"
                {...register("fullName")}
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && <p className="field-error">{errors.fullName.message}</p>}
            </div>

            <div className="form-field">
              <Label htmlFor="reg-email">Email address</Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                {...register("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="field-error">{errors.email.message}</p>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <Label htmlFor="reg-college">College / University</Label>
              <Input
                id="reg-college"
                placeholder="Your institution name"
                {...register("college")}
                aria-invalid={!!errors.college}
              />
              {errors.college && <p className="field-error">{errors.college.message}</p>}
            </div>

            <div className="form-field">
              <Label htmlFor="reg-year">Year of study</Label>
              <Select
                onValueChange={(val) => setValue("yearOfStudy", val, { shouldValidate: true })}
              >
                <SelectTrigger id="reg-year" aria-invalid={!!errors.yearOfStudy}>
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((y) => (
                    <SelectItem key={y} value={y}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.yearOfStudy && <p className="field-error">{errors.yearOfStudy.message}</p>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <Label htmlFor="reg-password">Password</Label>
              <div className="password-field">
                <Input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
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

            <div className="form-field">
              <Label htmlFor="reg-confirm">Confirm password</Label>
              <div className="password-field">
                <Input
                  id="reg-confirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  {...register("confirmPassword")}
                  aria-invalid={!!errors.confirmPassword}
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  onClick={() => setShowConfirm((v) => !v)}
                >
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="field-error">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>

          {errors.root && <div className="form-info-notice">{errors.root.message}</div>}

          <p className="form-privacy-note">
            By creating an account you agree to our terms of service and privacy policy. Your
            information is kept secure and never sold.
          </p>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              "Creating account…"
            ) : (
              <>
                <UserPlus size={15} />
                Create free account
              </>
            )}
          </Button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
