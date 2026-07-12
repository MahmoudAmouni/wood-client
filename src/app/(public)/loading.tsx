import { Skeleton } from "@/components/ui/Skeleton";

export default function HomeLoading() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="h-16 border-b border-border-subtle bg-cream-50/95" />
      <div className="relative h-[560px] overflow-hidden bg-wood-100">
        <div className="skeleton absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <Skeleton className="h-3 w-32" rounded="full" />
          <Skeleton className="mt-6 h-12 w-3/4" />
          <Skeleton className="mt-4 h-4 w-2/3" />
          <Skeleton className="mt-8 h-11 w-40" />
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6">
        <Skeleton className="h-56 w-full" rounded="lg" />
        <Skeleton className="h-56 w-full" rounded="lg" />
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <Skeleton className="h-4 w-24" rounded="full" />
        <Skeleton className="mt-4 h-8 w-2/3" />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((n) => (
            <div key={n} className="flex flex-col gap-3">
              <Skeleton className="h-48 w-full" rounded="lg" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
