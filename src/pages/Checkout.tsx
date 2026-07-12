import { useMemo, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, CreditCard, ArrowLeft, Check } from 'lucide-react'
import Logo from '../components/Logo'
import { plans, getPlan, type PlanId } from '../lib/plans'

/* ---------- helpers ---------- */

const onlyDigits = (v: string) => v.replace(/\D/g, '')

const formatCard = (v: string) =>
  onlyDigits(v)
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()

const formatExpiry = (v: string) => {
  const d = onlyDigits(v).slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

/** Luhn checksum — the classic card number sanity check. */
const luhnValid = (v: string) => {
  const d = onlyDigits(v)
  if (d.length < 13) return false
  let sum = 0
  let dbl = false
  for (let i = d.length - 1; i >= 0; i--) {
    let n = +d[i]
    if (dbl) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    dbl = !dbl
  }
  return sum % 10 === 0
}

const expiryValid = (v: string) => {
  const m = v.match(/^(\d{2})\/(\d{2})$/)
  if (!m) return false
  const month = +m[1]
  const year = 2000 + +m[2]
  if (month < 1 || month > 12) return false
  const now = new Date()
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1)
}

const emailValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

type Fields = {
  email: string
  card: string
  expiry: string
  cvc: string
  name: string
  country: string
}

const empty: Fields = { email: '', card: '', expiry: '', cvc: '', name: '', country: 'United Kingdom' }

/* ---------- field ---------- */

