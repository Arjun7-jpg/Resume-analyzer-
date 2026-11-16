import Skill from '../models/Skill.js'
import SkillProgress from '../models/SkillProgress.js'
import { buildSkillLookup, extractSkillsFromJobData, extractSkillsFromText, normalizeSkillName } from './skillNormalizer.js'
import { matchRoleSkillTemplate } from './roleSkillTemplates.js'

function getResumeSkillName(resumeSkill) {
  if (typeof resumeSkill === 'string') return resumeSkill
  if (!resumeSkill || typeof resumeSkill !== 'object') return ''
  return resumeSkill.canonicalName || resumeSkill.name || resumeSkill.skill || ''
}

function collectResumeSkills(resumeText, resumeSkills, skillLookup) {
  const skills = new Map()
  for (const skill of extractSkillsFromText(resumeText, skillLookup)) {
    skills.set(skill.canonicalName, skill)
  }

  for (const rawSkill of Array.isArray(resumeSkills) ? resumeSkills : []) {
    const document = skillLookup.get(normalizeSkillName(getResumeSkillName(rawSkill)))
    if (!document) continue
    const extractedCount = Number(rawSkill?.count) || 1
    const existing = skills.get(document.name)
    if (existing) {
      existing.count = Math.max(existing.count, extractedCount)
      continue
    }
    skills.set(document.name, {
      name: document.name,
      canonicalName: document.name,
      category: document.category,
      matchedText: getResumeSkillName(rawSkill),
      count: extractedCount,
    })
  }
  return skills
}

function getJobRequirements(jobRole, jobData, skillLookup) {
  const jobSkills = extractSkillsFromJobData(jobData, skillLookup)
  if (jobSkills.length) {
    const documents = new Map([...new Set(skillLookup.values())].map((skill) => [skill.name, skill]))
    const requiredSkills = jobSkills.filter((skill) => skill.percentage >= 50)
    const niceToHaveSkills = jobSkills.filter((skill) => skill.percentage < 50)
    const selectedRequired = requiredSkills.length ? requiredSkills : jobSkills.slice(0, 1)
    return {
      dataSource: 'web-scraped',
      coreSkills: jobSkills.filter((skill) => skill.percentage >= 75).map((skill) => skill.name),
      requiredSkills: selectedRequired.map((skill) => documents.get(skill.name)).filter(Boolean),
      niceToHaveSkills: niceToHaveSkills.map((skill) => documents.get(skill.name)).filter(Boolean),
      frequencies: new Map(jobSkills.map((skill) => [skill.name, skill.percentage])),
    }
  }

  const template = matchRoleSkillTemplate(jobRole)
  if (!template) {
    throw Object.assign(new Error(`No role skill template was found for "${jobRole}".`), { status: 404 })
  }

  return {
    dataSource: 'role-template-fallback',
    coreSkills: template.coreSkills,
    requiredSkills: template.requiredSkills
      .map((name) => skillLookup.get(normalizeSkillName(name)))
      .filter(Boolean),
    niceToHaveSkills: template.niceToHaveSkills
      .map((name) => skillLookup.get(normalizeSkillName(name)))
      .filter(Boolean),
    frequencies: new Map(),
  }
}

function getPlacementSuggestion(skill) {
  if (skill.category === 'soft-skill') return 'Add this to your Experience or Summary section with a specific example of how you demonstrated it.'
  if (['frontend', 'backend', 'database', 'language', 'devops', 'cloud', 'data', 'testing', 'tools'].includes(skill.category)) {
    return 'Add this to your Technical Skills section and demonstrate it in a relevant project or experience bullet.'
  }
  return 'Add this to your Skills section and demonstrate it in a relevant project or experience bullet.'
}

function getPriority(score) {
  if (score >= 70) return 'high'
  if (score >= 45) return 'medium'
  return 'low'
}

function sortByPriority(skills) {
  return [...skills].sort((a, b) => b.priorityScore - a.priorityScore || a.estimatedHours - b.estimatedHours || a.name.localeCompare(b.name))
}

function orderByRelatedSkills(skills) {
  const remaining = sortByPriority(skills)
  const ordered = []
  const normalize = (name) => normalizeSkillName(name)

  while (remaining.length) {
    const readyIndex = remaining.findIndex((skill) => {
      const prerequisites = new Set((skill.relatedSkills || []).map(normalize))
      return !remaining.some((candidate) => candidate !== skill && prerequisites.has(normalize(candidate.name)))
    })
    const [next] = remaining.splice(readyIndex < 0 ? 0 : readyIndex, 1)
    ordered.push(next)
  }
  return ordered
}

function makePhase(title, skills) {
  const orderedSkills = orderByRelatedSkills(skills)
  return {
    title,
    skills: orderedSkills,
    totalHours: orderedSkills.reduce((total, skill) => total + skill.estimatedHours, 0),
  }
}

