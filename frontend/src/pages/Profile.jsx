import { useState } from 'react'
import toast from 'react-hot-toast'
import { FiLock, FiMail, FiUser } from 'react-icons/fi'
import GlassCard from '../components/GlassCard.jsx'
import { useAuth } from '../context/useAuth.js'

const inputClass = 'w-full rounded-xl border border-white/10 bg-slate-950/30 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-200/50 focus:ring-2 focus:ring-cyan-200/10'

function Profile() {
  const { user, updateProfile, changePassword } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)

  async function saveProfile(event) {
    event.preventDefault()
    setSavingProfile(true)
    try {
      await updateProfile(name)
      toast.success('Profile updated.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update your profile.')
    } finally {
      setSavingProfile(false)
    }
  }

  async function savePassword(event) {
    event.preventDefault()
    if (newPassword !== confirmPassword) return toast.error('Your new passwords do not match.')
    setSavingPassword(true)
    try {
      const result = await changePassword(currentPassword, newPassword)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      toast.success(result.message)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not change your password.')
    } finally {
      setSavingPassword(false)
    }
  }

  return (
    <div className="space-y-6">
      <div><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/75">Account</p><h1 className="font-display text-3xl font-semibold text-white">Profile</h1><p className="mt-2 text-sm text-slate-300">Manage your personal information and account security.</p></div>
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
          <div className="mb-6 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-100/15 bg-cyan-100/[0.07] text-cyan-100"><FiUser /></span><div><h2 className="text-sm font-semibold text-white">Personal information</h2><p className="mt-1 text-xs text-slate-400">Update your account name.</p></div></div>
          <form className="space-y-4" onSubmit={saveProfile}>
            <label className="block space-y-2" htmlFor="profile-name"><span className="text-xs font-medium text-slate-200">Full name</span><span className="relative block"><FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input className={`${inputClass} pl-10`} id="profile-name" maxLength={80} required value={name} onChange={(event) => setName(event.target.value)} /></span></label>
            <label className="block space-y-2" htmlFor="profile-email"><span className="text-xs font-medium text-slate-200">Email address</span><span className="relative block"><FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input className={`${inputClass} pl-10 opacity-70`} id="profile-email" type="email" readOnly value={user?.email || ''} /></span></label>
            <button className="rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60" type="submit" disabled={savingProfile}>{savingProfile ? 'Saving...' : 'Save changes'}</button>
          </form>
        </GlassCard>

        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
          <div className="mb-6 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-100/15 bg-violet-100/[0.07] text-violet-100"><FiLock /></span><div><h2 className="text-sm font-semibold text-white">Change password</h2><p className="mt-1 text-xs text-slate-400">Use at least 8 characters.</p></div></div>
          <form className="space-y-4" onSubmit={savePassword}>
            <label className="block space-y-2" htmlFor="current-password"><span className="text-xs font-medium text-slate-200">Current password</span><input className={inputClass} id="current-password" type="password" autoComplete="current-password" required value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} /></label>
            <label className="block space-y-2" htmlFor="new-password"><span className="text-xs font-medium text-slate-200">New password</span><input className={inputClass} id="new-password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} /></label>
            <label className="block space-y-2" htmlFor="confirm-password"><span className="text-xs font-medium text-slate-200">Confirm new password</span><input className={inputClass} id="confirm-password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} /></label>
            {confirmPassword && newPassword !== confirmPassword && <p className="text-xs text-rose-200">Passwords do not match.</p>}
            <button className="rounded-xl border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-60" type="submit" disabled={savingPassword || newPassword !== confirmPassword}>{savingPassword ? 'Updating...' : 'Update password'}</button>
          </form>
        </GlassCard>
      </div>
    </div>
  )
}

export default Profile