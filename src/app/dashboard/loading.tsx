import { Skeleton } from "@/components/ui/Skeleton";

export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden w-56 border-r border-border-subtle bg-cream-50 p-4 md:block">
        <Skeleton className="h-6 w-28" />
        <div className="mt-6 space-y-3">
          {[0, 1, 2, 3].map((n) => (
            <Skeleton key={n} className="h-8 w-full" />
          ))}
        </div>
      </div>
      <div className="flex-1">
        <div className="h-14 border-b border-border-subtle bg-cream-50 px-6 flex items-center">
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="p-6">
          <Skeleton className="h-8 w-60" />
          <div className="mt-6 space-y-3">
            {[0, 1, 2, 3, 4].map((n) => (
              <Skeleton key={n} className="h-14 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
