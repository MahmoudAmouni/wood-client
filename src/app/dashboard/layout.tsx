"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import * as authApi from "@/lib/api/auth.api";
import { getCurrentUser, setSession } from "@/lib/auth/session";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Spinner } from "@/components/ui/Spinner";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(getCurrentUser()?.email ?? null);
  const [isReady, setIsReady] = useState(userEmail !== null);

  useEffect(() => {
    if (userEmail !== null) {
      return;
    }

    authApi
      .refresh()
      .then((response) => {
        setSession(response.accessToken, response.user);
        setUserEmail(response.user.email);
        setIsReady(true);
      })
      .catch(() => {
        router.replace("/login");
      });
  }, [userEmail, router]);

  if (!isReady) {
    return (
      <div className="flex min-h-screen flex-1 items-center justify-center bg-cream-50 text-wood-700">
        <div className="flex flex-col items-center gap-3" style={{ animation: "var(--animate-fade-in)" }}>
          <Spinner size={28} />
          <p className="text-sm text-ink-600">Restoring your session</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-1 bg-cream-100/40">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <DashboardHeader userEmail={userEmail} />
        <main
          className="flex-1 p-6"
          style={{ animation: "var(--animate-fade-in)" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
