import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className = "", ...props }, ref) => {
    return (
      <label className="flex flex-col gap-1 text-sm">
        {label && <span className="font-medium text-ink-900">{label}</span>}
        <input
          ref={ref}
          id={id}
          className={`rounded-md border px-3 py-2 text-ink-900 outline-none transition-colors focus:border-wood-500 ${
            error ? "border-error-500" : "border-border-subtle"
          } ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-error-500">{error}</span>}
      </label>
    );
  },
);

Input.displayName = "Input";
