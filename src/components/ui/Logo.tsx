import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  withWordmark?: boolean;
  className?: string;
  href?: string | null;
}

const sizeMap: Record<NonNullable<LogoProps["size"]>, { mark: number; text: string }> = {
  sm: { mark: 24, text: "text-base" },
  md: { mark: 32, text: "text-xl" },
  lg: { mark: 44, text: "text-3xl" },
};

export function Logo({
  variant = "dark",
  size = "md",
  withWordmark = true,
  className = "",
  href = "/",
}: LogoProps) {
  const { mark, text } = sizeMap[size];
  const primary = variant === "dark" ? "#573e21" : "#faf6f1";
  const accent = variant === "dark" ? "#c1602c" : "#dcbb8d";
  const wordmarkColor = variant === "dark" ? "text-wood-800" : "text-cream-50";

  const inner = (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width={mark}
        height={mark}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-500 group-hover:rotate-[8deg]"
      >
        <defs>
          <linearGradient id="wc-grain" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={primary} />
            <stop offset="1" stopColor={accent} />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="40" height="40" rx="10" fill="url(#wc-grain)" />
        <g stroke={variant === "dark" ? "#f2e9dd" : "#573e21"} strokeWidth="1.4" strokeLinecap="round" opacity="0.85">
          <path d="M22 12c-4 2.4-4 6.4 0 8.8s4 6.4 0 8.8" fill="none" />
          <path d="M22 14.5c-2.8 1.8-2.8 4.6 0 6.4s2.8 4.6 0 6.4" fill="none" />
          <circle cx="22" cy="22" r="2.2" fill={variant === "dark" ? "#f2e9dd" : "#573e21"} stroke="none" />
        </g>
      </svg>
      {withWordmark && (
        <span className={`font-display font-semibold ${text} ${wordmarkColor}`}>
          Wood <span className="text-ember-500">&amp;</span> Co
        </span>
      )}
    </span>
  );

  if (href === null) {
    return inner;
  }

  return (
    <Link href={href} className="group inline-flex items-center focus:outline-none">
      {inner}
    </Link>
  );
}
