import { useEffect, useState } from 'react'
import { FiBookOpen, FiChevronDown, FiCopy, FiExternalLink, FiCheckCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'

const priorityStyles = {
  high: 'border-rose-200/20 bg-rose-200/10 text-rose-100',
  medium: 'border-amber-200/20 bg-amber-200/10 text-amber-100',
  low: 'border-sky-200/20 bg-sky-200/10 text-sky-100',
}

function SkillCard({ skill, dataSource, onProgressChange }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [status, setStatus] = useState(skill.progressStatus || 'not-started')
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    setStatus(skill.progressStatus || 'not-started')
  }, [skill.progressStatus])

  async function changeStatus(event) {
    const nextStatus = event.target.value
    const previousStatus = status
    setStatus(nextStatus)
    setIsUpdating(true)
    try {
      await onProgressChange(skill.skillId, nextStatus)
      toast.success('Learning progress updated.')
    } catch (error) {
      setStatus(previousStatus)
      toast.error(error.response?.data?.message || 'Could not update learning progress.')
    } finally {
      setIsUpdating(false)
    }
  }

  async function copySnippet() {
    if (!skill.resumeSnippet) return
    try {
      await navigator.clipboard.writeText(skill.resumeSnippet)
      toast.success('Resume example copied.')
    } catch {
      toast.error('Could not copy the resume example.')
    }
  }

  const isCompleted = status === 'completed'
  return (
    <article className={`rounded-2xl border p-4 transition ${isCompleted ? 'border-emerald-200/20 bg-emerald-200/[0.05]' : 'border-white/10 bg-white/[0.035]'}`}>
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-semibold text-white">{skill.name}</h4>
            <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-[10px] capitalize text-slate-300">{skill.category}</span>
            <span className={`rounded-md border px-2 py-1 text-[10px] font-semibold uppercase ${priorityStyles[skill.priority] || priorityStyles.low}`}>{skill.priority}</span>
            {isCompleted && <FiCheckCircle className="text-emerald-200" aria-label="Completed" />}
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-300">{skill.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-400">
            <span className="capitalize">{skill.difficulty}</span>
            <span>{skill.estimatedHours} learning hours</span>
            {dataSource === 'web-scraped' && <span>Found in {skill.frequency}% of job postings</span>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor={`progress-${skill.skillId}`}>Progress for {skill.name}</label>
          <select
            id={`progress-${skill.skillId}`}
            className="max-w-36 rounded-lg border border-white/10 bg-slate-950/60 px-2 py-2 text-[11px] text-slate-200 outline-none focus:border-cyan-200/50"
            value={status}
            onChange={changeStatus}
            disabled={isUpdating}
          >
            <option value="not-started">Not started</option>
            <option value="learning">Learning</option>
            <option value="completed">Completed</option>
          </select>
          <button
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:bg-white/10"
            type="button"
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? 'Hide' : 'Show'} learning resources for ${skill.name}`}
            onClick={() => setIsExpanded((current) => !current)}
          >
            {isExpanded ? <FiChevronDown className="rotate-180" /> : <FiChevronDown />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-4 border-t border-white/10 pt-4">
          {!!skill.resources?.length && <section><h5 className="mb-2 text-xs font-semibold text-white">Free learning resources</h5><ul className="space-y-2">{skill.resources.map((resource) => <li key={`${resource.provider}-${resource.url}`}><a className="inline-flex items-center gap-2 text-xs text-cyan-100 transition hover:text-white" href={resource.url} target="_blank" rel="noopener noreferrer"><FiBookOpen />{resource.title}<FiExternalLink /></a><span className="ml-2 text-[10px] text-slate-500">{resource.provider} · {resource.estimatedHours}h</span></li>)}</ul></section>}
          <section><h5 className="text-xs font-semibold text-white">Where to add it</h5><p className="mt-1 text-xs leading-5 text-slate-300">{skill.placementSuggestion}</p></section>
          {!!skill.resumeSnippet && <section className="rounded-xl border border-white/10 bg-slate-950/30 p-3"><div className="flex items-center justify-between gap-3"><h5 className="text-xs font-semibold text-white">Resume example</h5><button className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-cyan-100 hover:text-white" type="button" onClick={copySnippet}><FiCopy />Copy</button></div><p className="mt-2 text-xs leading-5 text-slate-300">{skill.resumeSnippet}</p></section>}
          {!!skill.relatedSkills?.length && <section><h5 className="mb-2 text-xs font-semibold text-white">Related skills</h5><div className="flex flex-wrap gap-2">{skill.relatedSkills.map((related) => <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-slate-300" key={related}>{related}</span>)}</div></section>}
          {!!skill.contextualTip && <p className="rounded-lg border border-cyan-200/10 bg-cyan-200/[0.04] p-3 text-xs leading-5 text-cyan-50">{skill.contextualTip}</p>}
        </div>
      )}
    </article>
  )
}

export default SkillCard
