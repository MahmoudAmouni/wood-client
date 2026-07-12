"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Logo } from "@/components/ui/Logo";
import { useLogin } from "@/hooks/useLogin";
import { isEmail, minLength, validationMessages } from "@/lib/validation/validators";
import type { LoginInput } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const { state, login } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>();

  useEffect(() => {
    if (state.status === "success") {
      router.push("/dashboard");
    }
  }, [state.status, router]);

  return (
    <main className="relative flex min-h-screen flex-1 items-center justify-center overflow-hidden bg-espresso-950 px-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 timber-grain opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-terracotta-500/15 blur-3xl"
        style={{ animation: "var(--animate-float)" }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-espresso-600/40 blur-3xl"
        style={{ animation: "var(--animate-float)", animationDelay: "1.2s" }}
      />

      <div
        className="panel-espresso relative w-full max-w-md rounded-3xl border border-terracotta-400/15 p-8 shadow-2xl"
        style={{ animation: "var(--animate-scale-in)" }}
      >
        <Logo variant="light" size="lg" href={null} />
        <h1 className="mt-6 font-display text-2xl font-semibold text-sand-50">
          Welcome back
        </h1>
        <p className="mt-1 text-sm text-sand-400">Sign in to manage the site content.</p>

        {state.status === "error" && (
          <div
            className="mt-4 flex items-start gap-2 rounded-md border border-error-500/40 bg-error-500/15 px-3 py-2 text-sm text-terracotta-300"
            style={{ animation: "var(--animate-fade-in-down)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12 7v6M12 16.5v.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>{state.error}</span>
          </div>
        )}

        <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit((data) => login(data))}>
          <Input
            label="Email"
            tone="light"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email", {
              required: validationMessages.required,
              validate: (value) => isEmail(value) || validationMessages.email,
            })}
          />
          <Input
            label="Password"
            tone="light"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password", {
              required: validationMessages.required,
              validate: (value) => minLength(8)(value) || validationMessages.minLength(8),
            })}
          />
          <Button
            type="submit"
            variant="ember"
            isLoading={state.status === "loading"}
            className="mt-2"
          >
            {state.status === "loading" ? "Signing in" : "Sign in"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-sand-500">
          Protected area — CMS access only. Return to
          {" "}
          <a href="/" className="text-terracotta-300 hover:text-terracotta-400">the site</a>.
        </p>
      </div>
    </main>
  );
}
