import similarity from 'string-similarity'
import { getSkillCatalog, normalizeSkill } from './jobSkills.js'

const softSkills = [
  'communication', 'leadership', 'teamwork', 'collaboration', 'problem solving', 'problem-solving',
  'critical thinking', 'adaptability', 'time management', 'organization', 'attention to detail',
  'creativity', 'interpersonal skills', 'written communication', 'verbal communication', 'mentoring',
  'stakeholder management', 'initiative', 'decision making', 'conflict resolution',
]
const qualifications = [
  'bachelor degree', "bachelor's degree", 'bachelors degree', 'master degree', "master's degree",
  'masters degree', 'phd', 'doctorate', 'certification', 'professional certification',
  'security clearance', 'years of experience', 'degree in computer science',
]
const ignoredCapitalizedTerms = new Set([
  'about', 'across', 'after', 'all', 'also', 'and', 'are', 'as', 'at', 'based', 'be', 'but', 'by',
  'can', 'company', 'create', 'develop', 'experience', 'for', 'from', 'have', 'in', 'include', 'into',
  'is', 'it', 'join', 'looking', 'must', 'our', 'or', 'related', 'responsibilities', 'required',
  'requirements', 'role', 'skills', 'team', 'the', 'their', 'this', 'to', 'using', 'we', 'will', 'with', 'you',
])

