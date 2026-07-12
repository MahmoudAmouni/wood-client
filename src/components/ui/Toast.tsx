"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ToastVariant = "success" | "error" | "info";

interface ToastMessage {
  id: number;
  text: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (text: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const variantStyles: Record<ToastVariant, { bar: string; icon: React.ReactNode; bg: string }> = {
  success: {
    bar: "bg-success-500",
    bg: "bg-cream-50 border-success-500/30",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#3f7d4a" />
        <path d="M8 12.5l2.5 2.5L16 9" stroke="#faf6f1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  error: {
    bar: "bg-error-500",
    bg: "bg-cream-50 border-error-500/30",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#b3402f" />
        <path d="M12 7v6M12 16.5v.2" stroke="#faf6f1" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  info: {
    bar: "bg-wood-500",
    bg: "bg-cream-50 border-wood-300",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#8f6636" />
        <path d="M12 10v6M12 7.5v.2" stroke="#faf6f1" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
};

let nextId = 0;
const TOAST_DURATION_MS = 4000;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((text: string, variant: ToastVariant = "success") => {
    const id = nextId++;
    setToasts((current) => [...current, { id, text, variant }]);
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, TOAST_DURATION_MS);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0">
        {toasts.map((toast) => {
          const s = variantStyles[toast.variant];
          return (
            <div
              key={toast.id}
              role="status"
              className={`pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-lg border ${s.bg} px-4 py-3 pr-4 text-sm text-ink-900 shadow-xl`}
              style={{ animation: "var(--animate-slide-in-right)" }}
            >
              <span className="mt-0.5 shrink-0">{s.icon}</span>
              <span className="flex-1 leading-snug">{toast.text}</span>
              <span
                className={`absolute bottom-0 left-0 h-0.5 ${s.bar}`}
                style={{
                  width: "100%",
                  animation: `toast-progress ${TOAST_DURATION_MS}ms linear forwards`,
                }}
              />
            </div>
          );
        })}
      </div>
      <style>{`
        @keyframes toast-progress {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        .fixed [role="status"] > span:last-child {
          transform-origin: left center;
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
