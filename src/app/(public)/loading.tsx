export default function HomeLoading() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-espresso-950">
      <div className="h-16 border-b border-sand-200/10 bg-espresso-950/90" />
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-sand-200/10 bg-espresso-800/50 p-10">
          <div className="skeleton-dark h-3 w-40 rounded-full" />
          <div className="skeleton-dark mt-6 h-14 w-3/4 rounded-lg" />
          <div className="skeleton-dark mt-3 h-14 w-2/3 rounded-lg" />
          <div className="skeleton-dark mt-8 h-4 w-full rounded" />
          <div className="skeleton-dark mt-2 h-4 w-1/2 rounded" />
          <div className="skeleton-dark mt-8 h-11 w-40 rounded-full" />
        </div>
        <div className="hidden gap-4 lg:grid lg:grid-cols-2">
          <div className="skeleton-dark h-52 rounded-3xl" />
          <div className="skeleton-dark mt-10 h-44 rounded-3xl" />
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto skeleton-dark h-8 w-64 rounded-lg" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((n) => (
            <div key={n} className="flex flex-col items-center gap-3 rounded-3xl border border-sand-200/10 bg-espresso-850/50 p-6">
              <div className="skeleton-dark h-40 w-40 rounded-2xl" />
              <div className="skeleton-dark mt-2 h-4 w-1/2 rounded" />
              <div className="skeleton-dark h-3 w-3/4 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
