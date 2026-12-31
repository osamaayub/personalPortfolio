// Skeleton shown while the home page streams in; mirrors the hero's layout to avoid a jump.
export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading"
      className="grid w-full animate-pulse lg:min-h-[min(88svh,50rem)] lg:grid-cols-[1.15fr_1fr] lg:pl-[max(2rem,calc(50%-34rem))]"
    >
      <div className="h-[36svh] min-h-64 bg-surface-2 lg:order-2 lg:mt-16 lg:h-auto" />
      <div className="flex flex-col justify-center gap-6 px-5 py-10 sm:px-8 lg:px-0 lg:pr-14">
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
