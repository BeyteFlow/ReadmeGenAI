export default function Loading() {
  return (
    <div className="relative flex min-h-[80vh] flex-col overflow-hidden bg-ink px-4 text-paper sm:px-6">
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-70"
      />

      <main className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center py-16">
        <span className="label w-fit border-2 border-lime px-2 py-1.5 text-lime">
          Loading
        </span>

        <h1 className="mt-8 text-[clamp(2.6rem,8vw,5.6rem)] font-black uppercase leading-[0.82] tracking-[-0.05em]">
          Assembling
          <br />
          <span className="text-paper/30">the page.</span>
        </h1>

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
      </main>
    </div>
  );
}
