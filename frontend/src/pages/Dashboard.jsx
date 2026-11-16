import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiArrowRight, FiAward, FiClock, FiFileText, FiPlus, FiTrendingUp } from 'react-icons/fi'
import GlassCard from '../components/GlassCard.jsx'
import { useAuth } from '../context/useAuth.js'
import { getResumes } from '../utils/api.js'

function formatScore(score) {
  return `${Math.round(score || 0)}%`
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(new Date(value))
}

function Dashboard() {
  const { user } = useAuth()
  const [resumes, setResumes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [recentActivity, setRecentActivity] = useState(0)

  useEffect(() => {
    let active = true
    getResumes()
      .then((items) => {
        if (!active) return
        const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
        setRecentActivity(items.filter((resume) => new Date(resume.createdAt).getTime() >= oneWeekAgo).length)
        setResumes(items)
      })
      .catch((error) => { if (active) toast.error(error.response?.data?.message || 'Could not load resume activity.') })
      .finally(() => { if (active) setIsLoading(false) })
    return () => { active = false }
  }, [])

  const scores = resumes.map((resume) => Number(resume.matchScore) || 0)
  const average = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0
  const best = scores.length ? Math.max(...scores) : 0
  const stats = [
    { label: 'Total Resumes Analyzed', value: resumes.length, note: 'Across your account', icon: FiFileText, accent: 'text-cyan-200' },
    { label: 'Average Score', value: formatScore(average), note: 'Match across all resumes', icon: FiTrendingUp, accent: 'text-violet-200' },
    { label: 'Best Score', value: formatScore(best), note: 'Your strongest match', icon: FiAward, accent: 'text-emerald-200' },
    { label: 'Recent Activity', value: recentActivity, note: 'Analyses in the last 7 days', icon: FiClock, accent: 'text-amber-200' },
  ]

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/75">Overview</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Good to see you, {user?.name?.split(' ')[0] || 'there'}.</h1>
          <p className="mt-2 text-sm text-slate-300">Your resume activity, all in one place.</p>
        </div>
        <Link className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:shadow-violet-950/40" to="/career-path"><FiPlus />Explore a target role</Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon, accent }, index) => (
          <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
            <GlassCard className="min-h-[150px] border-white/10 bg-slate-950/20 p-5 hover:bg-white/[0.08]">
              <div className="flex items-start justify-between gap-3"><p className="text-xs font-medium text-slate-300">{label}</p><Icon className={accent} size={18} /></div>
              <p className="mt-5 font-display text-3xl font-semibold text-white">{isLoading ? '...' : value}</p>
              <p className="mt-1 text-[11px] text-slate-400">{note}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,.65fr)]">
        <GlassCard className="border-white/10 bg-slate-950/20 p-0 hover:bg-slate-950/20">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
            <div><h2 className="text-sm font-semibold text-white">Recent resumes</h2><p className="mt-1 text-xs text-slate-400">Your five latest analyses</p></div>
            <Link className="inline-flex items-center gap-1 text-xs font-medium text-cyan-200 transition hover:text-white" to="/resumes">View all<FiArrowRight /></Link>
          </div>
          {isLoading ? <div className="p-6 text-sm text-slate-400">Loading your resumes...</div> : resumes.length ? (
            <div className="divide-y divide-white/[0.07]">
              {resumes.slice(0, 5).map((resume) => (
                <Link className="flex items-center gap-3 px-5 py-4 transition hover:bg-white/[0.04] sm:px-6" key={resume._id} to="/resumes">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-slate-300"><FiFileText /></span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-white">{resume.fileName}</span><span className="mt-1 block text-[11px] text-slate-400">{resume.targetRole || 'General analysis'} <span className="px-1">/</span> {formatDate(resume.createdAt)}</span></span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs font-semibold text-cyan-100">{formatScore(resume.matchScore)}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-300"><FiFileText /></div><h3 className="mt-4 text-sm font-semibold text-white">No analyses yet</h3><p className="mt-1 text-xs text-slate-400">Explore a target role to see its required skills and learning paths.</p><Link className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-cyan-200 hover:text-white" to="/career-path"><FiPlus />Explore career paths</Link></div>
          )}
        </GlassCard>

        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-200/80">Quick action</p>
          <h2 className="mt-3 font-display text-xl font-semibold text-white">Make your next move count.</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">Compare a resume with a role and see which keywords already align.</p>
          <Link className="mt-6 flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-medium text-white transition hover:border-cyan-200/30 hover:bg-white/10" to="/career-path"><span className="inline-flex items-center gap-2"><FiPlus className="text-cyan-200" />New analysis</span><FiArrowRight className="text-slate-400" /></Link>
          {resumes.length ? (
            <>
              <div className="mt-6 flex items-end gap-1.5" aria-label="Recent resume match scores">
                {resumes.slice(0, 7).reverse().map((resume, index) => <motion.span className="flex-1 rounded-t bg-gradient-to-t from-blue-500/35 to-cyan-200/70" key={resume._id} initial={{ height: 0 }} animate={{ height: `${Math.max(14, (resume.matchScore / 100) * 74)}px` }} transition={{ delay: index * 0.05, duration: 0.4 }} />)}
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-slate-500"><span>Older</span><span>Most recent</span></div>
            </>
          ) : <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.035] p-4 text-xs text-slate-400">Score history will appear after your first analysis.</p>}
        </GlassCard>
      </div>
    </div>
  )
}

export default Dashboard
