import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiBookOpen, FiCheckCircle, FiFileText, FiTarget, FiTrash2, FiUploadCloud } from 'react-icons/fi'
import GlassCard from '../components/GlassCard.jsx'
import { analyzeRoleRequirements, fetchCategories, fetchRoles } from '../services/jobApi.js'

function SkillList({ title, skills, tone, emptyMessage }) {
  const color = tone === 'primary'
    ? 'border-cyan-200/20 bg-cyan-200/[0.08] text-cyan-100'
    : 'border-violet-200/20 bg-violet-200/[0.08] text-violet-100'

  return (
    <section>
      <h3 className="mb-3 text-sm font-semibold text-white">{title}</h3>
      {skills.length ? <div className="flex flex-wrap gap-2">{skills.map((skill) => <span className={`rounded-lg border px-3 py-2 text-xs font-medium ${color}`} key={skill}>{skill}</span>)}</div> : <p className="text-xs text-slate-400">{emptyMessage}</p>}
    </section>
  )
}

const acceptedMimeTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

function CareerPathAnalyzer() {
  const inputRef = useRef(null)
  const [categories, setCategories] = useState([])
  const [roles, setRoles] = useState([])
  const [category, setCategory] = useState('')
  const [roleId, setRoleId] = useState('')
  const [file, setFile] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isLoadingCategories, setIsLoadingCategories] = useState(true)
  const [isLoadingRoles, setIsLoadingRoles] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [requirements, setRequirements] = useState(null)

  useEffect(() => {
    let active = true
    fetchCategories()
      .then((items) => { if (active) setCategories(items) })
      .catch((error) => toast.error(error.response?.data?.message || 'Could not load job categories.'))
      .finally(() => { if (active) setIsLoadingCategories(false) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!category) return undefined
    let active = true
    fetchRoles(category)
      .then((items) => { if (active) setRoles(items) })
      .catch((error) => toast.error(error.response?.data?.message || 'Could not load roles for this category.'))
      .finally(() => { if (active) setIsLoadingRoles(false) })
    return () => { active = false }
  }, [category])

  function chooseFile(nextFile) {
    if (!nextFile) return
    const extensionAllowed = /\.(pdf|docx)$/i.test(nextFile.name)
    const typeAllowed = acceptedMimeTypes.has(nextFile.type) || !nextFile.type
    if (!extensionAllowed || !typeAllowed) {
      toast.error('Invalid file type. Upload a PDF or DOCX resume.')
      return
    }
    if (nextFile.size > 5 * 1024 * 1024) {
      toast.error('Resume must be 5 MB or smaller.')
      return
    }
    setFile(nextFile)
    setRequirements(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!category) return toast.error('Select a job category.')
    if (!roleId) return toast.error('Select a job role.')
    setIsSubmitting(true)
    try {
      const response = await analyzeRoleRequirements(roleId, file)
      setRequirements(response.requirements)
      toast.success(file ? 'Your career path analysis is ready.' : 'Role requirements are ready.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load role requirements.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/75">Career planning</p>
        <h1 className="font-display text-3xl font-semibold text-white">Career Path Analyzer</h1>
        <p className="mt-2 text-sm text-slate-300">Choose a target role and optionally upload your resume to see your skill gaps, match score, and learning recommendations.</p>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(340px,.7fr)_minmax(0,1.3fr)]">
        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-7">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <label className="block space-y-2" htmlFor="job-category"><span className="text-sm font-medium text-white">Job category</span><select id="job-category" className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-3.5 py-3 text-sm text-white outline-none focus:border-cyan-200/50" value={category} onChange={(event) => { const nextCategory = event.target.value; setRoles([]); setRoleId(''); setIsLoadingRoles(Boolean(nextCategory)); setCategory(nextCategory); setRequirements(null) }} disabled={isLoadingCategories}><option value="">{isLoadingCategories ? 'Loading categories...' : 'Select a category'}</option>{categories.map((item) => <option className="bg-slate-900" value={item} key={item}>{item}</option>)}</select></label>
              <label className="block space-y-2" htmlFor="job-role"><span className="text-sm font-medium text-white">Target job role</span><select id="job-role" className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-3.5 py-3 text-sm text-white outline-none focus:border-cyan-200/50 disabled:opacity-50" value={roleId} onChange={(event) => { setRoleId(event.target.value); setRequirements(null) }} disabled={!category || isLoadingRoles}><option value="">{isLoadingRoles ? 'Loading roles...' : 'Select a role'}</option>{roles.map((role) => <option className="bg-slate-900" value={role.roleId} key={role.roleId}>{role.title}</option>)}</select></label>
            </div>
            <div>
              <div className="mb-3 flex items-center justify-between gap-3"><label className="text-sm font-medium text-white" htmlFor="career-resume">Resume <span className="font-normal text-slate-400">(optional)</span></label><span className="text-[11px] text-slate-400">PDF or DOCX / 5 MB max</span></div>
              <input ref={inputRef} className="sr-only" id="career-resume" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => chooseFile(event.target.files?.[0])} />
              <motion.div
                className={`flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-5 text-center transition ${isDragging ? 'border-cyan-200/70 bg-cyan-200/[0.08]' : 'border-white/20 bg-white/[0.035] hover:border-white/40 hover:bg-white/[0.06]'}`}
                animate={{ scale: isDragging ? 1.01 : 1 }}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click() }}
                onDragOver={(event) => { event.preventDefault(); setIsDragging(true) }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => { event.preventDefault(); setIsDragging(false); chooseFile(event.dataTransfer.files?.[0]) }}
                role="button"
                tabIndex={0}
              >
                {file ? (
                  <div className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-slate-950/30 p-3 text-left">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-300/10 text-rose-200"><FiFileText size={20} /></span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-white">{file.name}</span><span className="mt-1 block text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB / Ready to analyze</span></span>
                    <button className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-rose-200" type="button" aria-label="Remove resume" onClick={(event) => { event.stopPropagation(); setFile(null); setRequirements(null); if (inputRef.current) inputRef.current.value = '' }}><FiTrash2 /></button>
                  </div>
                ) : <><span className="mb-3 grid h-11 w-11 place-items-center rounded-2xl border border-cyan-100/15 bg-cyan-100/[0.07] text-cyan-100"><FiUploadCloud size={21} /></span><span className="text-sm font-semibold text-white">Drop a resume here</span><span className="mt-1 text-xs text-slate-400">or <span className="font-semibold text-cyan-200">browse files</span></span><span className="mt-3 text-[11px] text-slate-500">Upload to get a personalized score, skill gaps, and courses.</span></>}
              </motion.div>
            </div>
            <div className="rounded-xl border border-cyan-200/15 bg-cyan-200/[0.04] p-4 text-xs leading-5 text-slate-300"><FiCheckCircle className="mr-2 inline text-cyan-100" />Without a resume, you can still explore general requirements for the selected role.</div>
            <button className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:shadow-violet-950/40 disabled:cursor-wait disabled:opacity-60" type="submit" disabled={isSubmitting || !roleId}>{isSubmitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />Analyzing...</> : <><FiTarget />{file ? 'Analyze My Career Fit' : 'View Role Requirements'}</>}</button>
          </form>
        </GlassCard>

        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
          {requirements ? (
            <motion.div className="space-y-7" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"><div className="flex items-start justify-between gap-4"><div><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200/75">{requirements.category}</p><h2 className="mt-2 font-display text-2xl font-semibold text-white">{requirements.roleTitle}</h2><p className="mt-2 text-xs leading-5 text-slate-300">{requirements.summaryFeedback || 'These are the most relevant skills and learning paths for your selected target role.'}</p>{requirements.fileName && <p className="mt-2 truncate text-[11px] text-slate-400">Based on {requirements.fileName}</p>}</div>{typeof requirements.matchScore === 'number' && <div className="shrink-0 rounded-xl border border-cyan-200/20 bg-cyan-200/[0.08] px-4 py-3 text-center"><p className="font-display text-2xl font-semibold text-white">{requirements.matchScore}%</p><p className="text-[10px] text-cyan-100">Core skill match</p></div>}</div></div>
              {typeof requirements.matchScore === 'number' ? (
                <div className="grid gap-6 md:grid-cols-2">
                  <SkillList title="Skills found in your resume" skills={requirements.matchedSkills} tone="primary" emptyMessage="No core skills from this role were identified in your resume." />
                  <SkillList title="Missing core skills" skills={requirements.missingCriticalSkills} tone="secondary" emptyMessage="Your resume covers all core skills for this role." />
                  <SkillList title="Missing preferred skills" skills={requirements.missingPreferredSkills} tone="secondary" emptyMessage="Your resume includes all preferred skills for this role." />
                </div>
              ) : <div className="grid gap-6 md:grid-cols-2"><SkillList title="Core requirements" skills={requirements.requiredSkills} tone="primary" emptyMessage="No core requirements listed." /><SkillList title="Preferred skills" skills={requirements.preferredSkills} tone="secondary" emptyMessage="No preferred skills listed." /></div>}
              {!!requirements.recommendations?.length && <section><h3 className="mb-3 text-sm font-semibold text-white">Suggested next steps</h3><ul className="space-y-2">{requirements.recommendations.map((recommendation) => <li className="rounded-xl border border-white/10 bg-white/[0.035] p-3 text-xs leading-5 text-slate-300" key={recommendation}>{recommendation}</li>)}</ul></section>}
              <section><div className="mb-3 flex items-center justify-between gap-3"><h3 className="text-sm font-semibold text-white">Recommended learning</h3><span className="text-[10px] text-slate-400">{typeof requirements.matchScore === 'number' ? 'Courses for your missing core skills' : 'Matched to this role'}</span></div>{requirements.recommendedCourses.length ? <div className="space-y-3">{requirements.recommendedCourses.map((course) => <article className="rounded-xl border border-white/10 bg-white/[0.035] p-4" key={`${course.skill}-${course.courseName}`}><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-[10px] font-semibold uppercase tracking-wide text-cyan-200">Build: {course.skill}</p><h4 className="mt-1 text-sm font-semibold text-white">{course.courseName}</h4></div><span className="rounded-md border border-violet-200/20 bg-violet-200/[0.08] px-2 py-1 text-[10px] font-semibold text-violet-100">{course.platform}</span></div><div className="mt-3 flex items-center justify-between gap-3"><span className="text-xs text-amber-200">{typeof course.rating === 'number' ? `Rating ${course.rating.toFixed(1)}` : 'Rating unavailable'}</span><a className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.08] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-white/15" href={course.url} target="_blank" rel="noreferrer"><FiBookOpen />Explore course</a></div></article>)}</div> : <p className="text-xs text-slate-400">{typeof requirements.matchScore === 'number' ? 'No course recommendations are available for the missing core skills.' : 'No learning resources are listed for this role.'}</p>}</section>
            </motion.div>
          ) : <div className="flex min-h-72 flex-col justify-center"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-cyan-100"><FiTarget size={20} /></span><h2 className="mt-5 text-sm font-semibold text-white">Your role requirements will appear here</h2><p className="mt-2 max-w-xs text-xs leading-5 text-slate-400">Choose a category and target role to view expected skills and recommended learning resources.</p><div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-200/25 via-violet-300/15 to-transparent" /></div>}
        </GlassCard>
      </div>
    </div>
  )
}

export default CareerPathAnalyzer
