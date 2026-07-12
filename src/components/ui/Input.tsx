import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  // "light" recolours the label + field for use on the dark public/login theme.
  tone?: "dark" | "light";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className = "", tone = "dark", ...props }, ref) => {
    const isLight = tone === "light";
    const labelColor = isLight ? "text-sand-200" : "text-ink-900";
    const fieldColor = isLight
      ? "bg-espresso-850/70 text-sand-100 placeholder:text-sand-500"
      : "text-ink-900";
    const borderColor = error
      ? "border-error-500"
      : isLight
        ? "border-sand-200/20 focus:border-terracotta-400/60"
        : "border-border-subtle focus:border-wood-500";
    return (
      <label className="flex flex-col gap-1 text-sm">
        {label && <span className={`font-medium ${labelColor}`}>{label}</span>}
        <input
          ref={ref}
          id={id}
          className={`rounded-md border px-3 py-2 outline-none transition-colors ${fieldColor} ${borderColor} ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-error-500">{error}</span>}
      </label>
    );
  },
);

Input.displayName = "Input";
