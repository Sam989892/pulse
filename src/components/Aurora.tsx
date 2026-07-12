import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Full-bleed canvas aurora: three blurred radial blobs drifting on sine
 * paths, plus a faint dot grid. Sits behind the hero content.
 */
export default function Aurora() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const blobs = [
      { c: '34,197,94', r: 0.42, ax: 0.28, ay: 0.2, sx: 0.00021, sy: 0.00017, ox: 0.3, oy: 0.35 },
      { c: '34,211,238', r: 0.36, ax: 0.24, ay: 0.18, sx: 0.00017, sy: 0.00023, ox: 0.72, oy: 0.3 },
      { c: '139,92,246', r: 0.4, ax: 0.22, ay: 0.22, sx: 0.00013, sy: 0.00019, ox: 0.5, oy: 0.75 },
    ]

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)

      // dot grid
      ctx.fillStyle = 'rgba(148,163,184,0.08)'
      const gap = 34
      for (let gx = gap / 2; gx < w; gx += gap)
        for (let gy = gap / 2; gy < h; gy += gap) {
          ctx.beginPath()
          ctx.arc(gx, gy, 1, 0, Math.PI * 2)
          ctx.fill()
        }

      const t = reduced ? 0 : now
      for (const b of blobs) {
        const x = w * b.ox + Math.sin(t * b.sx) * w * b.ax
        const y = h * b.oy + Math.cos(t * b.sy) * h * b.ay
        const radius = Math.max(w, h) * b.r
        const g = ctx.createRadialGradient(x, y, 0, x, y, radius)
        g.addColorStop(0, `rgba(${b.c},0.16)`)
        g.addColorStop(1, `rgba(${b.c},0)`)
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
