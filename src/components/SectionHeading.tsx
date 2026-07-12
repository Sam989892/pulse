import { motion } from 'framer-motion'

type Props = {
  eyebrow: string
  title: string
  highlight?: string
  sub?: string
  align?: 'center' | 'left'
}

/** Eyebrow chip + headline with a green highlight word, revealed on scroll. */
export default function SectionHeading({ eyebrow, title, highlight, sub, align = 'center' }: Props) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex flex-col gap-4 ${alignCls}`}>
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-display text-xs font-medium tracking-[0.18em] text-pulse uppercase"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-pulse animate-pulse-dot" />
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="max-w-3xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl"
      >
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-pulse to-cyan-glow bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="max-w-xl text-lg leading-relaxed text-fog"
        >
          {sub}
        </motion.p>
      )}
    </div>
  )
}
