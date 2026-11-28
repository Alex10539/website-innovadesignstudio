// "What's included" on the service pages: a compact numbered list, in the order
// the work happens. Keep it tight; a taller card layout was rejected as too much.

type Step = string | { label: string; optional: boolean };

export default function IncludedSteps({
  steps,
  bookingTile = false,
}: {
  steps: Step[];
  /** Adds a "Book a free consult" button after the last step, to fill out the grid. */
  bookingTile?: boolean;
}) {
  return (
    <section className="border-y border-cream-300 bg-cream-100 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-heading text-xl font-bold sm:text-2xl">What&apos;s included</h2>
        <span className="mt-3 block h-1 w-10 bg-accent" aria-hidden="true" />

        <ol className="mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const label = typeof step === "string" ? step : step.label;
            const optional = typeof step !== "string" && step.optional;
            return (
              <li key={label} className="flex items-center gap-3 border-t border-ink/10 py-3.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center bg-accent font-heading text-xs font-bold text-white"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-bold leading-snug text-ink">
                  {label}
                  {optional && (
                    <span className="ml-2 inline-block border border-accent px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase tracking-widest text-accent">
                      Optional
                    </span>
                  )}
                </span>
              </li>
            );
          })}
          {bookingTile && (
            <li className="flex items-center border-t border-ink/10 py-3.5">
              <a
                href="/contact"
                className="flex h-full min-h-10 w-full items-center justify-center bg-ink px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Book a free consult →
              </a>
            </li>
          )}
        </ol>
      </div>
    </section>
  );
}
