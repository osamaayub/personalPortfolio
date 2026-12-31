// Skeleton shown while the home page streams in; mirrors the hero's layout to avoid a jump.
export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading"
      className="wrap grid animate-pulse items-center gap-8 pb-12 pt-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pt-32"
    >
      <div className="h-44 w-44 rounded-2xl bg-surface-2 lg:order-2 lg:h-[25rem] lg:w-full" />
      <div className="flex flex-col justify-center gap-6">
        <div className="h-16 w-full max-w-md rounded-md bg-surface-2" />
        <div className="h-8 w-full max-w-lg rounded-md bg-surface-2" />
        <div className="h-20 w-full max-w-lg rounded-md bg-surface-2" />
        <div className="flex gap-3">
          <div className="h-12 w-36 rounded-md bg-surface-2" />
          <div className="h-12 w-36 rounded-md bg-surface-2" />
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </main>
  );
}
