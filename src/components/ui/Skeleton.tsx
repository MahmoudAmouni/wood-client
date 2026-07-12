interface SkeletonProps {
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}

const roundedMap = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export function Skeleton({ className = "h-4 w-full", rounded = "md" }: SkeletonProps) {
  return <div className={`skeleton ${roundedMap[rounded]} ${className}`} aria-hidden="true" />;
}
