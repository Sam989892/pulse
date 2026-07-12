import { useRef, type ReactNode, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

type Props = {
  children: ReactNode
  href?: string
  to?: string
  variant?: 'primary' | 'ghost'
  className?: string
  onClick?: () => void
}

/** Button that leans toward the cursor, then springs back on leave. */
export default function MagneticButton({
  children,
  href,
  to,
  variant = 'primary',
  className = '',
  onClick,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16 })
  const sy = useSpring(y, { stiffness: 220, damping: 16 })

  const handleMove = (e: MouseEvent) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const styles =
    variant === 'primary'
      ? 'bg-pulse text-ink hover:bg-pulse-2'
      : 'border border-line bg-white/[0.03] text-snow hover:border-fog/40 hover:bg-white/[0.07]'

  const inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 font-display text-[15px] font-semibold transition-colors duration-200 ${styles} ${className}`}
    >
      {children}
    </motion.span>
  )

  // a `w-full` in className means the button should fill its row (pricing cards)
  const fill = className.includes('w-full') ? 'w-full' : ''

  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={reset} className={`inline-block ${fill}`}>
      {to ? (
        <Link to={to} onClick={onClick} className={`inline-block ${fill}`}>
          {inner}
        </Link>
      ) : href ? (
        <a href={href} onClick={onClick} className={`inline-block ${fill}`}>
          {inner}
        </a>
      ) : (
        <button onClick={onClick} className={`inline-block cursor-pointer ${fill}`}>
          {inner}
        </button>
      )}
    </div>
  )
}
