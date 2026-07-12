import SectionHeading from './SectionHeading'

type Quote = { quote: string; name: string; role: string; initials: string }

const quotes: Quote[] = [
  {
    quote:
      'We found a checkout bug in 20 minutes that our old analytics had hidden for three weeks. Pulse paid for the year in one afternoon.',
    name: 'Maya Okafor',
    role: 'Head of Product, Brightlane',
    initials: 'MO',
  },
  {
    quote:
      'The realtime stream changed our standups. We ship in the morning and read the impact before lunch.',
    name: 'Daniel Reyes',
    role: 'Engineering Lead, Cobalt',
    initials: 'DR',
  },
  {
    quote:
      'Funnels finally make sense to non-analysts. Our designers use Pulse without asking anyone for SQL.',
    name: 'Priya Sharma',
    role: 'Design Director, Fieldnote',
    initials: 'PS',
  },
  {
    quote:
      'Migrated from a sampled tool and our numbers moved 14%. Turns out we were making decisions on a third of the data.',
    name: 'Tom Whitfield',
    role: 'Growth, Mainstay',
    initials: 'TW',
  },
  {
    quote:
      'Alerts are quiet until they matter. First analytics tool I haven’t muted in Slack.',
    name: 'Sofia Lindgren',
    role: 'CTO, Quartz',
    initials: 'SL',
  },
  {
    quote:
      'Setup was genuinely one script tag. I kept waiting for the catch and it never came.',
    name: 'James Park',
    role: 'Indie founder',
    initials: 'JP',
  },
]

function QuoteCard({ q }: { q: Quote }) {
  return (
    <figure className="rounded-2xl border border-line bg-ink-2/70 p-6">
      <blockquote className="text-[15px] leading-relaxed text-snow/90">
        “{q.quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pulse/30 to-cyan-glow/30 font-display text-sm font-semibold text-snow">
          {q.initials}
        </span>
        <span>
          <span className="block text-sm font-medium">{q.name}</span>
          <span className="block text-xs text-fog">{q.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

function Column({ items, dir }: { items: Quote[]; dir: 'up' | 'down' }) {
  const anim = dir === 'up' ? 'animate-scroll-up' : 'animate-scroll-down'
  return (
    <div className="mask-y h-[560px] overflow-hidden">
      <div className={`flex flex-col gap-4 ${anim} hover:[animation-play-state:paused]`}>
        {[...items, ...items].map((q, i) => (
          <QuoteCard key={`${q.name}-${i}`} q={q} />
        ))}
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="customers" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Customers"
        title="Teams stopped guessing."
        highlight="Here’s what happened."
        sub="Real workflows, real numbers, from teams who switched to Pulse."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Column items={quotes.slice(0, 2).concat(quotes.slice(4, 5))} dir="up" />
        <div className="hidden sm:block">
          <Column items={quotes.slice(2, 4).concat(quotes.slice(5, 6))} dir="down" />
        </div>
        <div className="hidden lg:block">
          <Column items={[quotes[4], quotes[0], quotes[3]]} dir="up" />
        </div>
      </div>
    </section>
  )
}
