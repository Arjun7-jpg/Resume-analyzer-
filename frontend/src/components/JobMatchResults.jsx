import { Link } from 'react-router-dom'
import { FiActivity, FiCheck, FiCheckCircle, FiInfo } from 'react-icons/fi'

const skillStyles = {
  matched: 'border-emerald-200/20 bg-emerald-200/[0.08] text-emerald-100',
  critical: 'border-rose-200/20 bg-rose-200/[0.08] text-rose-100',
  preferred: 'border-amber-200/20 bg-amber-200/[0.08] text-amber-100',
  extra: 'border-sky-200/20 bg-sky-200/[0.08] text-sky-100',
}

const priorityStyles = {
  high: 'border-rose-200/20 bg-rose-200/10 text-rose-100',
  medium: 'border-amber-200/20 bg-amber-200/10 text-amber-100',
  low: 'border-slate-200/15 bg-white/[0.06] text-slate-300',
}

function SkillGroup({ title, skills = [], tone, emptyText, hint }) {
  return (
    <section>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-semibold text-slate-100">{title}</h3>
        {hint && <span className="text-[10px] text-slate-500">{hint}</span>}
      </div>
      {skills.length ? (
        <div className="flex flex-wrap gap-1.5">
          {skills.map((skill) => <span className={`rounded-lg border px-2.5 py-1.5 text-[10px] font-medium ${skillStyles[tone]}`} key={skill}>{skill}</span>)}
        </div>
      ) : <p className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10px] text-slate-500">{emptyText}</p>}
    </section>
  )
}

function ScoreRing({ score, label, tint }) {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score || 0)))
  const color = tint === 'violet' ? '#c4b5fd' : '#67e8f9'
  return (
    <div className="grid justify-items-center gap-2">
      <div className="grid h-32 w-32 place-items-center rounded-full p-[7px] sm:h-36 sm:w-36" style={{ background: `conic-gradient(${color} ${clampedScore * 3.6}deg, rgb(255 255 255 / 10%) 0deg)` }}>
        <div className="grid h-full w-full place-content-center rounded-full bg-[#111629] text-center shadow-inner shadow-black/30">
          <span className="font-display text-3xl font-semibold text-white">{clampedScore}<span className="text-base text-slate-400">%</span></span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-400">{label}</span>
        </div>
      </div>
      <p className="text-[10px] text-slate-500">Based on analyzed resume evidence</p>
    </div>
  )
}

