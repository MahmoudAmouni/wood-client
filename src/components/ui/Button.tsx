import { ButtonHTMLAttributes, forwardRef } from "react";
import { Spinner } from "./Spinner";

type Variant = "primary" | "secondary" | "danger" | "ghost" | "ember";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  isLoading?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-wood-700 text-cream-50 hover:bg-wood-800 disabled:bg-wood-300 shadow-sm hover:shadow",
  secondary:
    "bg-transparent text-wood-700 border border-wood-300 hover:bg-wood-50 disabled:text-wood-300 disabled:border-wood-100",
  danger: "bg-error-500 text-cream-50 hover:bg-red-800 disabled:bg-red-200 shadow-sm",
  ghost: "bg-transparent text-ink-600 hover:bg-cream-100",
  ember:
    "bg-ember-500 text-cream-50 hover:bg-ember-600 disabled:bg-wood-200 shadow-md hover:shadow-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", isLoading = false, className = "", type = "button", disabled, children, ...props },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={`group relative inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100 ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {isLoading && <Spinner size={16} />}
        <span>{children}</span>
      </button>
    );
  },
);

Button.displayName = "Button";