function Field({
  label,
  error,
  children,
  className = '',
}: {
  label: string
  error?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <span className="mb-1.5 block text-sm font-medium text-snow">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-[13px] text-red-400"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (invalid?: boolean) =>
  `w-full rounded-xl border bg-ink-2/80 px-4 py-3 text-[15px] text-snow placeholder:text-fog/50 transition-colors duration-200 focus:border-pulse focus:outline-none ${
    invalid ? 'border-red-400/60' : 'border-line hover:border-fog/30'
  }`

/* ---------- page ---------- */

export default function Checkout() {
  const [params] = useSearchParams()
  const [planId, setPlanId] = useState<PlanId>(getPlan(params.get('plan')).id)
  const [yearly, setYearly] = useState(params.get('billing') !== 'monthly')
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [status, setStatus] = useState<'idle' | 'paying' | 'done'>('idle')

  const plan = useMemo(() => getPlan(planId), [planId])
  const price = yearly ? plan.yearly : plan.monthly
  const vat = +(price * 0.2).toFixed(2)
  const total = +(price + vat).toFixed(2)

  const set =
    (key: keyof Fields, fmt?: (v: string) => string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setFields((f) => ({ ...f, [key]: fmt ? fmt(e.target.value) : e.target.value }))
      setErrors((er) => ({ ...er, [key]: undefined }))
    }

  const validate = (): boolean => {
    const er: Partial<Fields> = {}
    if (!emailValid(fields.email)) er.email = 'Enter a valid email address.'
    if (!luhnValid(fields.card)) er.card = 'This card number doesn’t look right.'
    if (!expiryValid(fields.expiry)) er.expiry = 'Use MM/YY, in the future.'
    if (onlyDigits(fields.cvc).length < 3) er.cvc = '3 or 4 digits.'
    if (fields.name.trim().length < 2) er.name = 'Enter the name on the card.'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate() || status !== 'idle') return
    setStatus('paying')
    // demo checkout: pretend to talk to a payment API
    setTimeout(() => setStatus('done'), 1600)
  }

  return (
    <div className="min-h-screen bg-ink">
      {/* slim header */}
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Pulse home">
            <Logo />
            <span className="font-display text-lg font-bold tracking-tight">pulse</span>
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-xs text-fog">
            <Lock size={13} className="text-pulse" /> Demo checkout — no real payment
          </span>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {status === 'done' ? (
          <Success key="done" plan={plan.name} total={total} yearly={yearly} email={fields.email} />
        ) : (
          <motion.main
            key="form"
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35 }}
            className="mx-auto max-w-5xl px-6 py-10"
          >
            <Link
              to="/#pricing"
              className="inline-flex items-center gap-1.5 text-sm text-fog transition-colors duration-200 hover:text-snow"
            >
              <ArrowLeft size={15} /> Back to pricing
            </Link>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Upgrade to {plan.name}
            </h1>
            <p className="mt-1.5 text-fog">30-day money-back guarantee, cancel anytime.</p>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
              {/* ----- form ----- */}
              <form onSubmit={submit} noValidate className="order-2 lg:order-1">
                {/* live card preview */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative mb-8 h-48 w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-ink-3 via-ink-2 to-ink p-5"
                >
                  <div
                    className="absolute -right-10 -top-16 h-44 w-44 rounded-full opacity-50 blur-2xl"
                    style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.5), transparent 70%)' }}
                  />
                  <div className="flex items-start justify-between">
                    <Logo size={34} />
                    <CreditCard size={22} className="text-fog" />
                  </div>
                  <p className="mt-7 font-mono text-xl tracking-[0.12em] text-snow">
                    {fields.card || '•••• •••• •••• ••••'}
                  </p>
                  <div className="mt-5 flex items-end justify-between text-sm">
                    <span className="uppercase tracking-wide text-fog">
                      {fields.name || 'YOUR NAME'}
                    </span>
                    <span className="font-mono text-fog">{fields.expiry || 'MM/YY'}</span>
                  </div>
                </motion.div>

                <div className="space-y-5">
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={fields.email}
                      onChange={set('email')}
                      aria-invalid={!!errors.email}
                      className={inputCls(!!errors.email)}
                    />
                  </Field>

                  <Field label="Card number" error={errors.card}>
                    <input
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="4242 4242 4242 4242"
                      value={fields.card}
                      onChange={set('card', formatCard)}
                      aria-invalid={!!errors.card}
                      className={`${inputCls(!!errors.card)} font-mono`}
                    />
                  </Field>

                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry" error={errors.expiry}>
                      <input
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        placeholder="MM/YY"
                        value={fields.expiry}
                        onChange={set('expiry', formatExpiry)}
                        aria-invalid={!!errors.expiry}
                        className={`${inputCls(!!errors.expiry)} font-mono`}
                      />
                    </Field>
                    <Field label="CVC" error={errors.cvc}>
                      <input
                        inputMode="numeric"
                        autoComplete="cc-csc"
                        placeholder="123"
                        value={fields.cvc}
                        onChange={set('cvc', (v) => onlyDigits(v).slice(0, 4))}
                        aria-invalid={!!errors.cvc}
                        className={`${inputCls(!!errors.cvc)} font-mono`}
                      />
                    </Field>
                  </div>

                  <Field label="Name on card" error={errors.name}>
                    <input
                      autoComplete="cc-name"
                      placeholder="Ada Lovelace"
                      value={fields.name}
                      onChange={set('name')}
                      aria-invalid={!!errors.name}
                      className={inputCls(!!errors.name)}
                    />
                  </Field>

                  <Field label="Country">
                    <select value={fields.country} onChange={set('country')} className={inputCls()}>
                      {['United Kingdom', 'United States', 'India', 'Germany', 'France', 'Australia'].map(
                        (c) => (
                          <option key={c}>{c}</option>
                        ),
                      )}
                    </select>
                  </Field>
                </div>

                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-pulse px-7 py-3.5 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-pulse-2 disabled:cursor-wait disabled:opacity-80"
                >
                  {status === 'paying' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                      Processing…
                    </>
                  ) : (
                    <>
                      <Lock size={15} /> Pay £{total.toFixed(2)} now
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-fog/70">
                  This is a portfolio demo. Nothing is charged and nothing leaves your browser.
                </p>
              </form>

              {/* ----- summary ----- */}
              <aside className="order-1 lg:order-2">
                <div className="rounded-2xl border border-line bg-ink-2/60 p-6 lg:sticky lg:top-8">
                  <h2 className="font-display text-lg font-semibold">Order summary</h2>

                  {/* plan picker */}
                  <div className="mt-4 space-y-2" role="radiogroup" aria-label="Choose plan">
                    {plans
                      .filter((p) => p.monthly > 0)
                      .map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          role="radio"
                          aria-checked={planId === p.id}
                          onClick={() => setPlanId(p.id)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors duration-200 ${
                            planId === p.id
                              ? 'border-pulse/60 bg-pulse/10'
                              : 'border-line bg-ink/40 hover:border-fog/30'
                          }`}
                        >
                          <span>
                            <span className="block font-display text-[15px] font-semibold">{p.name}</span>
                            <span className="block text-xs text-fog">{p.blurb}</span>
                          </span>
                          <span className="font-display text-lg font-bold">
                            £{yearly ? p.yearly : p.monthly}
                            <span className="text-xs font-normal text-fog">/mo</span>
                          </span>
                        </button>
                      ))}
                  </div>

                  {/* billing toggle */}
                  <button
                    type="button"
                    onClick={() => setYearly((v) => !v)}
                    className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-xl border border-line bg-ink/40 px-4 py-3 transition-colors duration-200 hover:border-fog/30"
                    role="switch"
                    aria-checked={yearly}
                  >
                    <span className="text-sm">
                      Yearly billing <span className="ml-1 rounded-full bg-pulse/15 px-2 py-0.5 text-xs font-medium text-pulse">save ~17%</span>
                    </span>
                    <span
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
                        yearly ? 'bg-pulse' : 'bg-ink-3'
                      }`}
                    >
                      <motion.span
                        layout
                        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-snow ${yearly ? 'right-0.5' : 'left-0.5'}`}
                      />
                    </span>
                  </button>

                  {/* totals */}
                  <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
                    <div className="flex justify-between text-fog">
                      <dt>
                        {plan.name}, billed {yearly ? 'yearly' : 'monthly'}
                      </dt>
                      <dd className="text-snow">£{price}/mo</dd>
                    </div>
                    <div className="flex justify-between text-fog">
                      <dt>VAT (20%)</dt>
                      <dd className="text-snow">£{vat.toFixed(2)}</dd>
                    </div>
                    <div className="flex justify-between border-t border-line pt-3 font-display text-base font-semibold">
                      <dt>Due today</dt>
                      <dd>
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={`${planId}-${yearly}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="inline-block text-pulse"
                          >
                            £{total.toFixed(2)}
                          </motion.span>
                        </AnimatePresence>
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {plan.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-fog">
                        <Check size={15} className="shrink-0 text-pulse" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- success ---------- */

function Success({
  plan,
  total,
  yearly,
  email,
}: {
  plan: string
  total: number
  yearly: boolean
  email: string
}) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center"
    >
      <motion.svg
        width="92"
        height="92"
        viewBox="0 0 92 92"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        aria-hidden="true"
      >
        <circle cx="46" cy="46" r="44" fill="rgba(34,197,94,0.12)" stroke="#22c55e" strokeWidth="2" />
        <motion.path
          d="M28 47l13 13 23-27"
          fill="none"
          stroke="#22c55e"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.25, duration: 0.55, ease: 'easeOut' }}
        />
      </motion.svg>

      <h1 className="mt-7 font-display text-3xl font-bold tracking-tight">You&apos;re on {plan}.</h1>
      <p className="mt-3 leading-relaxed text-fog">
        £{total.toFixed(2)} {yearly ? 'a month, billed yearly' : 'this month'} — a receipt is on its way to{' '}
        <span className="text-snow">{email || 'your inbox'}</span>. Your dashboard is already
        collecting events.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="cursor-pointer rounded-full bg-pulse px-7 py-3 font-display text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-pulse-2"
        >
          Back to home
        </Link>
        <Link
          to="/signin"
          className="cursor-pointer rounded-full border border-line bg-white/[0.03] px-7 py-3 font-display text-[15px] font-semibold text-snow transition-colors duration-200 hover:border-fog/40"
        >
          Go to sign in
        </Link>
      </div>
    </motion.main>
  )
}
