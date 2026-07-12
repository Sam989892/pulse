import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Play, Activity, Users, MousePointerClick, Bell } from 'lucide-react'
import Aurora from './Aurora'
import MagneticButton from './MagneticButton'
import LiveChart from './LiveChart'

const headline = ['Analytics', 'that', 'feels']
const wordAnim: Variants = {
  hidden: { opacity: 0, y: 40, rotate: 4 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { delay: 0.35 + i * 0.09, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mockY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const mockRotate = useTransform(scrollYProgress, [0, 1], [0, 4])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-40 pb-24 sm:pt-48">
      <Aurora />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div style={{ opacity: fade }}>
        {/* announcement chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <a
            href="#product"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white/[0.04] py-1.5 pl-2 pr-4 text-sm text-fog transition-colors duration-200 hover:border-pulse/40 hover:text-snow"
          >
            <span className="rounded-full bg-pulse/15 px-2.5 py-0.5 font-display text-xs font-semibold text-pulse">
              New
            </span>
            Session replay is here
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        {/* headline */}
        <h1 className="text-center font-display text-[clamp(2.8rem,8vw,5.6rem)] font-bold leading-[1.02] tracking-tight">
          <span className="sr-only">Analytics that feels alive</span>
          <span aria-hidden="true" className="block overflow-hidden pb-1">
            {headline.map((w, i) => (
              <motion.span
                key={w}
                custom={i}
                variants={wordAnim}
                initial="hidden"
                animate="show"
                className="mr-[0.24em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-2">
            <motion.span
              custom={3}
              variants={wordAnim}
              initial="hidden"
              animate="show"
              className="inline-block bg-gradient-to-r from-pulse via-pulse-2 to-cyan-glow bg-clip-text text-transparent"
            >
              alive.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-fog"
        >
          Pulse streams every click, scroll and signal to your dashboard the moment it
          happens. No sampling, no day-old reports, no SQL required.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton to="/signup">
            Start free <ArrowRight size={16} />
          </MagneticButton>
          <MagneticButton href="#journey" variant="ghost">
            <Play size={15} className="text-pulse" /> Watch the demo
          </MagneticButton>
        </motion.div>
        </motion.div>

        {/* dashboard mockup */}
        <motion.div
          style={{ y: mockY, rotateX: mockRotate }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-20 max-w-4xl [perspective:1200px]"
        >
          <div className="absolute -inset-x-8 -top-10 h-44 rounded-[50%] bg-pulse/20 blur-[90px]" />
          <div className="relative rounded-2xl border border-line bg-ink-2/90 p-2 shadow-2xl shadow-black/60 backdrop-blur">
            {/* window chrome */}
            <div className="flex items-center gap-1.5 px-3 py-2.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-4 hidden rounded-md bg-white/[0.04] px-3 py-1 text-xs text-fog sm:block">
                app.pulse.dev/dashboard
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-pulse/10 px-2.5 py-1 text-xs font-medium text-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-pulse animate-pulse-dot" /> live
              </span>
            </div>

            <div className="grid gap-2 rounded-xl bg-ink p-2 sm:grid-cols-3">
              {[
                { icon: Users, label: 'Active now', value: '4,213', delta: '+12.4%' },
                { icon: MousePointerClick, label: 'Events / min', value: '38.2k', delta: '+3.1%' },
                { icon: Bell, label: 'Alerts firing', value: '2', delta: 'resolved 5' },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-line bg-ink-2/60 p-4">
                  <div className="flex items-center gap-2 text-xs text-fog">
                    <s.icon size={14} className="text-pulse" /> {s.label}
                  </div>
                  <div className="mt-2 flex items-end justify-between">
                    <span className="font-display text-2xl font-bold">{s.value}</span>
                    <span className="text-xs font-medium text-pulse">{s.delta}</span>
                  </div>
                </div>
              ))}
              <div className="rounded-lg border border-line bg-ink-2/60 p-4 sm:col-span-3">
                <div className="mb-2 flex items-center justify-between text-xs text-fog">
                  <span className="inline-flex items-center gap-2">
                    <Activity size={14} className="text-pulse" /> Realtime traffic
                  </span>
                  <span>last 60s</span>
                </div>
                <LiveChart height={150} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
