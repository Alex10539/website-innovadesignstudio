// "What's included" as a compact connected timeline: across the page on wide
// screens, down the page on phones and tablets.

export default function IncludedTimeline({ steps }: { steps: string[] }) {
  return (
    <section className="border-y border-cream-300 bg-cream-100 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-heading text-xl font-bold sm:text-2xl">What&apos;s included</h2>
        <span className="mt-3 block h-1 w-10 bg-accent" aria-hidden="true" />

        <ol className="mt-7 lg:grid lg:grid-cols-6">
          {steps.map((label, i) => (
            <li key={label} className="relative flex gap-3 pb-4 last:pb-0 lg:block lg:pb-0">
              {i < steps.length - 1 && (
                <span
                  className="absolute bottom-0 left-[15px] top-8 w-0.5 bg-accent/40 lg:bottom-auto lg:left-8 lg:right-0 lg:top-[15px] lg:h-0.5 lg:w-auto"
                  aria-hidden="true"
                />
              )}
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center bg-accent font-heading text-xs font-bold text-white"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="block self-center text-sm font-bold leading-snug text-ink lg:mt-3 lg:pr-4">
                {label}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
