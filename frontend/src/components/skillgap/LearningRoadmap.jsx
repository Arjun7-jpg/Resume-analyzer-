import { FiCheckCircle, FiCircle, FiExternalLink } from 'react-icons/fi'

const phaseKeys = ['phase1', 'phase2', 'phase3']

function LearningRoadmap({ learningPath, missingSkills, onProgressChange }) {
  const bySkillId = new Map(missingSkills.map((skill) => [skill.skillId, skill]))
  const completedCount = missingSkills.filter((skill) => skill.progressStatus === 'completed').length
  const completionPercent = missingSkills.length ? Math.round((completedCount / missingSkills.length) * 100) : 0

  async function markPhaseComplete(phase) {
    await Promise.all(phase.skills
      .filter((skill) => skill.progressStatus !== 'completed')
      .map((skill) => onProgressChange(skill.skillId, 'completed')))
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
        <div className="flex items-center justify-between gap-3"><h3 className="text-sm font-semibold text-white">Overall learning progress</h3><span className="text-xs text-cyan-100">{completedCount} of {missingSkills.length} skills complete</span></div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 transition-all" style={{ width: `${completionPercent}%` }} /></div>
      </section>

      <div className="relative space-y-5 before:absolute before:bottom-8 before:left-5 before:top-8 before:w-px before:bg-gradient-to-b before:from-cyan-200/40 before:via-violet-200/30 before:to-transparent">
        {phaseKeys.map((phaseKey, phaseIndex) => {
          const phase = learningPath?.[phaseKey]
          if (!phase) return null
          return (
            <section className="relative rounded-2xl border border-white/10 bg-white/[0.035] p-4 pl-14" key={phaseKey}>
              <span className="absolute left-3 top-4 grid h-6 w-6 place-items-center rounded-full border border-cyan-200/30 bg-slate-950 text-[10px] font-semibold text-cyan-100">{phaseIndex + 1}</span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><h3 className="text-sm font-semibold text-white">{phase.title}</h3><p className="mt-1 text-[11px] text-slate-400">{phase.totalHours} learning hours</p></div>
                {!!phase.skills.length && <button className="rounded-lg border border-white/10 px-3 py-2 text-[10px] font-semibold text-cyan-100 transition hover:bg-white/[0.06] disabled:opacity-50" type="button" onClick={() => markPhaseComplete(phase)} disabled={phase.skills.every((skill) => skill.progressStatus === 'completed')}>Mark phase complete</button>}
              </div>
              {phase.skills.length ? (
                <ul className="mt-4 space-y-3">{phase.skills.map((phaseSkill) => {
                  const skill = bySkillId.get(phaseSkill.skillId) || phaseSkill
                  const completed = skill.progressStatus === 'completed'
                  return (
                    <li className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-slate-950/25 p-3" key={skill.skillId}>
                      <button className={`mt-0.5 shrink-0 ${completed ? 'text-emerald-200' : 'text-slate-500 hover:text-cyan-100'}`} type="button" aria-label={`${completed ? 'Mark' : 'Complete'} ${skill.name}`} onClick={() => onProgressChange(skill.skillId, completed ? 'not-started' : 'completed')}>{completed ? <FiCheckCircle /> : <FiCircle />}</button>
                      <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h4 className={`text-xs font-semibold ${completed ? 'text-emerald-100' : 'text-white'}`}>{skill.name}</h4><span className="text-[10px] capitalize text-slate-500">{skill.difficulty} · {skill.estimatedHours}h</span></div>{skill.resources?.[0] && <a className="mt-2 inline-flex items-center gap-1.5 text-[10px] text-cyan-100 hover:text-white" href={skill.resources[0].url} target="_blank" rel="noopener noreferrer"><FiExternalLink />{skill.resources[0].title}</a>}</div>
                    </li>
                  )
                })}</ul>
              ) : <p className="mt-4 text-xs text-slate-500">No skills assigned to this phase.</p>}
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default LearningRoadmap
