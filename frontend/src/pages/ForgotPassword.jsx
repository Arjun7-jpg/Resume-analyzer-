import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiArrowLeft, FiCheckCircle, FiMail } from 'react-icons/fi'
import AuthInput from '../components/AuthInput.jsx'
import AuthLayout from '../components/AuthLayout.jsx'
import GlassCard from '../components/GlassCard.jsx'
import { useAuth } from '../context/useAuth.js'

function ForgotPassword() {
  const { requestPasswordReset } = useAuth()
  const [email, setEmail] = useState('')
  const [isSent, setIsSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      const result = await requestPasswordReset(email)
      setIsSent(true)
      toast.success(result.message)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to send a reset link right now.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <GlassCard className="auth-page-enter">
        {isSent ? (
          <div className="py-3 text-center">
            <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl border border-emerald-200/20 bg-emerald-200/10 text-emerald-200"><FiCheckCircle size={25} /></div>
            <h1 className="font-display text-2xl font-semibold text-white">Check your inbox</h1>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-300">If an account exists for <span className="font-medium text-white">{email}</span>, a reset link is on its way.</p>
            <Link className="auth-primary-button mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white" to="/login"><FiArrowLeft />Back to sign in</Link>
          </div>
        ) : (
          <>
            <Link className="mb-7 inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition hover:text-white" to="/login"><FiArrowLeft />Back to sign in</Link>
            <div className="mb-7">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-sky-200/20 bg-sky-200/10 text-sky-200"><FiMail size={21} /></div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80">Account recovery</p>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-white">Forgot your password?</h1>
              <p className="mt-2 text-sm leading-6 text-slate-300">Enter the email linked to your account and we will send a reset link.</p>
            </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <AuthInput id="forgot-email" label="Email address" icon={FiMail} type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
              <button className="auth-primary-button flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70" type="submit" disabled={isSubmitting}>
                {isSubmitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />Sending link...</> : 'Send reset link'}
              </button>
            </form>
          </>
        )}
      </GlassCard>
    </AuthLayout>
  )
}

export default ForgotPassword