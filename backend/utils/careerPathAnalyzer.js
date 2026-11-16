import { getAllRoles, getRoleDetails } from '../data/jobRolesData.js'

const skillAliases = new Map([
  ['react.js', 'react'],
  ['reactjs', 'react'],
  ['nodejs', 'node.js'],
  ['node', 'node.js'],
  ['postgres', 'postgresql'],
  ['powerbi', 'power bi'],
  ['scikit learn', 'scikit-learn'],
  ['sklearn', 'scikit-learn'],
  ['js', 'javascript'],
  ['ts', 'typescript'],
  ['google analytics 4', 'google analytics'],
  ['ga4', 'google analytics'],
])

function normalizeSkill(value) {
  const normalized = String(value || '').toLowerCase().replace(/\s+/g, ' ').trim()
  return skillAliases.get(normalized) || normalized
}

function hasSkill(text, skill) {
  const normalized = normalizeSkill(skill)
  const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'i').test(text)
}

function extractResumeSkills(resumeText) {
  const text = String(resumeText || '').toLowerCase().replace(/\s+/g, ' ')
  const catalog = getAllRoles().flatMap((role) => {
    const details = getRoleDetails(role.roleId)
    return [...details.requiredSkills, ...details.preferredSkills]
  })
  const uniqueCatalog = [...new Set(catalog.map(normalizeSkill))]
  return uniqueCatalog.filter((skill) => hasSkill(text, skill))
}

export function analyzeResumeForRole(resumeText, roleId) {
  const role = getRoleDetails(roleId)
  if (!role) throw Object.assign(new Error('Selected job role was not found.'), { status: 404 })

  const normalizedText = String(resumeText || '').toLowerCase().replace(/\s+/g, ' ').trim()
  if (normalizedText.length < 20) {
    throw Object.assign(new Error('No readable resume text was found.'), { status: 422 })
  }

  const extractedSkills = extractResumeSkills(normalizedText)
  const extractedSet = new Set(extractedSkills)
  const requiredSkills = role.requiredSkills
  const preferredSkills = role.preferredSkills
  const matchedSkills = requiredSkills.filter((skill) => extractedSet.has(normalizeSkill(skill)))
  const missingCriticalSkills = requiredSkills.filter((skill) => !extractedSet.has(normalizeSkill(skill)))
  const missingPreferredSkills = preferredSkills.filter((skill) => !extractedSet.has(normalizeSkill(skill)))
  const missingSkills = [
    ...missingCriticalSkills.map((skill) => ({ skill, importance: 'required' })),
    ...missingPreferredSkills.map((skill) => ({ skill, importance: 'preferred' })),
  ]
  const matchScore = requiredSkills.length
    ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
    : 0

  const missingCriticalSet = new Set(missingCriticalSkills.map(normalizeSkill))
  const recommendedCourses = role.courseRecommendations
    .filter((course) => missingCriticalSet.has(normalizeSkill(course.skill)))
    .sort((a, b) => a.platformRank - b.platformRank || b.rating - a.rating || a.courseName.localeCompare(b.courseName))

  const recommendations = [
    ...missingCriticalSkills.slice(0, 5).map((skill) => `Build evidence for ${skill} through a project, work example, or relevant training.`),
    ...missingPreferredSkills.slice(0, 3).map((skill) => `Consider adding ${skill} if it aligns with your career goals.`),
  ]
  const summaryFeedback = missingCriticalSkills.length
    ? `Your resume currently matches ${matchedSkills.length} of ${requiredSkills.length} core ${role.title} skills. Address the ${missingCriticalSkills.length} missing required skill${missingCriticalSkills.length === 1 ? '' : 's'} below to strengthen your profile.`
    : `Your resume includes all ${requiredSkills.length} core skills listed for ${role.title}. Consider the preferred skills to make your profile more competitive.`

  return {
    roleId: role.roleId,
    category: role.category,
    roleTitle: role.title,
    matchScore,
    requiredSkills: [...role.requiredSkills],
    preferredSkills: [...role.preferredSkills],
    matchedSkills,
    missingSkills,
    missingCriticalSkills,
    missingPreferredSkills,
    extractedSkills,
    recommendedCourses,
    recommendations,
    summaryFeedback,
  }
}