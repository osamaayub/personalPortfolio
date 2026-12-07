// Pure CSS (see .tech-grid / .aurora-* in globals.css): no client JS needed for the backdrop.
// Fixed behind the whole page: a fine animated grid, a sweeping light beam and slow aurora glows.
export default function AnimatedBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="tech-grid absolute inset-0" />
      <div className="tech-beam absolute left-[18%] top-0 hidden h-40 w-px dark:block" />
      <div className="tech-beam absolute right-[22%] top-0 hidden h-56 w-px [animation-delay:3.5s] dark:block" />
      <div className="aurora-1 absolute -top-[18rem] left-1/2 h-[38rem] w-[60rem] -translate-x-1/2 transform-gpu rounded-full bg-indigo-400/15 blur-[120px] will-change-transform dark:bg-indigo-600/25" />
      <div className="aurora-2 absolute right-[-12rem] top-[30%] h-[30rem] w-[34rem] transform-gpu rounded-full bg-fuchsia-300/10 blur-[120px] will-change-transform dark:bg-fuchsia-600/[0.12]" />
      <div className="aurora-3 absolute bottom-[-10rem] left-[-12rem] h-[30rem] w-[36rem] transform-gpu rounded-full bg-violet-300/10 blur-[120px] will-change-transform dark:bg-violet-700/[0.15]" />
    </div>
  );
}
