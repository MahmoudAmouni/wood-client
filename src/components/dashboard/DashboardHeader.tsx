"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import * as authApi from "@/lib/api/auth.api";
import { clearSession } from "@/lib/auth/session";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

interface DashboardHeaderProps {
  userEmail: string | null;
}

export function DashboardHeader({ userEmail }: DashboardHeaderProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await authApi.logout();
    } finally {
      clearSession();
      router.push("/login");
    }
  }

  const initials = userEmail
    ? userEmail.slice(0, 2).toUpperCase()
    : "WC";

  return (
    <header
      className="flex items-center justify-between border-b border-border-subtle bg-cream-50 px-6 py-3"
      style={{ animation: "var(--animate-fade-in-down)" }}
    >
      <div>
        <span className="block text-xs uppercase tracking-widest text-ink-400">Content studio</span>
        <span className="font-display text-lg font-semibold text-wood-800">Dashboard</span>
      </div>
      <div className="flex items-center gap-4 text-sm text-ink-600">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-1 rounded-md border border-border-subtle px-3 py-1.5 text-xs font-medium text-ink-600 transition hover:border-wood-300 hover:text-wood-700 sm:inline-flex"
        >
          View site
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M14 5h5v5M20 4L10 14M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <span className="hidden items-center gap-2 sm:inline-flex">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-wood-700 text-xs font-semibold text-cream-50">
            {initials}
          </span>
          <span className="hidden sm:inline">{userEmail}</span>
        </span>
        <Button variant="ghost" onClick={() => setConfirmOpen(true)} disabled={isLoggingOut}>
          Log out
        </Button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Log out of the CMS?"
        description="You'll be returned to the login screen."
        confirmLabel="Log out"
        cancelLabel="Stay"
        isConfirming={isLoggingOut}
        onConfirm={handleLogout}
        onCancel={() => setConfirmOpen(false)}
      />
    </header>
  );
}
