import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi'
import AuthInput from '../components/AuthInput.jsx'
import AuthLayout from '../components/AuthLayout.jsx'
import GlassCard from '../components/GlassCard.jsx'
import { useAuth } from '../context/useAuth.js'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await login({ email, password }, rememberMe)
      toast.success('Welcome back.')
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to sign in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <GlassCard className="auth-page-enter">
        <div className="mb-7">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80">Your workspace awaits</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-white">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-300">Sign in to continue where you left off.</p>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <AuthInput id="login-email" label="Email address" icon={FiMail} type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
          <AuthInput
            id="login-password"
            label="Password"
            icon={FiLock}
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            rightSlot={<button className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FiEyeOff size={17} /> : <FiEye size={17} />}</button>}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-2 text-slate-300">
              <input className="h-4 w-4 rounded border-white/25 bg-white/10 accent-cyan-300" type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
              Remember me
            </label>
            <Link className="font-medium text-cyan-200 transition hover:text-white" to="/forgot-password">Forgot password?</Link>
          </div>
          <button className="auth-primary-button group mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:shadow-cyan-950/40 disabled:cursor-wait disabled:opacity-70" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />Signing in...</> : <>Sign in<FiArrowRight className="transition group-hover:translate-x-1" /></>}
          </button>
        </form>
        <p className="mt-7 text-center text-sm text-slate-300">New to folio? <Link className="font-semibold text-cyan-200 transition hover:text-white" to="/register">Create an account</Link></p>
      </GlassCard>
    </AuthLayout>
  )
}

export default Login