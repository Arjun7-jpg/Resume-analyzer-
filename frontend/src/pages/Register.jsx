import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiUser } from 'react-icons/fi'
import AuthInput from '../components/AuthInput.jsx'
import AuthLayout from '../components/AuthLayout.jsx'
import GlassCard from '../components/GlassCard.jsx'
import { useAuth } from '../context/useAuth.js'

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const strength = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ].filter(Boolean).length
  const strengthLabel = strength >= 4 ? 'Strong' : strength >= 2 ? 'Medium' : password ? 'Weak' : 'Use 8+ characters'
  const strengthColor = strength >= 4 ? 'bg-emerald-300' : strength >= 2 ? 'bg-amber-300' : 'bg-rose-400'
  const strengthText = strength >= 4 ? 'text-emerald-200' : strength >= 2 ? 'text-amber-200' : 'text-rose-200'

  async function handleSubmit(event) {
    event.preventDefault()
    if (password !== confirmPassword) return toast.error('Your passwords do not match.')
    if (!acceptTerms) return toast.error('Please accept the terms to continue.')
    setIsSubmitting(true)
    try {
      await register({ name, email, password })
      toast.success('Your account is ready.')
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to create your account. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <GlassCard className="auth-page-enter">
        <div className="mb-6">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80">Start with a clear view</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-white">Create your account</h1>
          <p className="mt-2 text-sm text-slate-300">Your career workspace, ready when you are.</p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <AuthInput id="register-name" label="Full name" icon={FiUser} autoComplete="name" placeholder="Jordan Davis" value={name} onChange={(event) => setName(event.target.value)} maxLength={80} />
          <AuthInput id="register-email" label="Email address" icon={FiMail} type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
          <div>
            <AuthInput id="register-password" label="Password" icon={FiLock} type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Create a password" value={password} onChange={(event) => setPassword(event.target.value)} maxLength={72} rightSlot={<button className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FiEyeOff size={17} /> : <FiEye size={17} />}</button>} />
            <div className="mt-2 flex items-center gap-3">
              <div className="flex flex-1 gap-1.5" aria-label={`Password strength: ${strengthLabel}`}>
                {[0, 1, 2, 3].map((segment) => <span className={`h-1 flex-1 rounded-full transition-colors ${segment < strength ? strengthColor : 'bg-white/15'}`} key={segment} />)}
              </div>
              <span className={`min-w-24 text-right text-[11px] ${strengthText}`}>{strengthLabel}</span>
            </div>
          </div>
          <AuthInput id="register-confirm-password" label="Confirm password" icon={FiLock} type="password" autoComplete="new-password" placeholder="Enter it once more" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} maxLength={72} />
          {confirmPassword && password !== confirmPassword && <p className="-mt-2 text-xs text-rose-200">Passwords do not match.</p>}
          <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-5 text-slate-300">
            <input className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/25 bg-white/10 accent-cyan-300" type="checkbox" checked={acceptTerms} onChange={(event) => setAcceptTerms(event.target.checked)} />
            <span>I agree to the Terms of Service and Privacy Policy.</span>
          </label>
          <button className="auth-primary-button group flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70" type="submit" disabled={isSubmitting || !acceptTerms || password !== confirmPassword}>
            {isSubmitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />Creating account...</> : <>Create account<FiArrowRight className="transition group-hover:translate-x-1" /></>}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-300">Already have an account? <Link className="font-semibold text-cyan-200 transition hover:text-white" to="/login">Sign in</Link></p>
      </GlassCard>
    </AuthLayout>
  )
}

export default Register