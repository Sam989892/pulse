import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

type Props = { height?: number; className?: string }

/**
 * Canvas line chart that scrolls left forever, like a live metrics feed.
 * Pure requestAnimationFrame — no chart library.
 */
export default function LiveChart({ height = 160, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let width = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = canvas.clientWidth
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // Wave made of layered sines so it looks organic, not synthetic
    const value = (x: number, t: number) =>
      height * 0.52 -
      Math.sin(x * 0.018 + t) * height * 0.16 -
      Math.sin(x * 0.041 + t * 1.7) * height * 0.08 -
      Math.sin(x * 0.0085 + t * 0.6) * height * 0.12

    const draw = (now: number) => {
      const t = reduced ? 0 : now * 0.0011
      ctx.clearRect(0, 0, width, height)

      // area fill
      const grad = ctx.createLinearGradient(0, 0, 0, height)
      grad.addColorStop(0, 'rgba(34,197,94,0.28)')
      grad.addColorStop(1, 'rgba(34,197,94,0)')
      ctx.beginPath()
      ctx.moveTo(0, height)
      for (let x = 0; x <= width; x += 3) ctx.lineTo(x, value(x, t))
      ctx.lineTo(width, height)
      ctx.closePath()
      ctx.fillStyle = grad
      ctx.fill()

      // line
      ctx.beginPath()
      for (let x = 0; x <= width; x += 3) {
        const y = value(x, t)
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.strokeStyle = '#22c55e'
      ctx.lineWidth = 2
      ctx.stroke()

      // leading dot
      const ly = value(width - 4, t)
      ctx.beginPath()
      ctx.arc(width - 4, ly, 4, 0, Math.PI * 2)
      ctx.fillStyle = '#4ade80'
      ctx.fill()
      ctx.beginPath()
      ctx.arc(width - 4, ly, 9, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(74,222,128,0.25)'
      ctx.fill()

      if (!reduced) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [height, reduced])

  return (
    <canvas
      ref={canvasRef}
      style={{ height }}
      className={`w-full ${className}`}
      role="img"
      aria-label="Live updating analytics line chart"
    />
  )
}
