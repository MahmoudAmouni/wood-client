"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { isEmail } from "@/lib/validation/validators";

const STORAGE_KEY = "wood-newsletter-dismissed";
const SHOW_AFTER_MS = 6000;

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    if (window.localStorage.getItem(STORAGE_KEY) === "1") {
      return;
    }
    const timer = window.setTimeout(() => setOpen(true), SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, "1");
    }
    setOpen(false);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }
    setError(null);
    setSubmitted(true);
    showToast("You're on the list — welcome to the workshop.", "success");
    window.setTimeout(dismiss, 900);
  };

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Join our newsletter"
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/50 p-4 backdrop-blur-sm sm:items-center"
      style={{ animation: "var(--animate-fade-in)" }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dismiss();
        }
      }}
    >
      <div
        className="panel-espresso relative w-full max-w-md overflow-hidden rounded-2xl border border-terracotta-400/15 shadow-2xl"
        style={{ animation: "var(--animate-scale-in)" }}
      >
        <div className="timber-grain h-24 bg-gradient-to-br from-espresso-600 via-espresso-700 to-terracotta-600" />
        <button
          type="button"
          aria-label="Close"
          onClick={dismiss}
          className="absolute right-3 top-3 rounded-full bg-espresso-950/70 p-1.5 text-sand-100 shadow hover:bg-espresso-950"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div className="p-6">
          <h2 className="font-display text-xl font-semibold text-sand-50">
            Join the workshop list
          </h2>
          <p className="mt-1 text-sm text-sand-400">
            Once-a-month notes on new pieces, restoration tips, and studio openings. No spam — ever.
          </p>
          <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
            <Input
              label=""
              tone="light"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={error ?? undefined}
              disabled={submitted}
            />
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={dismiss}
                className="text-xs text-sand-500 hover:text-sand-200"
              >
                Not right now
              </button>
              <Button type="submit" variant="ember" isLoading={submitted}>
                {submitted ? "Subscribing" : "Subscribe"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
