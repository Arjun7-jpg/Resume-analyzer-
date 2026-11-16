import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiBell, FiDatabase, FiLogOut, FiShield } from 'react-icons/fi'
import GlassCard from '../components/GlassCard.jsx'
import { useAuth } from '../context/useAuth.js'
import { deleteResume, getResumes } from '../utils/api.js'

function Settings() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [emailUpdates, setEmailUpdates] = useState(localStorage.getItem('folio.settings.emailUpdates') === 'true')
  const [isClearing, setIsClearing] = useState(false)

  async function clearHistory() {
    if (!window.confirm('Delete every saved resume analysis from your account?')) return
    setIsClearing(true)
    try {
      const resumes = await getResumes()
      await Promise.all(resumes.map((resume) => deleteResume(resume._id)))
      toast.success('Resume history cleared.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not clear resume history.')
    } finally {
      setIsClearing(false)
    }
  }

  function toggleUpdates(event) {
    const enabled = event.target.checked
    setEmailUpdates(enabled)
    localStorage.setItem('folio.settings.emailUpdates', String(enabled))
  }

  function signOut() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="space-y-6">
      <div><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/75">Preferences</p><h1 className="font-display text-3xl font-semibold text-white">Settings</h1><p className="mt-2 text-sm text-slate-300">Manage your workspace preferences and stored analysis data.</p></div>
      <div className="grid gap-5 xl:grid-cols-2">
        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-100/15 bg-cyan-100/[0.07] text-cyan-100"><FiBell /></span><div><h2 className="text-sm font-semibold text-white">Email preferences</h2><p className="mt-1 text-xs text-slate-400">Optional product updates for {user?.email}.</p></div></div>
          <label className="mt-6 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-4"><span><span className="block text-sm font-medium text-white">Product updates</span><span className="mt-1 block text-xs text-slate-400">Receive occasional account and product news.</span></span><input className="h-5 w-5 shrink-0 accent-cyan-300" type="checkbox" checked={emailUpdates} onChange={toggleUpdates} /></label>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4"><FiShield className="mt-0.5 shrink-0 text-emerald-200" /><p className="text-xs leading-5 text-slate-300">Uploaded document files are removed after extraction. Extracted resume text and analysis details are retained with your saved report.</p></div>
        </GlassCard>
        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-100/15 bg-violet-100/[0.07] text-violet-100"><FiDatabase /></span><div><h2 className="text-sm font-semibold text-white">Data and session</h2><p className="mt-1 text-xs text-slate-400">Control saved analyses for this account.</p></div></div>
          <div className="mt-6 space-y-3"><button className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.035] p-4 text-left transition hover:bg-white/[0.07] disabled:opacity-60" type="button" onClick={clearHistory} disabled={isClearing}><span><span className="block text-sm font-medium text-white">Clear resume history</span><span className="mt-1 block text-xs text-slate-400">Permanently remove all saved analysis reports.</span></span><span className="text-xs font-semibold text-rose-200">{isClearing ? 'Clearing...' : 'Delete all'}</span></button><button className="flex w-full items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-rose-200/20 hover:bg-rose-200/[0.05] hover:text-rose-100" type="button" onClick={signOut}><FiLogOut />Sign out of folio</button></div>
        </GlassCard>
      </div>
    </div>
  )
}

export default Settings