import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import AuthShell, { authInput, authButton } from '../components/AuthShell'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'busy' | 'done'>('idle')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    if (password.length < 8) {
      setError('Password is at least 8 characters.')
      return
    }
    setError('')
    setStatus('busy')
    setTimeout(() => setStatus('done'), 1100)
  }

  return (
    <AuthShell
      title="Welcome back"
      sub={
        <>
          New to Pulse?{' '}
          <Link to="/signup" className="text-pulse transition-colors duration-200 hover:text-pulse-2">
            Create an account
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
            <p className="mt-4 font-display text-lg font-semibold">Signed in (pretend).</p>
            <p className="mt-1 text-sm text-fog">
              This is where the dashboard would load.{' '}
              <Link to="/" className="text-pulse hover:text-pulse-2">
                Back to home
              </Link>
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0, y: -12 }} onSubmit={submit} noValidate className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                Email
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
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <button type="button" className="cursor-pointer text-xs text-fog transition-colors duration-200 hover:text-snow">
                  Forgot password?
                </button>
              </div>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                className={authInput}
              />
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
                  Signing in…
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}
