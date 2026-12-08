export default function Loading() {
  return (
    <div className="relative flex min-h-[80vh] flex-col overflow-hidden bg-ink px-4 text-paper sm:px-6">
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-70"
      />

      {/*
        This is transient UI, not page content, so it must not contribute
        document structure. Using <main> here produced a second <main>
        landmark, and the heading below produced a second <h1>, on every
        route — both of which leaked into the prerendered HTML and were
        visible to crawlers.

        role="status" + aria-live announces the loading state to assistive
        technology without pretending the block is the page's main content.
      */}
      <div
        role="status"
        aria-live="polite"
        className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center py-16"
      >
        <span className="label w-fit border-2 border-lime px-2 py-1.5 text-lime">
          Loading
        </span>

        <p className="mt-8 text-[clamp(2.6rem,8vw,5.6rem)] font-black uppercase leading-[0.82] tracking-[-0.05em]">
          Assembling
          <br />
          <span className="text-paper/30">the page.</span>
        </p>

        <div className="mt-8 flex w-full max-w-md gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="h-2 flex-1 border-2 border-lime bg-lime motion-safe:animate-pulse"
              style={{ animationDelay: `${i * 140}ms` }}
            />
          ))}
        </div>

        <p className="label mt-6 text-paper/40">
          Synchronizing with core.engine
        </p>
      </div>
    </div>
  );
}
