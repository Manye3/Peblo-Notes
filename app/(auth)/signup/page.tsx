"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/lib/hooks/use-auth";
import { Sparkles, Loader2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupForm = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { signup } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    try {
      setIsLoading(true);
      await signup(data.name, data.email, data.password);
      toast.success("Account created! Welcome to Peblo Notes 🎉");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div
            className="flex items-center justify-center w-12 h-12 rounded-xl"
            style={{ background: "var(--color-accent)" }}
          >
            <Sparkles size={24} color="#fff" />
          </div>
          <h1
            className="text-3xl font-bold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Peblo Notes
          </h1>
        </div>

        {/* Form card */}
        <div
          className="rounded-2xl border p-8"
          style={{
            background: "var(--color-surface)",
            borderColor: "var(--color-border)",
          }}
        >
          <h2
            className="text-xl font-semibold mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Create your account
          </h2>
          <p
            className="text-sm mb-6"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Start organizing your thoughts with AI
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Name
              </label>
              <input
                {...register("name")}
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors"
                style={{
                  background: "var(--color-bg)",
                  borderColor: errors.name
                    ? "var(--color-danger)"
                    : "var(--color-border)",
                  color: "var(--color-text-primary)",
                }}
                onFocus={(e) => {
                  if (!errors.name)
                    e.currentTarget.style.borderColor = "var(--color-accent)";
                }}
                onBlur={(e) => {
                  if (!errors.name)
                    e.currentTarget.style.borderColor = "var(--color-border)";
                }}
              />
              {errors.name && (
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--color-danger)" }}
                >
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Email
              </label>
              <input
                {...register("email")}
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors"
                style={{
                  background: "var(--color-bg)",
                  borderColor: errors.email
                    ? "var(--color-danger)"
                    : "var(--color-border)",
                  color: "var(--color-text-primary)",
                }}
                onFocus={(e) => {
                  if (!errors.email)
                    e.currentTarget.style.borderColor = "var(--color-accent)";
                }}
                onBlur={(e) => {
                  if (!errors.email)
                    e.currentTarget.style.borderColor = "var(--color-border)";
                }}
              />
              {errors.email && (
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--color-danger)" }}
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors pr-10"
                  style={{
                    background: "var(--color-bg)",
                    borderColor: errors.password
                      ? "var(--color-danger)"
                      : "var(--color-border)",
                    color: "var(--color-text-primary)",
                  }}
                  onFocus={(e) => {
                    if (!errors.password)
                      e.currentTarget.style.borderColor = "var(--color-accent)";
                  }}
                  onBlur={(e) => {
                    if (!errors.password)
                      e.currentTarget.style.borderColor = "var(--color-border)";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--color-danger)" }}
                >
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: "var(--color-accent)" }}
              onMouseEnter={(e) => {
                if (!isLoading)
                  e.currentTarget.style.background =
                    "var(--color-accent-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--color-accent)";
              }}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <p
            className="text-sm text-center mt-6"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium transition-colors"
              style={{ color: "var(--color-accent)" }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
