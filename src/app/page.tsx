import Link from "next/link";

const HIGHLIGHTS = [
  {
    title: "Live seat availability",
    description: "Pick the exact seat you want before you pay.",
  },
  {
    title: "Secure checkout",
    description: "Pay safely through trusted payment partners.",
  },
  {
    title: "Instant e-tickets",
    description: "Board with your digital ticket in hand.",
  },
];

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center overflow-hidden bg-brand-mist">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-260px] h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(8,127,91,0.14),rgba(8,127,91,0))]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/25 to-transparent" />
      </div>

      <section className="relative mx-auto w-full max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-dark shadow-sm shadow-brand/5">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          Bangladesh&apos;s railway, reimagined
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-6xl">
          Your next journey starts on the{" "}
          <span className="text-brand">right track</span>.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          NextRail makes booking trains across Bangladesh effortless. Compare
          routes, choose your seat, and travel with confidence from Dhaka to
          Chattogram, Sylhet, Rajshahi, and beyond.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/trains"
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 text-sm font-semibold text-white shadow-sm shadow-brand/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 sm:w-auto"
          >
            Find your train
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/routes"
            className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-slate-200 bg-white/80 px-6 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-brand/30 hover:bg-brand-soft/60 hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 sm:w-auto"
          >
            Browse routes
          </Link>
        </div>

        <dl className="mx-auto mt-14 grid w-full max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
          {HIGHLIGHTS.map((highlight) => (
            <div
              key={highlight.title}
              className="rounded-2xl border border-slate-200/70 bg-white/70 px-5 py-4 backdrop-blur-sm"
            >
              <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-brand"
                />
                {highlight.title}
              </dt>
              <dd className="mt-1.5 pl-3.5 text-sm leading-6 text-slate-500">
                {highlight.description}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
