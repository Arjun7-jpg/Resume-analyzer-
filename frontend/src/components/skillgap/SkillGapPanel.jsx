import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiBookOpen, FiRefreshCw, FiTarget } from 'react-icons/fi'
import { getRoadmap, getSkillGap, recomputeSkillGap, updateSkillProgress } from '../../utils/api.js'
import GlassCard from '../GlassCard.jsx'
import LearningRoadmap from './LearningRoadmap.jsx'
import SkillCard from './SkillCard.jsx'

const tabs = ['Missing Skills', 'Learning Roadmap', 'Matched Skills']
const readinessStyles = {
  'job-ready': 'border-emerald-200/20 bg-emerald-200/10 text-emerald-100',
  close: 'border-cyan-200/20 bg-cyan-200/10 text-cyan-100',
  developing: 'border-amber-200/20 bg-amber-200/10 text-amber-100',
  beginner: 'border-rose-200/20 bg-rose-200/10 text-rose-100',
}

function SkillGapPanel({ analysisId, initialData }) {
  const [data, setData] = useState(initialData || null)
  const [roadmap, setRoadmap] = useState(null)
  const [activeTab, setActiveTab] = useState(tabs[0])
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('priority')
  const [isLoading, setIsLoading] = useState(!initialData)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function loadSkillGap() {
    if (!analysisId) {
      setErrorMessage('This analysis has no saved ID. Upload a resume again to create a learning roadmap.')
      setIsLoading(false)
      return
    }
    setErrorMessage('')
    try {
      const [skillGap, roadmapData] = await Promise.all([getSkillGap(analysisId), getRoadmap(analysisId)])
      setData(skillGap)
      setRoadmap(roadmapData)
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Could not load your skill-gap analysis.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (initialData) {
      setData(initialData)
      setIsLoading(false)
    } else {
      setData(null)
      setIsLoading(true)
      loadSkillGap()
    }
  }, [analysisId, initialData])

  const skills = data?.missingSkills || []
  const categories = useMemo(() => [...new Set(skills.map((skill) => skill.category))].sort(), [skills])
  const visibleSkills = useMemo(() => {
    const filtered = skills.filter((skill) => (priorityFilter === 'all' || skill.priority === priorityFilter)
      && (categoryFilter === 'all' || skill.category === categoryFilter))
    if (sortBy === 'quickest') return filtered.sort((a, b) => a.estimatedHours - b.estimatedHours || b.priorityScore - a.priorityScore)
    if (sortBy === 'alpha') return filtered.sort((a, b) => a.name.localeCompare(b.name))
    return filtered.sort((a, b) => b.priorityScore - a.priorityScore || a.estimatedHours - b.estimatedHours)
  }, [skills, priorityFilter, categoryFilter, sortBy])
  const completedCount = skills.filter((skill) => skill.progressStatus === 'completed').length
  const hoursRemaining = skills.filter((skill) => skill.progressStatus !== 'completed').reduce((total, skill) => total + skill.estimatedHours, 0)
  const summary = data?.summary

  async function refreshAnalysis() {
    if (!analysisId) return
    setIsRefreshing(true)
    try {
      const [updated, roadmapData] = await Promise.all([recomputeSkillGap(analysisId), getRoadmap(analysisId)])
      setData(updated)
      setRoadmap(roadmapData)
      toast.success('Skill-gap analysis refreshed.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not refresh the skill-gap analysis.')
    } finally {
      setIsRefreshing(false)
    }
  }

  async function changeProgress(skillId, status) {
    const previousStatus = skills.find((skill) => skill.skillId === skillId)?.progressStatus || 'not-started'
    setData((current) => {
      if (!current) return current
      const update = (skill) => skill.skillId === skillId ? { ...skill, progressStatus: status } : skill
      return {
        ...current,
        missingSkills: current.missingSkills.map(update),
        learningPath: Object.fromEntries(Object.entries(current.learningPath).map(([key, phase]) => [key, { ...phase, skills: phase.skills.map(update) }])),
      }
    })
    try {
      await updateSkillProgress(analysisId, skillId, { status })
    } catch (error) {
      setData((current) => {
        if (!current) return current
        const revert = (skill) => skill.skillId === skillId ? { ...skill, progressStatus: previousStatus } : skill
        return {
          ...current,
          missingSkills: current.missingSkills.map(revert),
          learningPath: Object.fromEntries(Object.entries(current.learningPath).map(([key, phase]) => [key, { ...phase, skills: phase.skills.map(revert) }])),
        }
      })
      throw error
    }
  }

  if (isLoading) {
    return <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6"><div className="animate-pulse space-y-4"><div className="h-6 w-48 rounded bg-white/10" /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[0, 1, 2, 3].map((item) => <div className="h-24 rounded-xl bg-white/[0.06]" key={item} />)}</div><div className="h-40 rounded-xl bg-white/[0.06]" /></div></GlassCard>
  }

  if (errorMessage) {
    return <GlassCard className="border-white/10 bg-slate-950/20 p-8 text-center hover:bg-slate-950/20"><p className="text-sm text-rose-100">{errorMessage}</p><button className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10" type="button" onClick={loadSkillGap}>Retry</button></GlassCard>
  }

  if (!data || !summary) return null
  const closedCount = completedCount

  return (
    <div className="space-y-5">
      <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200/75">Personalized career fit</p><h2 className="mt-2 font-display text-2xl font-semibold text-white">{data.jobRole}</h2><span className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-slate-300">{data.dataSource === 'web-scraped' ? '🌐 Live market data' : '📚 Role template'}</span></div>
          <button className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.06] disabled:opacity-50" type="button" onClick={refreshAnalysis} disabled={isRefreshing}><FiRefreshCw className={isRefreshing ? 'animate-spin' : ''} />Refresh</button>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Core match', value: `${summary.matchPercentage}%` },
            { label: 'Missing skills', value: summary.totalMissing },
            { label: 'High priority', value: summary.highPriorityCount },
            { label: 'Learning time', value: `${summary.totalLearningHours}h · ${summary.estimatedWeeks}w` },
          ].map((item) => <motion.div className="rounded-xl border border-white/10 bg-white/[0.035] p-4" key={item.label} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}><p className="font-display text-2xl font-semibold text-white">{item.value}</p><p className="mt-1 text-[11px] text-slate-400">{item.label}</p></motion.div>)}
        </div>
        <p className={`mt-4 inline-flex rounded-lg border px-3 py-2 text-xs font-semibold capitalize ${readinessStyles[summary.readinessLevel] || readinessStyles.beginner}`}>Readiness: {summary.readinessLevel.replace('-', ' ')}</p>
      </GlassCard>

      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">{tabs.map((tab) => <button className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${activeTab === tab ? 'bg-cyan-200/10 text-cyan-100' : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'}`} type="button" key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>

      {activeTab === 'Missing Skills' && (
        skills.length ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {['all', 'high', 'medium', 'low'].map((priority) => <button className={`rounded-lg border px-3 py-2 text-[10px] font-semibold capitalize ${priorityFilter === priority ? 'border-cyan-200/30 bg-cyan-200/10 text-cyan-100' : 'border-white/10 text-slate-400 hover:bg-white/[0.05]'}`} type="button" key={priority} onClick={() => setPriorityFilter(priority)}>{priority === 'all' ? 'All priorities' : priority}</button>)}
              <label className="sr-only" htmlFor="skill-category">Filter by category</label><select id="skill-category" className="rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2 text-[10px] text-slate-200" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}><option value="all">All categories</option>{categories.map((category) => <option className="bg-slate-900" key={category} value={category}>{category}</option>)}</select>
              <label className="sr-only" htmlFor="skill-sort">Sort skills</label><select id="skill-sort" className="rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2 text-[10px] text-slate-200" value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="priority">Sort: Priority</option><option value="quickest">Sort: Quickest to learn</option><option value="alpha">Sort: A-Z</option></select>
            </div>
            {visibleSkills.length ? <div className="space-y-3">{visibleSkills.map((skill) => <SkillCard key={skill.skillId} skill={skill} dataSource={data.dataSource} onProgressChange={changeProgress} />)}</div> : <p className="rounded-xl border border-white/10 p-6 text-center text-xs text-slate-400">No skills match these filters.</p>}
          </div>
        ) : <div className="rounded-2xl border border-emerald-200/15 bg-emerald-200/[0.05] p-8 text-center"><FiCheckCircle className="mx-auto text-3xl text-emerald-200" /><h3 className="mt-3 text-sm font-semibold text-white">🎉 No skill gaps found!</h3><p className="mt-1 text-xs text-slate-300">Your resume matches this role well.</p></div>
      )}

      {activeTab === 'Learning Roadmap' && <LearningRoadmap learningPath={roadmap?.learningPath || data.learningPath} missingSkills={skills} onProgressChange={changeProgress} />}

      {activeTab === 'Matched Skills' && (
        <div className="space-y-5">
          <section><h3 className="mb-3 text-sm font-semibold text-white">Skills matched to this role</h3>{data.matchedSkills.length ? <div className="flex flex-wrap gap-2">{data.matchedSkills.map((skill) => <span className="rounded-lg border border-emerald-200/20 bg-emerald-200/[0.08] px-3 py-2 text-xs text-emerald-100" key={skill.name}>{skill.name}{skill.count > 1 ? ` · ${skill.count} mentions` : ''}</span>)}</div> : <p className="text-xs text-slate-400">No required skills from this role were found in your resume.</p>}</section>
          <section><h3 className="mb-3 text-sm font-semibold text-white">Bonus skills</h3>{data.bonusSkills.length ? <div className="flex flex-wrap gap-2">{data.bonusSkills.map((skill) => <span className="rounded-lg border border-cyan-200/20 bg-cyan-200/[0.06] px-3 py-2 text-xs text-cyan-100" key={skill.name}>{skill.name}</span>)}</div> : <p className="text-xs text-slate-400">No additional catalog skills were identified.</p>}</section>
        </div>
      )}

      <div className="sticky bottom-3 z-10 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/90 px-4 py-3 text-xs shadow-xl backdrop-blur"><span className="text-slate-300">{closedCount} of {skills.length} gaps closed</span><span className="inline-flex items-center gap-1.5 text-cyan-100"><FiBookOpen />{hoursRemaining} hours remaining</span></div>
    </div>
  )
}

export default SkillGapPanel
