import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

function SkillGapRadar({ requiredSkills = [], extractedSkills = [] }) {
  const normalizedSkills = new Set(extractedSkills.map((skill) => skill.toLowerCase()))
  const data = requiredSkills.slice(0, 9).map((skill) => ({
    skill,
    requirements: 100,
    yourSkills: normalizedSkills.has(skill.toLowerCase()) ? 100 : 0,
  }))

  if (!data.length) return null

  return (
    <section className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/25 p-3 sm:p-4">
      <div className="mb-1"><h3 className="text-sm font-semibold text-white">Required skills radar</h3><p className="mt-1 text-[10px] text-slate-400">A skill is covered when it appears in the extracted resume text.</p></div>
      <div className="h-[260px] w-full min-w-0 sm:h-[290px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="66%">
            <PolarGrid stroke="rgba(203, 213, 225, 0.18)" />
            <PolarAngleAxis dataKey="skill" tick={{ fill: '#cbd5e1', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} />
            <Radar name="Job Requirements" dataKey="requirements" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.13} strokeWidth={2} />
            <Radar name="Your Skills" dataKey="yourSkills" stroke="#e879f9" fill="#e879f9" fillOpacity={0.28} strokeWidth={2} />
            <Tooltip contentStyle={{ background: '#111629', border: '1px solid rgba(255,255,255,.15)', borderRadius: 10, color: '#f8fafc' }} itemStyle={{ color: '#e2e8f0' }} />
            <Legend wrapperStyle={{ color: '#cbd5e1', fontSize: 10 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default SkillGapRadar