function cleanCandidate(value) {
  return String(value || '').toLowerCase().replace(/\s+/g, ' ').replace(/^[^a-z0-9+#]+|[^a-z0-9+#]+$/g, '').trim()
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function countOccurrences(text, term) {
  const escaped = escapeRegex(term)
  const matches = text.match(new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'gi'))
  return matches?.length || 0
}

function exactMatch(resumeText, keyword) {
  return new RegExp(`(^|[^a-z0-9])${escapeRegex(keyword)}(?=$|[^a-z0-9])`, 'i').test(resumeText)
}

function fuzzyMatch(resumeText, keyword) {
  if (keyword.length < 7) return false
  const targetTokens = keyword.split(/\s+/)
  const resumeTokens = resumeText.match(/[a-z0-9+#./-]+/g) || []
  for (let index = 0; index <= resumeTokens.length - targetTokens.length; index += 1) {
    const phrase = resumeTokens.slice(index, index + targetTokens.length).join(' ')
    if (similarity.compareTwoStrings(keyword, phrase) >= 0.9) return true
  }
  return false
}

function foundInResume(resumeText, keyword) {
  return exactMatch(resumeText, keyword) || fuzzyMatch(resumeText, keyword)
}

function extractKeywordCandidates(jobDescription) {
  const text = jobDescription.toLowerCase()
  const lines = jobDescription.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  const bulletLines = lines.filter((line) => /^\s*(?:[-*•▪◦]|\d+[.)])\s*/.test(line)).map((line) => line.replace(/^\s*(?:[-*•▪◦]|\d+[.)])\s*/, ''))
  const candidates = new Map()

  function addCandidate(value, kind) {
    const keyword = cleanCandidate(value)
    if (!keyword || keyword.length < 2 || keyword.length > 64) return
    const wordTokens = keyword.split(/\s+/)
    if (wordTokens.every((word) => ignoredCapitalizedTerms.has(word))) return
    const frequency = countOccurrences(text, keyword)
    if (!frequency) return
    const current = candidates.get(keyword) || { keyword, frequency: 0, kinds: new Set(), inBullet: false }
    current.frequency = Math.max(current.frequency, frequency)
    current.kinds.add(kind)
    current.inBullet ||= bulletLines.some((line) => countOccurrences(line.toLowerCase(), keyword) > 0)
    candidates.set(keyword, current)
  }

  for (const skill of getSkillCatalog()) addCandidate(skill, 'skill')
  for (const skill of softSkills) addCandidate(skill, 'soft')
  for (const term of qualifications) addCandidate(term, 'qualification')

  const capitalizedPhrases = jobDescription.match(/\b[A-Z][A-Za-z0-9+#./-]*(?:\s+[A-Z][A-Za-z0-9+#./-]*){0,2}\b/g) || []
  for (const phrase of capitalizedPhrases) addCandidate(phrase, 'capitalized')

  const acronymTerms = jobDescription.match(/\b(?:[A-Z]{2,}(?:\/[A-Z]{2,})?|[A-Za-z]+(?:\.js|\.ts|\.py)|C[+#])\b/g) || []
  for (const term of acronymTerms) addCandidate(term, 'technical')

  const requiredContext = /\b(required|must have|minimum qualifications|minimum requirements|you will need)\b/i.test(jobDescription)
  return [...candidates.values()].map((candidate) => ({
    keyword: candidate.keyword,
    frequency: candidate.frequency,
    kinds: [...candidate.kinds],
    important: candidate.kinds.has('skill') || candidate.kinds.has('soft') || candidate.kinds.has('qualification') || candidate.frequency > 1 || candidate.inBullet,
    critical: candidate.kinds.has('skill') && (candidate.frequency > 1 || candidate.inBullet || requiredContext),
    soft: candidate.kinds.has('soft'),
  })).sort((a, b) => b.frequency - a.frequency || b.keyword.length - a.keyword.length)
}

export function analyzeResumeAgainstJD(resumeText, jobDescriptionText) {
  const normalizedResume = String(resumeText || '').toLowerCase().replace(/\s+/g, ' ').trim()
  const jobDescription = String(jobDescriptionText || '').trim()
  const candidates = extractKeywordCandidates(jobDescription)
  const importantKeywords = candidates.filter((candidate) => candidate.important)
  const matchedKeywords = importantKeywords.filter((candidate) => foundInResume(normalizedResume, candidate.keyword))
    .map((candidate) => candidate.keyword)
  const missingKeywords = importantKeywords.filter((candidate) => !foundInResume(normalizedResume, candidate.keyword))
  const missingCriticalSkills = missingKeywords.filter((candidate) => candidate.critical && !candidate.soft)
    .map((candidate) => candidate.keyword)
  const missingSoftSkills = missingKeywords.filter((candidate) => candidate.soft).map((candidate) => candidate.keyword)
  const matchScore = importantKeywords.length
    ? Math.round((matchedKeywords.length / importantKeywords.length) * 100)
    : 0

  const recommendations = []
  for (const skill of missingCriticalSkills.slice(0, 8)) {
    recommendations.push(`Add '${skill}' to your skills section only if it reflects your real experience.`)
  }
  for (const skill of missingSoftSkills.slice(0, 4)) {
    recommendations.push(`Demonstrate '${skill}' with a specific example in your experience bullets.`)
  }
  if (/\b(metrics|measurable|quantif|percent|revenue|growth|increase|reduce)\b/i.test(jobDescription) && !/\d/.test(resumeText)) {
    recommendations.push('Quantify relevant outcomes with truthful numbers, percentages, time savings, or scope.')
  }
  const otherMissing = missingKeywords.filter((candidate) => !candidate.critical && !candidate.soft).slice(0, 5)
  for (const item of otherMissing) {
    recommendations.push(`Use '${item.keyword}' where it accurately describes your background.`)
  }
  if (!recommendations.length) recommendations.push('Your resume covers the extracted requirements; tailor the strongest examples to this specific role.')

  const criticalMissingCount = missingCriticalSkills.length
  const summaryFeedback = importantKeywords.length
    ? `Matched ${matchedKeywords.length} of ${importantKeywords.length} important job-description terms (${matchScore}%). ${criticalMissingCount ? `${criticalMissingCount} high-priority skill gap${criticalMissingCount === 1 ? '' : 's'} identified.` : 'No high-priority skill gaps were identified.'}`
    : 'No clear skills or qualifications were extracted from the job description. Add specific requirements for a meaningful comparison.'

  return {
    matchScore,
    matchedKeywords,
    missingCriticalSkills,
    missingSoftSkills,
    recommendations: [...new Set(recommendations)].slice(0, 12),
    summaryFeedback,
  }
}