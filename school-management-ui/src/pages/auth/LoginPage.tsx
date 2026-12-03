import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, GraduationCap, Loader2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { ROLES, ROLE_LABELS, SCHOOL } from '../../utils/constants'
import type { Role } from '../../types'

const subtitles: Record<Role, string> = {
  admin: 'Sign in to manage the school.',
  teacher: 'Sign in to view your classes and timetable.',
  student: 'Sign in to view your subjects and results.',
  parent: 'Sign in to follow your son’s progress.',
  staff: 'Sign in to view notices and department details.',
}

export default function LoginPage() {
  const { role: roleParam } = useParams()
  const { user, login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const role = roleParam as Role
  if (!ROLES.includes(role)) return <Navigate to="/" replace />
  if (user) return <Navigate to={`/${user.role}`} replace />

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    setLoading(true)
    try {
      // TODO: replace with your real API call, e.g.
      //   const res = await yourLoginApi(email, password)
      //   check that the returned role matches `role`, otherwise setError(...)
      login(email, role)
      navigate(`/${role}`, { replace: true })
    } catch {
      setError('Login failed. Please check your details and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left: school panel (hidden on small screens) */}
      <aside className="relative hidden flex-col justify-between bg-brand-600 p-10 text-white lg:flex">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-accent bg-white/10 text-accent">
            <GraduationCap size={22} />
          </span>
          <span className="text-base font-semibold">{SCHOOL}</span>
        </Link>

        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-accent">School Portal</p>
          <h2 className="mt-3 max-w-sm text-3xl font-bold leading-tight">
            Welcome back, {ROLE_LABELS[role].toLowerCase()}.
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-slate-200">
            Access your records, updates and school information in one place.
          </p>
        </div>

        <p className="text-xs text-slate-300">© {new Date().getFullYear()} {SCHOOL}</p>
      </aside>

      {/* Right: form */}
      <main className="flex flex-col justify-center bg-white px-6 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Link to="/" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted hover:text-brand-600">
            <ArrowLeft size={15} /> Back to home
          </Link>

          {/* Compact school name for small screens */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-accent bg-brand-600 text-accent">
              <GraduationCap size={20} />
            </span>
            <span className="text-[15px] font-semibold text-brand-700">{SCHOOL}</span>
          </div>

          <h1 className="text-2xl font-semibold text-brand-700">{ROLE_LABELS[role]} Login</h1>
          <div className="mt-1 h-0.5 w-12 bg-accent" />
          <p className="mt-4 text-[15px] text-muted">{subtitles[role]}</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {error && (
              <div className="rounded border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded border border-slate-300 px-3 py-2.5 text-[15px] outline-none
                           placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded border border-slate-300 px-3 py-2.5 pr-10 text-[15px] outline-none
                             placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-0 grid w-10 place-items-center text-slate-500 hover:text-slate-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded bg-brand-600 py-2.5 text-[15px]
                         font-medium text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading && <Loader2 size={17} className="animate-spin" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {/* Switch portal */}
          <div className="mt-8 border-t border-slate-200 pt-5">
            <p className="text-sm text-muted">Not a {ROLE_LABELS[role].toLowerCase()}? Sign in as:</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {ROLES.filter((r) => r !== role).map((r) => (
                <Link key={r} to={`/login/${r}`} className="text-sm font-medium text-brand-600 hover:underline">
                  {ROLE_LABELS[r]}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}