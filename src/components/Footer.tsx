import Logo from './Logo'

const cols = [
  {
    title: 'Product',
    links: ['Realtime stream', 'Funnels', 'Session replay', 'Smart alerts', 'Pricing'],
  },
  {
    title: 'Developers',
    links: ['Documentation', 'API reference', 'SDKs', 'Status', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Contact', 'Press kit'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2/40">
      <div className="mx-auto max-w-6xl px-6 pt-16">
        <div className="grid gap-10 pb-14 md:grid-cols-5">
          <div className="md:col-span-2">
            <a href="#top" className="flex items-center gap-2.5" aria-label="Pulse home">
              <Logo />
              <span className="font-display text-lg font-bold tracking-tight">pulse</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fog">
              Realtime product analytics for teams that ship fast and want receipts.
            </p>
            <p className="mt-6 text-xs text-fog/60">
              Concept project — designed &amp; built by Saiyed Madni.
            </p>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-display text-sm font-semibold text-snow">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#top"
                      className="text-sm text-fog transition-colors duration-200 hover:text-snow"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line py-6 text-xs text-fog/70 sm:flex-row">
          <span>© {new Date().getFullYear()} Pulse Analytics (fictional). All rights reserved.</span>
          <span>Made with React, TypeScript &amp; Framer Motion</span>
        </div>

        {/* giant outlined wordmark */}
        <div aria-hidden="true" className="select-none overflow-hidden pb-2">
          <div className="text-outline text-center font-display text-[clamp(5rem,18vw,13rem)] font-bold leading-[0.85] tracking-tight">
            pulse
          </div>
        </div>
      </div>
    </footer>
  )
}
