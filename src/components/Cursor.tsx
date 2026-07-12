import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

/** Soft glow that trails the pointer. Desktop with fine pointer only. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const reduced = useReducedMotion()
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 350, damping: 38 })
  const sy = useSpring(y, { stiffness: 350, damping: 38 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduced) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y, reduced])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-40 -ml-40 -mt-40 h-80 w-80 rounded-full opacity-40"
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(34,197,94,0.14) 0%, rgba(34,211,238,0.06) 40%, transparent 70%)',
        }}
      />
    </motion.div>
  )
}
