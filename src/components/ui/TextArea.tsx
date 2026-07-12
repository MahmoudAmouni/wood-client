import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, id, className = "", rows = 4, ...props }, ref) => {
    return (
      <label className="flex flex-col gap-1 text-sm">
        {label && <span className="font-medium text-ink-900">{label}</span>}
        <textarea
          ref={ref}
          id={id}
          rows={rows}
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

TextArea.displayName = "TextArea";
