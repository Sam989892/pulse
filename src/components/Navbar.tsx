import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#journey' },
  { label: 'Customers', href: '#customers' },
  { label: 'Pricing', href: '#pricing' },
]

/** Floating pill nav. Slides away scrolling down, returns scrolling up. */
export default function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(latest > prev && latest > 160 && !open)
    setScrolled(latest > 24)
  })

  return (
    <motion.header
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
      className="fixed inset-x-4 top-4 z-50 mx-auto max-w-5xl"
    >
      <nav
        className={`flex items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-300 ${
          scrolled
            ? 'border-line bg-ink-2/80 shadow-2xl shadow-black/40 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
        aria-label="Main navigation"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Pulse home">
          <Logo />
          <span className="font-display text-lg font-bold tracking-tight">pulse</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-sm text-fog transition-colors duration-200 hover:bg-white/[0.06] hover:text-snow"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/signin"
            className="rounded-full px-4 py-2 text-sm text-fog transition-colors duration-200 hover:text-snow"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="cursor-pointer rounded-full bg-pulse px-5 py-2.5 font-display text-sm font-semibold text-ink transition-colors duration-200 hover:bg-pulse-2"
          >
            Start free
          </Link>
        </div>

        <button
          className="cursor-pointer rounded-lg p-2 text-snow transition-colors duration-200 hover:bg-white/[0.06] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mt-2 rounded-2xl border border-line bg-ink-2/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-[15px] text-fog transition-colors duration-200 hover:bg-white/[0.06] hover:text-snow"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-line pt-3">
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl bg-pulse px-4 py-3 text-center font-display font-semibold text-ink"
                >
                  Start free
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
