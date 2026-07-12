import { useCountUp } from '../hooks/useCountUp'

const stats = [
  { value: 12, suffix: 'B+', label: 'events processed monthly' },
  { value: 80, suffix: 'ms', label: 'median ingest latency' },
  { value: 4200, suffix: '+', label: 'product teams on Pulse' },
  { value: 31, suffix: '', label: 'edge regions worldwide' },
]

function Stat({ value, suffix, label }: (typeof stats)[number]) {
  const { ref, value: v } = useCountUp(value, 1700)
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
        <span ref={ref}>{Math.round(v).toLocaleString()}</span>
        <span className="text-pulse">{suffix}</span>
      </span>
      <span className="text-sm text-fog">{label}</span>
    </div>
  )
}

export default function Stats() {
  return (
    <section aria-label="Pulse by the numbers" className="border-y border-line bg-ink-2/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4">
        {stats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  )
}
