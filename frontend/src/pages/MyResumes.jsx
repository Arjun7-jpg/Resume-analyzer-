import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiCalendar, FiFileText, FiSearch, FiTrash2, FiX } from 'react-icons/fi'
import GlassCard from '../components/GlassCard.jsx'
import { deleteResume, getResumeById, getResumes } from '../utils/api.js'

function scoreDetails(score) {
  const rating = Number(score || 0) / 10
  if (rating >= 8) return { text: 'text-emerald-200', pill: 'border-emerald-200/20 bg-emerald-200/10' }
  if (rating >= 5) return { text: 'text-amber-200', pill: 'border-amber-200/20 bg-amber-200/10' }
  return { text: 'text-rose-200', pill: 'border-rose-200/20 bg-rose-200/10' }
}

function MyResumes() {
  const [resumes, setResumes] = useState([])
  const [search, setSearch] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [scoreFilter, setScoreFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    getResumes().then((items) => { if (active) setResumes(items) }).catch((error) => toast.error(error.response?.data?.message || 'Could not load saved resumes.')).finally(() => { if (active) setIsLoading(false) })
    return () => { active = false }
  }, [])

  const filteredResumes = useMemo(() => resumes.filter((resume) => {
    const text = `${resume.fileName} ${resume.targetRole || ''}`.toLowerCase()
    const rating = (Number(resume.matchScore) || 0) / 10
    const matchesSearch = text.includes(search.toLowerCase())
    const matchesDate = !dateFilter || new Date(resume.createdAt).toISOString().slice(0, 10) === dateFilter
    const matchesScore = scoreFilter === 'all' || (scoreFilter === 'high' ? rating >= 8 : scoreFilter === 'medium' ? rating >= 5 && rating < 8 : rating < 5)
    return matchesSearch && matchesDate && matchesScore
  }), [resumes, search, dateFilter, scoreFilter])

  async function openDetails(resume) {
    try {
      setSelected(await getResumeById(resume._id))
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not open this analysis.')
    }
  }

  async function removeResume(id) {
    try {
      await deleteResume(id)
      setResumes((current) => current.filter((resume) => resume._id !== id))
      if (selected?._id === id) setSelected(null)
      toast.success('Resume analysis deleted.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete this analysis.')
    }
  }

  return (
    <div className="space-y-6">
      <div><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/75">Your library</p><h1 className="font-display text-3xl font-semibold text-white">My Resumes</h1><p className="mt-2 text-sm text-slate-300">Search, review, and manage your saved analyses.</p></div>
      <GlassCard className="border-white/10 bg-slate-950/20 p-4 hover:bg-slate-950/20 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[minmax(220px,1fr)_190px_180px]">
          <label className="relative"><span className="sr-only">Search resumes</span><FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input className="w-full rounded-xl border border-white/10 bg-slate-950/30 py-2.5 pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-200/50" placeholder="Search filename or role" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <label className="relative"><span className="sr-only">Filter by date</span><FiCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input className="w-full rounded-xl border border-white/10 bg-slate-950/30 py-2.5 pl-10 pr-3 text-sm text-white outline-none [color-scheme:dark] focus:border-cyan-200/50" type="date" value={dateFilter} onChange={(event) => setDateFilter(event.target.value)} /></label>
          <label><span className="sr-only">Filter by score</span><select className="w-full rounded-xl border border-white/10 bg-slate-950/30 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-cyan-200/50" value={scoreFilter} onChange={(event) => setScoreFilter(event.target.value)}><option value="all">All scores</option><option value="high">8+ / 10</option><option value="medium">5 to 7 / 10</option><option value="low">Below 5 / 10</option></select></label>
        </div>
      </GlassCard>

      {isLoading ? <p className="py-10 text-center text-sm text-slate-400">Loading saved resumes...</p> : filteredResumes.length ? (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredResumes.map((resume, index) => {
            const score = scoreDetails(resume.matchScore)
            return (
              <motion.div key={resume._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * .04, .2) }}>
                <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:border-white/20 hover:bg-white/[0.07]">
                  <div className="flex items-start gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200"><FiFileText size={19} /></span><div className="min-w-0 flex-1"><h2 className="truncate text-sm font-semibold text-white" title={resume.fileName}>{resume.fileName}</h2><p className="mt-1 truncate text-xs text-slate-400">{resume.targetRole || 'General analysis'}</p></div><span className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${score.pill} ${score.text}`}>{(resume.matchScore / 10).toFixed(1)}<span className="font-normal"> / 10</span></span></div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4"><span className="text-xs text-slate-400">{new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(resume.createdAt))}</span><div className="flex items-center gap-2"><button className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-white/10 hover:text-white" type="button" onClick={() => openDetails(resume)}>View details</button><button className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-200/10 hover:text-rose-200" type="button" aria-label={`Delete ${resume.fileName}`} onClick={() => removeResume(resume._id)}><FiTrash2 /></button></div></div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      ) : (
        <GlassCard className="border-white/10 bg-slate-950/20 px-6 py-14 text-center hover:bg-slate-950/20"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-300"><FiFileText /></span><h2 className="mt-4 text-sm font-semibold text-white">No resumes match these filters</h2><p className="mt-1 text-xs text-slate-400">Clear a filter or analyze a new resume.</p></GlassCard>
      )}

      {selected && <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm" role="presentation" onClick={() => setSelected(null)}><motion.section className="my-6 w-full max-w-xl rounded-2xl border border-white/15 bg-[#111629]/95 p-5 shadow-2xl shadow-black/40 sm:p-7" role="dialog" aria-modal="true" aria-labelledby="resume-detail-title" initial={{ opacity: 0, scale: .97, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-cyan-200/75">Analysis detail</p><h2 id="resume-detail-title" className="mt-2 truncate font-display text-lg font-semibold text-white">{selected.fileName}</h2></div><button className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white" type="button" aria-label="Close details" onClick={() => setSelected(null)}><FiX /></button></div><p className="mt-1 text-xs text-slate-400">{selected.jobRole || 'General analysis'} / {new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(selected.createdAt))}</p><div className="mt-6 flex items-end gap-3"><span className="font-display text-4xl font-semibold text-white">{Number(selected.score || selected.matchScore / 10).toFixed(1)}/10</span><span className="pb-1 text-xs text-slate-400">resume quality</span></div><div className="mt-6 space-y-3">{Object.entries(selected.breakdown || {}).map(([category, details]) => <section className="rounded-xl border border-white/10 bg-white/[0.035] p-3" key={category}><div className="flex items-center justify-between gap-3"><h3 className="text-xs font-semibold capitalize text-slate-100">{category.replace(/([A-Z])/g, ' $1')}</h3><span className="text-[11px] font-semibold text-cyan-100">{details.score}/{details.maxScore}</span></div><ul className="mt-2 space-y-1">{details.feedback.map((item) => <li className="text-[10px] leading-4 text-slate-400" key={item}>{item}</li>)}</ul></section>)}</div>{!!selected.suggestions?.length && <section className="mt-5"><h3 className="mb-2 text-xs font-semibold text-amber-100">Next improvements</h3><ul className="space-y-1.5">{selected.suggestions.map((suggestion) => <li className="text-[11px] leading-4 text-slate-300" key={suggestion}>- {suggestion}</li>)}</ul></section>}<p className="mt-6 text-[10px] leading-5 text-slate-500">This rubric highlights resume evidence and formatting; it is not a hiring prediction.</p></motion.section></div>}
    </div>
  )
}

export default MyResumes