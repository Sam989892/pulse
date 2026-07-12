import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import AuthShell, { authInput, authButton } from '../components/AuthShell'

const strengthLabels = ['Too short', 'Weak', 'Okay', 'Good', 'Strong']
const strengthColors = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-pulse', 'bg-pulse']

function passwordStrength(p: string): number {
  if (p.length < 8) return 0
  let s = 1
  if (p.length >= 12) s++
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++
  if (/\d/.test(p) || /[^A-Za-z0-9]/.test(p)) s++
  return Math.min(s, 4)
}

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'busy' | 'done'>('idle')

  const strength = useMemo(() => passwordStrength(password), [password])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return
    if (name.trim().length < 2) return setError('Tell us your name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setError('Enter a valid email address.')
    if (strength === 0) return setError('Password needs at least 8 characters.')
    setError('')
    setStatus('busy')
    setTimeout(() => setStatus('done'), 1200)
  }

  return (
    <AuthShell
      title="Start free"
      sub={
        <>
          50k events a month, no card needed. Already have an account?{' '}
          <Link to="/signin" className="text-pulse transition-colors duration-200 hover:text-pulse-2">
            Sign in
          </Link>
        </>
      }
    >
      <AnimatePresence mode="wait">
        {status === 'done' ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-pulse/40 bg-pulse/10 p-6 text-center"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pulse/20">
              <Check className="text-pulse" />
            </span>
            <p className="mt-4 font-display text-lg font-semibold">
              Welcome aboard{name ? `, ${name.split(' ')[0]}` : ''}.
            </p>
            <p className="mt-1 text-sm text-fog">
              In the real product you&apos;d be dropping the snippet in right now.{' '}
              <Link to="/" className="text-pulse hover:text-pulse-2">
                Back to home
              </Link>
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0, y: -12 }} onSubmit={submit} noValidate className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                autoComplete="name"
                placeholder="Ada Lovelace"
                value={name}
                onChange={(e) => { setName(e.target.value); setError('') }}
                className={authInput}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                className={authInput}
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                className={authInput}
              />
              {/* strength meter */}
              <div className="mt-2.5 flex items-center gap-2" aria-live="polite">
                <div className="flex h-1.5 flex-1 gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: password ? 1 : 0.4 }}
                      className={`flex-1 rounded-full transition-colors duration-300 ${
                        strength > i ? strengthColors[strength] : 'bg-ink-3'
                      }`}
                    />
                  ))}
                </div>
                <span className="w-16 text-right text-xs text-fog">
                  {password ? strengthLabels[strength] : ''}
                </span>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-[13px] text-red-400"
                  role="alert"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <button type="submit" disabled={status !== 'idle'} className={authButton}>
              {status === 'busy' ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                  Creating account…
                </>
              ) : (
                'Create free account'
              )}
            </button>
            <p className="text-center text-xs text-fog/70">
              By signing up you agree to the imaginary terms of this demo.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}
