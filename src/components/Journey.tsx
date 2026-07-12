import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Code2, Radar, Lightbulb, Rocket } from 'lucide-react'
import SectionHeading from './SectionHeading'

const steps = [
  {
    icon: Code2,
    step: '01',
    title: 'Paste the snippet',
    body: 'One script tag, 2KB gzipped. No config files, no build step, no agent to install. Pulse starts collecting the moment the page loads.',
    accent: 'from-pulse/20',
  },
  {
    icon: Radar,
    step: '02',
    title: 'Watch it stream',
    body: 'Your dashboard lights up in seconds. Every click, scroll and signup flows in live, with full context attached to each event.',
    accent: 'from-cyan-glow/20',
  },
  {
    icon: Lightbulb,
    step: '03',
    title: 'Find the why',
    body: 'Funnels show where users stall. Session replay shows what they actually did. Together they turn guesses into answers.',
    accent: 'from-violet-glow/20',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Ship with proof',
    body: 'Set an alert on the metric you care about, release the fix, and watch the line move. Decisions backed by data, not vibes.',
    accent: 'from-pulse/20',
  },
]

/**
 * Pinned horizontal journey: the section is 300vh tall, content sticks,
 * and vertical scroll drives the track sideways via useTransform.
 */
export default function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.12, 0.92], ['2%', '-64%'])
  const progress = useTransform(scrollYProgress, [0.12, 0.92], ['0%', '100%'])

  if (reduced) {
    // plain vertical list when motion is reduced
    return (
      <section id="journey" className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeading
          eyebrow="How it works"
          title="Live in"
          highlight="four steps."
          sub="From snippet to shipped insight in an afternoon."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {steps.map((s) => (
            <StepCard key={s.step} {...s} />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="journey" ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionHeading
            eyebrow="How it works"
            title="Live in"
            highlight="four steps."
            align="left"
          />
        </div>

        <motion.div style={{ x }} className="mt-12 flex w-max gap-6 pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          {steps.map((s) => (
            <StepCard key={s.step} {...s} />
          ))}
        </motion.div>

        {/* progress rail */}
        <div className="mx-auto mt-12 w-full max-w-6xl px-6">
          <div className="h-px w-full bg-line">
            <motion.div style={{ width: progress }} className="h-px bg-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}

function StepCard({
  icon: Icon,
  step,
  title,
  body,
  accent,
}: (typeof steps)[number]) {
  return (
    <div
      className={`relative flex h-[340px] w-[min(78vw,420px)] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-line bg-gradient-to-br ${accent} to-ink-2/80 p-7 transition-colors duration-300 hover:border-fog/30`}
    >
      <div className="flex items-start justify-between">
        <div className="rounded-xl border border-line bg-ink/70 p-3">
          <Icon size={22} className="text-pulse" />
        </div>
        <span className="font-display text-5xl font-bold text-snow/10">{step}</span>
      </div>
      <div>
        <h3 className="font-display text-2xl font-semibold">{title}</h3>
        <p className="mt-2.5 leading-relaxed text-fog">{body}</p>
      </div>
    </div>
  )
}
