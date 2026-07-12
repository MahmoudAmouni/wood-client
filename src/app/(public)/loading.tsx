export default function HomeLoading() {
  return (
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
  );
}
