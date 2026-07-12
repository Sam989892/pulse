import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from './Logo'
import LiveChart from './LiveChart'

/** Two-column auth layout: form on the left, live product teaser on the right. */
export default function AuthShell({ title, sub, children }: { title: string; sub: ReactNode; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* form side */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link to="/" className="flex w-fit items-center gap-2.5" aria-label="Pulse home">
          <Logo />
          <span className="font-display text-lg font-bold tracking-tight">pulse</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12"
        >
          <h1 className="font-display text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-[15px] text-fog">{sub}</p>
          <div className="mt-8">{children}</div>
        </motion.div>

        <p className="text-xs text-fog/60">Demo app — accounts aren&apos;t real and nothing is stored.</p>
      </div>

      {/* teaser side */}
      <div className="relative hidden overflow-hidden border-l border-line bg-ink-2/40 lg:block">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(700px circle at 70% 20%, rgba(34,197,94,0.12), transparent 60%), radial-gradient(600px circle at 20% 80%, rgba(34,211,238,0.1), transparent 60%)',
          }}
        />
        <div className="relative flex h-full flex-col justify-center p-14">
          <blockquote className="max-w-md font-display text-2xl font-semibold leading-snug">
            “We found a checkout bug in 20 minutes that our old analytics had hidden for three
            weeks.”
          </blockquote>
          <p className="mt-4 text-sm text-fog">Maya Okafor — Head of Product, Brightlane</p>

          <div className="mt-12 max-w-md rounded-2xl border border-line bg-ink/70 p-5">
            <div className="mb-3 flex items-center justify-between text-xs text-fog">
              <span>Realtime traffic</span>
              <span className="inline-flex items-center gap-1.5 text-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-pulse animate-pulse-dot" /> live
              </span>
            </div>
            <LiveChart height={140} />
          </div>
        </div>
      </div>
    </div>
  )
}

export const authInput =
  'w-full rounded-xl border border-line bg-ink-2/80 px-4 py-3 text-[15px] text-snow placeholder:text-fog/50 transition-colors duration-200 hover:border-fog/30 focus:border-pulse focus:outline-none'

export const authButton =
  'flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-pulse px-7 py-3.5 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-pulse-2 disabled:cursor-wait disabled:opacity-80'
