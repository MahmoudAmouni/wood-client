import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string | null;
}

// The exact "BIO CWT" mark from the Figma file (icon + wordmark drawn as one
// vector), exported as two fixed-color SVGs since the raster <img> can't be
// recolored with currentColor. "dark" = terracotta-brown for light surfaces,
// "light" = sand for the dark public theme.
const sizeMap: Record<NonNullable<LogoProps["size"]>, { width: number; height: number }> = {
  sm: { width: 76, height: 32 },
  md: { width: 98, height: 42 },
  lg: { width: 130, height: 55 },
};

export function Logo({ variant = "dark", size = "md", className = "", href = "/" }: LogoProps) {
  const { width, height } = sizeMap[size];
  const src = variant === "dark" ? "/figma/logo-brown.svg" : "/figma/logo-sand.svg";

  const inner = (
    <Image
      src={src}
      alt="BIO CWT"
      width={width}
      height={height}
      className={`transition-opacity duration-300 group-hover:opacity-80 ${className}`}
      priority
    />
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
