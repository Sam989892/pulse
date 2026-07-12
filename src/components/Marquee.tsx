const companies = [
  'Northwind',
  'Acme Corp',
  'Linear*',
  'Hexagon',
  'Brightlane',
  'Fieldnote',
  'Cobalt',
  'Mainstay',
  'Quartz',
  'Driftwood',
]

/** Infinite logo strip. The list renders twice; CSS slides it -50%. */
export default function Marquee() {
  return (
    <section aria-label="Trusted by teams" className="border-y border-line bg-ink-2/40 py-10">
      <p className="mb-7 text-center font-display text-xs font-medium uppercase tracking-[0.22em] text-fog">
        Powering product teams at
      </p>
      <div className="mask-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-16 pr-16 hover:[animation-play-state:paused]">
          {[...companies, ...companies].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-xl font-semibold text-fog/60 transition-colors duration-200 hover:text-snow"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
