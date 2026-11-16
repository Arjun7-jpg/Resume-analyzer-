import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { FiCheck, FiFileText, FiTarget, FiTrash2, FiUploadCloud } from 'react-icons/fi'
import GlassCard from '../components/GlassCard.jsx'
import { uploadAndAnalyze } from '../utils/api.js'

const acceptedMimeTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

function ScoreGauge({ score }) {
  const normalizedScore = Math.max(0, Math.min(100, Math.round(score || 0)))
  return (
    <div className="mx-auto grid h-36 w-36 place-items-center rounded-full p-2" style={{ background: `conic-gradient(#67e8f9 ${normalizedScore * 3.6}deg, rgb(255 255 255 / 10%) 0deg)` }}>
      <div className="grid h-full w-full place-content-center rounded-full bg-[#111629] text-center shadow-inner shadow-black/30">
        <span className="font-display text-4xl font-semibold text-white">{normalizedScore}<span className="text-lg text-slate-400">%</span></span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">JD match</span>
      </div>
    </div>
  )
}

function KeywordChips({ title, keywords, tone, emptyText }) {
  const toneClass = {
    green: 'border-emerald-200/20 bg-emerald-200/[0.08] text-emerald-100',
    red: 'border-rose-200/20 bg-rose-200/[0.08] text-rose-100',
    amber: 'border-amber-200/20 bg-amber-200/[0.08] text-amber-100',
  }[tone]

  return (
    <section>
      <h3 className="mb-2 text-sm font-semibold text-white">{title}</h3>
      {keywords.length ? (
        <div className="flex flex-wrap gap-2">
          {keywords.map((keyword) => <span className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${toneClass}`} key={keyword}>{keyword}</span>)}
        </div>
      ) : <p className="text-xs text-slate-400">{emptyText}</p>}
    </section>
  )
}

function AnalyzeResume() {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)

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
    setResult(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!file) return toast.error('Upload a PDF or DOCX resume.')
    if (jobDescription.trim().length < 50) return toast.error('Job description is too short. Add at least 50 characters.')

    setIsLoading(true)
    try {
      const response = await uploadAndAnalyze(file, jobDescription.trim())
      setResult(response.analysis)
      toast.success('Resume comparison is ready.')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not analyze this resume.')
    } finally {
      setIsLoading(false)
    }
  }

  const match = result

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/75">Resume workspace</p>
        <h1 className="font-display text-3xl font-semibold text-white">Resume vs. job description</h1>
        <p className="mt-2 text-sm text-slate-300">Compare your experience with a specific role and see where to focus.</p>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(340px,.95fr)]">
        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-7">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <div className="mb-3 flex items-center justify-between gap-3"><label className="text-sm font-medium text-white" htmlFor="jd-resume">Resume file</label><span className="text-[11px] text-slate-400">PDF or DOCX / 5 MB max</span></div>
              <input ref={inputRef} className="sr-only" id="jd-resume" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => chooseFile(event.target.files?.[0])} />
              <motion.div
                className={`flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-5 text-center transition ${isDragging ? 'border-cyan-200/70 bg-cyan-200/[0.08]' : 'border-white/20 bg-white/[0.035] hover:border-white/40 hover:bg-white/[0.06]'}`}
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
                  <div className="flex w-full max-w-md items-center gap-4 rounded-xl border border-white/10 bg-slate-950/30 p-4 text-left">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-rose-300/10 text-rose-200"><FiFileText size={22} /></span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-white">{file.name}</span><span className="mt-1 block text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB / Ready to compare</span></span>
                    <button className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-rose-200" type="button" aria-label="Remove resume" onClick={(event) => { event.stopPropagation(); setFile(null); if (inputRef.current) inputRef.current.value = '' }}><FiTrash2 /></button>
                  </div>
                ) : <><span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-cyan-100/15 bg-cyan-100/[0.07] text-cyan-100"><FiUploadCloud size={25} /></span><span className="text-sm font-semibold text-white">Drop a resume here</span><span className="mt-2 text-xs text-slate-400">or <span className="font-semibold text-cyan-200">browse files</span></span><span className="mt-4 text-[11px] text-slate-500">Only .pdf and .docx files are accepted.</span></>}
              </motion.div>
            </div>

            <label className="block space-y-2" htmlFor="job-description"><span className="flex items-center justify-between gap-3 text-sm font-medium text-white">Paste Job Description Here<span className="text-[10px] font-normal text-slate-500">{jobDescription.length} characters / 50 minimum</span></span><textarea id="job-description" className="min-h-56 w-full resize-y rounded-xl border border-white/10 bg-slate-950/30 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-cyan-200/50 focus:ring-2 focus:ring-cyan-200/10" maxLength={30000} minLength={50} placeholder="Example: We are looking for a Software Engineer with experience in React, Node.js, REST APIs, cloud platforms, and cross-functional collaboration..." required value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} /></label>

            <button className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:shadow-violet-950/40 disabled:cursor-wait disabled:opacity-60" type="submit" disabled={isLoading}>{isLoading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />Analyzing resume...</> : <><FiTarget />Analyze Resume</>}</button>
          </form>
        </GlassCard>

        <GlassCard className="border-white/10 bg-slate-950/20 p-5 hover:bg-slate-950/20 sm:p-6">
          {match ? (
            <motion.div className="space-y-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
                <div className="mx-auto sm:mx-0"><ScoreGauge score={match.matchScore} /></div>
                <div><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-200/75">Analysis result</p><h2 className="mt-2 truncate text-sm font-semibold text-white">{result.fileName}</h2><p className="mt-2 text-xs leading-5 text-slate-300">{match.summaryFeedback}</p></div>
              </div>

              <div className="grid grid-cols-2 gap-3"><div className="rounded-xl border border-emerald-200/15 bg-emerald-200/[0.05] p-3"><p className="text-xl font-semibold text-white">{match.matchedKeywords.length}</p><p className="mt-1 text-[10px] text-slate-400">JD keywords matched</p></div><div className="rounded-xl border border-white/10 bg-white/[0.04] p-3"><p className="text-xl font-semibold text-white">{match.missingCriticalSkills.length + match.missingSoftSkills.length}</p><p className="mt-1 text-[10px] text-slate-400">Gaps to review</p></div></div>

              <KeywordChips title="Keywords you matched" keywords={match.matchedKeywords} tone="green" emptyText="No important JD keywords were matched yet." />
              <KeywordChips title="Missing skills" keywords={match.missingCriticalSkills} tone="red" emptyText="No high-priority skill gaps found." />
              <KeywordChips title="Soft skills to evidence" keywords={match.missingSoftSkills} tone="amber" emptyText="No missing soft skills identified." />

              {!!match.recommendations.length && <section><h3 className="mb-2 text-sm font-semibold text-white">Actionable recommendations</h3><ul className="space-y-2">{match.recommendations.map((recommendation) => <li className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.035] p-3 text-xs leading-5 text-slate-300" key={recommendation}><FiCheck className="mt-0.5 shrink-0 text-emerald-200" />{recommendation}</li>)}</ul></section>}
            </motion.div>
          ) : (
            <div className="flex min-h-72 flex-col justify-center"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-cyan-100"><FiTarget size={20} /></span><h2 className="mt-5 text-sm font-semibold text-white">Your gap analysis will appear here</h2><p className="mt-2 max-w-xs text-xs leading-5 text-slate-400">Upload a resume and paste the target job description to compare skills, qualifications, and keywords.</p><div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-200/25 via-violet-300/15 to-transparent" /></div>
          )}
        </GlassCard>
      </div>
    </div>
  )
}

export default AnalyzeResume