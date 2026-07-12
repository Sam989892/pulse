import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import MagneticButton from './MagneticButton'

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden px-6 py-32">
      {/* glow backdrop */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] opacity-60 blur-[110px]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(34,197,94,0.35), rgba(34,211,238,0.12), transparent)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <h2 className="font-display text-5xl font-bold tracking-tight text-balance sm:text-6xl">
          Your product is talking.
          <span className="block bg-gradient-to-r from-pulse to-cyan-glow bg-clip-text text-transparent">
            Start listening.
          </span>
        </h2>
        <p className="mt-5 max-w-xl text-lg text-fog">
          Free for 50k events a month. One script tag. Live data before your coffee
          goes cold.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton to="/signup">
            Start free <ArrowRight size={16} />
          </MagneticButton>
          <MagneticButton href="#pricing" variant="ghost">
            See pricing
          </MagneticButton>
        </div>
        <p className="mt-5 text-sm text-fog/70">No credit card. No sales call. No tracking cookies, ironically.</p>
      </motion.div>
    </section>
  )
}
