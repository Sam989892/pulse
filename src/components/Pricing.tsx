import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionHeading from './SectionHeading'
import MagneticButton from './MagneticButton'
import { plans } from '../lib/plans'

export default function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Pricing"
        title="Start free."
        highlight="Scale honestly."
        sub="No per-seat games, no sales call to see a number. Pay for events, nothing else."
      />

      {/* billing toggle */}
      <div className="mt-10 flex items-center justify-center gap-4">
        <span className={`text-sm transition-colors duration-200 ${yearly ? 'text-fog' : 'text-snow'}`}>
          Monthly
        </span>
        <button
          onClick={() => setYearly((v) => !v)}
          className="relative h-8 w-14 cursor-pointer rounded-full bg-ink-3 transition-colors duration-200"
          role="switch"
          aria-checked={yearly}
          aria-label="Toggle yearly billing"
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
            className={`absolute top-1 h-6 w-6 rounded-full bg-pulse ${yearly ? 'right-1' : 'left-1'}`}
          />
        </button>
        <span className={`text-sm transition-colors duration-200 ${yearly ? 'text-snow' : 'text-fog'}`}>
          Yearly <span className="ml-1 rounded-full bg-pulse/15 px-2 py-0.5 text-xs font-medium text-pulse">save ~17%</span>
        </span>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            className={`relative flex flex-col rounded-2xl border p-7 transition-colors duration-300 ${
              p.featured
                ? 'border-pulse/50 bg-gradient-to-b from-pulse/10 to-ink-2/80 shadow-[0_0_60px_-18px_rgba(34,197,94,0.45)]'
                : 'border-line bg-ink-2/60 hover:border-fog/30'
            }`}
          >
            {p.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pulse px-3 py-1 font-display text-xs font-semibold text-ink">
                Most popular
              </span>
            )}
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <p className="mt-1 text-sm text-fog">{p.blurb}</p>

            <div className="mt-6 flex items-baseline gap-1.5">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={yearly ? 'y' : 'm'}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.25 }}
                  className="font-display text-5xl font-bold tracking-tight"
                >
                  £{yearly ? p.yearly : p.monthly}
                </motion.span>
              </AnimatePresence>
              <span className="text-sm text-fog">/ month{yearly && p.monthly > 0 ? ', billed yearly' : ''}</span>
            </div>

            <ul className="mt-7 flex flex-col gap-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[15px] text-snow/90">
                  <Check size={17} className="mt-0.5 shrink-0 text-pulse" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-2">
              <MagneticButton
                to={
                  p.monthly === 0
                    ? '/signup'
                    : `/checkout?plan=${p.id}&billing=${yearly ? 'yearly' : 'monthly'}`
                }
                variant={p.featured ? 'primary' : 'ghost'}
                className="w-full"
              >
                {p.monthly === 0 ? 'Start for free' : `Choose ${p.name}`}
              </MagneticButton>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
