import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin green bar across the top showing reading progress. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-pulse via-cyan-glow to-violet-glow"
      aria-hidden="true"
    />
  )
}
