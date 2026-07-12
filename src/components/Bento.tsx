import {
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
  type ComponentType,
} from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Zap,
  Filter,
  BellRing,
  Globe2,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import LiveChart from './LiveChart'
import { useCountUp } from '../hooks/useCountUp'

/* ---------- card shell ---------- */

function Card({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      className={`glow-card group overflow-hidden rounded-2xl border border-line bg-ink-2/60 transition-colors duration-300 hover:border-fog/30 ${className}`}
    >
      {children}
    </motion.div>
  )
}

function CardText({
  icon: Icon,
  title,
  body,
}: {
  icon: ComponentType<{ size?: number; className?: string }>
  title: string
  body: string
}) {
  return (
    <div className="relative z-[2] p-6">
      <div className="mb-3 inline-flex rounded-xl border border-line bg-ink-3/80 p-2.5">
        <Icon size={18} className="text-pulse" />
      </div>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-fog">{body}</p>
    </div>
  )
}

/* ---------- mini visualisations ---------- */

const eventLines = [
  { t: '12:04:01', e: 'page_view', m: '/pricing' },
  { t: '12:04:02', e: 'click', m: 'cta_start_free' },
  { t: '12:04:04', e: 'signup', m: 'plan=pro' },
  { t: '12:04:05', e: 'funnel_hit', m: 'step 3/4' },
  { t: '12:04:07', e: 'replay_saved', m: 'session #8412' },
  { t: '12:04:09', e: 'alert_ok', m: 'checkout latency' },
]

function EventStream() {
  const [visible, setVisible] = useState(2)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) {
      setVisible(eventLines.length)
      return
    }
    const id = setInterval(() => setVisible((v) => (v >= eventLines.length ? 2 : v + 1)), 1100)
    return () => clearInterval(id)
  }, [reduced])

  return (
    <div className="relative z-[2] mx-6 mb-6 flex-1 rounded-xl border border-line bg-ink p-4 font-mono text-[12.5px] leading-7">
      {eventLines.slice(0, visible).map((l) => (
        <motion.div
          key={l.t + l.e}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex gap-3 whitespace-nowrap"
        >
          <span className="text-fog/50">{l.t}</span>
          <span className="text-pulse">{l.e}</span>
          <span className="text-fog">{l.m}</span>
        </motion.div>
      ))}
      <span className="inline-block h-4 w-2 animate-pulse bg-pulse/80 align-middle" />
    </div>
  )
}

function Funnel() {
  const steps = [
    { label: 'Visited', pct: 100 },
    { label: 'Signed up', pct: 64 },
    { label: 'Activated', pct: 41 },
    { label: 'Upgraded', pct: 23 },
  ]
  return (
    <div className="relative z-[2] mx-6 mb-6 space-y-3">
      {steps.map((s, i) => (
        <div key={s.label}>
          <div className="mb-1 flex justify-between text-xs text-fog">
            <span>{s.label}</span>
            <span className="font-medium text-snow">{s.pct}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-ink">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${s.pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-pulse to-cyan-glow"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function AlertToggles() {
  const [on, setOn] = useState([true, false, true])
  const labels = ['Checkout latency > 2s', 'Signup drop-off spike', 'Error rate > 1%']
  return (
    <div className="relative z-[2] mx-6 mb-6 space-y-2.5">
      {labels.map((label, i) => (
        <button
          key={label}
          onClick={() => setOn((prev) => prev.map((v, j) => (j === i ? !v : v)))}
          className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-line bg-ink px-4 py-3 text-left text-sm text-fog transition-colors duration-200 hover:border-fog/30 hover:text-snow"
          aria-pressed={on[i]}
        >
          {label}
          <span
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
              on[i] ? 'bg-pulse' : 'bg-ink-3'
            }`}
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-snow ${
                on[i] ? 'right-0.5' : 'left-0.5'
              }`}
            />
          </span>
        </button>
      ))}
    </div>
  )
}

function GlobeDots() {
  const dots = [
    { x: 18, y: 38 }, { x: 27, y: 30 }, { x: 46, y: 26 }, { x: 52, y: 44 },
    { x: 64, y: 32 }, { x: 73, y: 52 }, { x: 81, y: 38 }, { x: 33, y: 58 },
    { x: 58, y: 62 }, { x: 86, y: 60 }, { x: 12, y: 55 }, { x: 70, y: 22 },
  ]
  return (
    <div className="relative z-[2] mx-6 mb-6 h-40 overflow-hidden rounded-xl border border-line bg-ink">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgba(148,163,184,0.35) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }}
      />
      {dots.map((d, i) => (
        <span key={i} className="absolute" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
          <span
            className="block h-1.5 w-1.5 rounded-full bg-pulse animate-pulse-dot"
            style={{ animationDelay: `${(i % 6) * 0.4}s` }}
          />
        </span>
      ))}
      <span className="absolute bottom-3 left-3 rounded-full bg-ink-2/90 px-2.5 py-1 text-xs text-fog">
        events from <span className="font-medium text-snow">31 regions</span>
      </span>
    </div>
  )
}

function Retention() {
  const { ref, value } = useCountUp(99.98, 1800, 2)
  return (
    <div className="relative z-[2] mx-6 mb-6 flex flex-1 items-center justify-center rounded-xl border border-line bg-ink py-6">
      <div className="text-center">
        <div className="font-display text-5xl font-bold tracking-tight">
          <span ref={ref}>{value.toFixed(2)}</span>
          <span className="text-pulse">%</span>
        </div>
        <p className="mt-1 text-sm text-fog">uptime, last 12 months</p>
      </div>
    </div>
  )
}

/* ---------- grid ---------- */

export default function Bento() {
  return (
    <section id="product" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="The product"
        title="Everything you need to"
        highlight="read the room."
        sub="Six tools, one stream of truth. Each one designed to answer a question your team asks every day."
      />

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {/* row 1 */}
        <Card className="flex flex-col md:col-span-2">
          <CardText
            icon={Zap}
            title="Realtime event stream"
            body="Events appear the second they happen. Filter by user, page or property and watch behaviour unfold live."
          />
          <EventStream />
        </Card>

        <Card className="flex flex-col" delay={0.1}>
          <CardText
            icon={Filter}
            title="Funnels"
            body="See exactly where people drop off, step by step."
          />
          <Funnel />
        </Card>

        {/* row 2 */}
        <Card className="flex flex-col" delay={0.05}>
          <CardText
            icon={BellRing}
            title="Smart alerts"
            body="Set a threshold once. Pulse pings you only when it actually matters."
          />
          <AlertToggles />
        </Card>

        <Card className="flex flex-col" delay={0.12}>
          <CardText
            icon={Globe2}
            title="Edge ingestion"
            body="Collectors in 31 regions keep latency under 80ms worldwide."
          />
          <GlobeDots />
        </Card>

        <Card className="flex flex-col" delay={0.18}>
          <CardText
            icon={ShieldCheck}
            title="Built to stay up"
            body="Your dashboard is the last thing that should go down."
          />
          <Retention />
        </Card>

        {/* row 3 */}
        <Card className="flex flex-col md:col-span-3" delay={0.08}>
          <div className="grid items-center md:grid-cols-2">
            <CardText
              icon={TerminalSquare}
              title="One snippet, every signal"
              body="Drop a 2KB script on your site and Pulse starts listening: pageviews, clicks, scroll depth, custom events. Typed SDKs for React, Vue and plain JS when you want more control."
            />
            <div className="relative z-[2] p-6 pt-0 md:pt-6">
              <LiveChart height={170} />
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