export async function analyzeSkillGap({ resumeText, resumeSkills = [], jobRole, jobData, userId, analysisId }) {
  const skillsFromDb = await Skill.find({ isActive: true }).lean()
  const skillLookup = buildSkillLookup(skillsFromDb)
  if (!skillLookup.size) {
    throw Object.assign(new Error('No active skills are available. Run the skill seed script first.'), { status: 503 })
  }

  const presentByName = collectResumeSkills(resumeText, resumeSkills, skillLookup)
  const requirements = getJobRequirements(jobRole, jobData, skillLookup)
  const presentNames = new Set(presentByName.keys())
  const requiredNames = new Set(requirements.requiredSkills.map((skill) => skill.name))
  const coreNames = new Set(requirements.coreSkills.map((skill) => normalizeSkillName(skill)))
  const matchedSkills = requirements.requiredSkills
    .filter((skill) => presentNames.has(skill.name))
    .map((skill) => ({
      name: skill.name,
      category: skill.category,
      count: presentByName.get(skill.name)?.count || 1,
      confidence: 1,
    }))

  const missingDocuments = [
    ...requirements.requiredSkills.filter((skill) => !presentNames.has(skill.name)).map((skill) => ({ skill, importance: 'required' })),
    ...requirements.niceToHaveSkills.filter((skill) => !presentNames.has(skill.name)).map((skill) => ({ skill, importance: 'nice-to-have' })),
  ]
  const totalRequired = requirements.requiredSkills.length
  const matchPercentage = totalRequired
    ? Math.round((matchedSkills.length / totalRequired) * 100)
    : 0

  const existingProgress = userId && analysisId && missingDocuments.length
    ? await SkillProgress.find({
        userId,
        analysisId,
        skillId: { $in: missingDocuments.map(({ skill }) => skill._id) },
      }).select('skillId status')
    : []
  const progressBySkill = new Map(existingProgress.map((progress) => [String(progress.skillId), progress.status]))

  const missingSkills = sortByPriority(missingDocuments.map(({ skill, importance }) => {
    const fallbackFrequency = coreNames.has(normalizeSkillName(skill.name))
      ? 90
      : importance === 'required' ? 70 : 40
    const frequency = requirements.frequencies.get(skill.name) ?? fallbackFrequency
    const priorityScore = Math.round((frequency * 0.6) + (skill.demandWeight * 10 * 0.4))
    return {
      skillId: String(skill._id),
      name: skill.name,
      category: skill.category,
      importance,
      priority: getPriority(priorityScore),
      priorityScore,
      frequency,
      estimatedHours: skill.estimatedHours,
      difficulty: skill.difficulty,
      description: skill.description,
      resources: (skill.resources || []).slice(0, 3),
      relatedSkills: skill.relatedSkills || [],
      resumeSnippet: skill.resumeSnippet,
      placementSuggestion: getPlacementSuggestion(skill),
      contextualTip: `Add ${skill.name} to your Skills section and demonstrate it in a project bullet.`,
      progressStatus: progressBySkill.get(String(skill._id)) || 'not-started',
    }
  }))

  const phase1Skills = missingSkills.filter((skill) => skill.difficulty === 'beginner' && skill.estimatedHours <= 8)
  const phase1Names = new Set(phase1Skills.map((skill) => skill.name))
  const phase2Skills = missingSkills.filter((skill) => !phase1Names.has(skill.name) && skill.priority === 'high')
  const phase2Names = new Set(phase2Skills.map((skill) => skill.name))
  const phase3Skills = missingSkills.filter((skill) => !phase1Names.has(skill.name) && !phase2Names.has(skill.name))

  const totalLearningHours = missingSkills.reduce((total, skill) => total + skill.estimatedHours, 0)
  const readinessLevel = matchPercentage >= 85
    ? 'job-ready'
    : matchPercentage >= 65
      ? 'close'
      : matchPercentage >= 40
        ? 'developing'
        : 'beginner'

  return {
    jobRole,
    dataSource: requirements.dataSource,
    summary: {
      matchPercentage,
      totalMissing: missingSkills.length,
      highPriorityCount: missingSkills.filter((skill) => skill.priority === 'high').length,
      totalLearningHours,
      estimatedWeeks: Math.ceil(totalLearningHours / 10),
      readinessLevel,
    },
    matchedSkills,
    missingSkills,
    bonusSkills: [...presentByName.values()]
      .filter((skill) => !requiredNames.has(skill.canonicalName))
      .map(({ canonicalName, category }) => ({ name: canonicalName, category })),
    learningPath: {
      phase1: makePhase('Quick Wins', phase1Skills),
      phase2: makePhase('Core Gaps', phase2Skills),
      phase3: makePhase('Advanced Edge', phase3Skills),
    },
    generatedAt: new Date(),
  }
}
