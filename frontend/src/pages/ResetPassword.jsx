import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiArrowLeft, FiCheckCircle, FiLock } from 'react-icons/fi'
import AuthInput from '../components/AuthInput.jsx'
import AuthLayout from '../components/AuthLayout.jsx'
import GlassCard from '../components/GlassCard.jsx'
import { useAuth } from '../context/useAuth.js'

function ResetPassword() {
  const { token: routeToken } = useParams()
  const [searchParams] = useSearchParams()
  const { resetPassword } = useAuth()
  const token = routeToken || searchParams.get('token') || ''
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (password !== confirmPassword) return toast.error('Your passwords do not match.')
    setIsSubmitting(true)
    try {
      const result = await resetPassword(token, password)
      setIsComplete(true)
      toast.success(result.message)
    } catch (error) {
      toast.error(error.response?.data?.message || 'This reset link could not be used.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <GlassCard className="auth-page-enter">
        <Link className="mb-7 inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition hover:text-white" to="/login"><FiArrowLeft />Back to sign in</Link>
        {isComplete ? (
          <div className="py-3 text-center">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl border border-emerald-200/20 bg-emerald-200/10 text-emerald-200"><FiCheckCircle size={25} /></div>
            <h1 className="font-display text-2xl font-semibold text-white">Password updated</h1>
            <p className="mt-2 text-sm text-slate-300">Your new password is ready to use.</p>
            <Link className="auth-primary-button mt-7 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white" to="/login">Continue to sign in</Link>
          </div>
        ) : (
          <>
            <div className="mb-7">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-sky-200/20 bg-sky-200/10 text-sky-200"><FiLock size={21} /></div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80">Secure your account</p>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-white">Set a new password</h1>
              <p className="mt-2 text-sm text-slate-300">Choose a new password with at least 8 characters.</p>
            </div>
            {token ? (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <AuthInput id="reset-password" label="New password" icon={FiLock} type="password" autoComplete="new-password" placeholder="Enter a new password" value={password} onChange={(event) => setPassword(event.target.value)} maxLength={72} />
                <AuthInput id="reset-confirm-password" label="Confirm new password" icon={FiLock} type="password" autoComplete="new-password" placeholder="Enter it once more" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} maxLength={72} />
                {confirmPassword && password !== confirmPassword && <p className="-mt-3 text-xs text-rose-200">Passwords do not match.</p>}
                <button className="auth-primary-button flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70" type="submit" disabled={isSubmitting || password.length < 8 || password !== confirmPassword}>
                  {isSubmitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />Updating password...</> : 'Update password'}
                </button>
              </form>
            ) : (
              <div className="rounded-xl border border-rose-200/20 bg-rose-200/10 p-4 text-sm text-rose-100">This reset link is missing its token. <Link className="font-semibold underline" to="/forgot-password">Request another link</Link>.</div>
            )}
          </>
        )}
      </GlassCard>
    </AuthLayout>
  )
}

export default ResetPassword