function JobMatchResults({ result }) {
  const jobMatch = result.jobMatchData || {}
  const market = jobMatch.jobMarketInsights || {}
  const dataDriven = Boolean(market.dataDriven)

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0"><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200/75">Analysis complete</p><h2 className="mt-2 truncate text-sm font-semibold text-white">{result.fileName}</h2><p className="mt-1 truncate text-xs text-slate-400">{result.jobRole}</p></div>
        <div className="shrink-0 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-right"><p className="text-[9px] uppercase tracking-wide text-slate-400">Resume quality</p><p className="font-semibold text-white">{Number(result.totalScore || 0).toFixed(1)}<span className="text-[10px] font-normal text-slate-400"> / 10</span></p></div>
      </div>

      <div className="grid grid-cols-2 items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/25 p-4 sm:p-5">
        <ScoreRing score={jobMatch.overallMatchScore} label="Role match" />
        <ScoreRing score={jobMatch.atsScore} label="ATS score" tint="violet" />
      </div>

      <div className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 ${dataDriven ? 'border-emerald-200/15 bg-emerald-200/[0.05]' : 'border-amber-200/15 bg-amber-200/[0.05]'}`}>
        {dataDriven ? <FiCheckCircle className="mt-0.5 shrink-0 text-emerald-200" /> : <FiInfo className="mt-0.5 shrink-0 text-amber-200" />}
        <div><p className={`text-[11px] font-semibold ${dataDriven ? 'text-emerald-100' : 'text-amber-100'}`}>{dataDriven ? `Compared with ${market.totalJobsAnalyzed} live postings` : 'Live job data unavailable'}</p><p className="mt-1 text-[10px] leading-4 text-slate-400">Source: {market.dataSource || 'built-in role skills fallback'}. {dataDriven ? 'Requirements reflect the sampled job descriptions.' : 'Scores use the built-in role profile and may be less specific.'}</p></div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3"><div className="flex items-center gap-2 text-cyan-100"><FiActivity /><span className="text-[10px] font-semibold uppercase tracking-wide text-slate-300">Experience</span></div><p className="mt-2 text-xs font-semibold capitalize text-white">{jobMatch.experienceMatch?.status?.replaceAll('-', ' ') || 'Not assessed'}</p><p className="mt-1 text-[10px] leading-4 text-slate-400">{jobMatch.experienceMatch?.feedback}</p></div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3"><div className="flex items-center gap-2 text-violet-100"><FiCheckCircle /><span className="text-[10px] font-semibold uppercase tracking-wide text-slate-300">Education</span></div><p className="mt-2 text-xs font-semibold capitalize text-white">{jobMatch.educationMatch?.status?.replaceAll('-', ' ') || 'Not assessed'}</p><p className="mt-1 text-[10px] leading-4 text-slate-400">{jobMatch.educationMatch?.feedback}</p></div>
      </div>

      <div className="space-y-4">
        <SkillGroup title="Skills you have" skills={jobMatch.matchedSkills} tone="matched" emptyText="No required skills matched this profile yet." />
        <SkillGroup title="Critical skills missing" skills={jobMatch.missingCriticalSkills} tone="critical" hint="Add these only if accurate" emptyText="No high-frequency required skills are missing." />
        <SkillGroup title="Nice-to-have missing" skills={jobMatch.missingNiceToHave} tone="preferred" emptyText="No additional preferred skills were identified." />
        <SkillGroup title="Additional skills" skills={jobMatch.extraSkills} tone="extra" emptyText="No extra skills were detected." />
        {!!jobMatch.missingKeywords?.length && <SkillGroup title="Industry keywords to consider" skills={jobMatch.missingKeywords.slice(0, 10)} tone="preferred" emptyText="No missing keywords." />}
      </div>

      {!!jobMatch.recommendations?.length && (
        <section>
          <h3 className="mb-2 text-xs font-semibold text-white">Top recommendations</h3>
          <ol className="space-y-2">
            {jobMatch.recommendations.slice(0, 5).map((recommendation, index) => (
              <li className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.035] p-3" key={`${recommendation.priority}-${recommendation.action}`}>
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10 text-[10px] font-semibold text-white">{index + 1}</span>
                <span className="min-w-0 flex-1 text-[10px] leading-4 text-slate-300">{recommendation.action}</span>
                <span className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[9px] font-semibold uppercase ${priorityStyles[recommendation.priority] || priorityStyles.low}`}>{recommendation.priority}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="rounded-xl border border-white/10 bg-gradient-to-br from-blue-400/[0.07] to-violet-400/[0.07] p-4">
        <h3 className="text-xs font-semibold text-white">Job market insights</h3>
        <div className="mt-3 grid grid-cols-2 gap-3"><div><p className="text-[9px] uppercase tracking-wide text-slate-500">Common experience</p><p className="mt-1 text-xs text-slate-200">{market.averageExperience || 'Not commonly specified'}</p></div><div><p className="text-[9px] uppercase tracking-wide text-slate-500">Postings sampled</p><p className="mt-1 text-xs text-slate-200">{market.totalJobsAnalyzed || 0}</p></div></div>
        {!!market.topRequiredSkills?.length && <div className="mt-3"><p className="mb-1.5 text-[9px] uppercase tracking-wide text-slate-500">Most requested skills</p><p className="text-[10px] leading-5 text-slate-300">{market.topRequiredSkills.join(' / ')}</p></div>}
        {!!market.commonJobTitles?.length && <div className="mt-3"><p className="mb-1.5 text-[9px] uppercase tracking-wide text-slate-500">Sample titles</p><p className="text-[10px] leading-5 text-slate-300">{market.commonJobTitles.slice(0, 4).join(' / ')}</p></div>}
      </section>

      <details className="group rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
        <summary className="cursor-pointer list-none text-xs font-semibold text-slate-200">Resume quality rubric: {Number(result.totalScore || 0).toFixed(1)} / 10 <span className="float-right text-slate-500 transition group-open:rotate-180">⌄</span></summary>
        <div className="mt-3 max-h-64 space-y-2 overflow-y-auto">{Object.entries(result.breakdown || {}).map(([category, details]) => <section className="rounded-lg border border-white/[0.07] p-2.5" key={category}><div className="flex justify-between gap-3"><h4 className="text-[10px] font-semibold capitalize text-slate-200">{category.replace(/([A-Z])/g, ' $1')}</h4><span className="text-[10px] text-cyan-100">{details.score}/{details.maxScore}</span></div>{details.feedback.map((item) => <p className="mt-1 text-[9px] leading-4 text-slate-400" key={item}>{item}</p>)}</section>)}</div>
      </details>

      <Link className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-200 transition hover:text-white" to="/resumes">View all saved resumes<FiCheck /></Link>
    </div>
  )
}

export default JobMatchResults