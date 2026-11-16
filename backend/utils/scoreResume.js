const stopWords = new Set([
  'about', 'after', 'against', 'all', 'and', 'any', 'are', 'but', 'can', 'for',
  'from', 'have', 'into', 'its', 'our', 'out', 'the', 'their', 'this', 'those',
  'through', 'with', 'you', 'your', 'will', 'who', 'what', 'when', 'where',
  'which', 'while', 'work', 'working', 'years', 'year', 'role', 'team', 'ability',
  'including', 'required', 'preferred', 'responsibilities', 'experience', 'skills',
])

function getTerms(text) {
  return [...new Set(text.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || [])]
    .filter((term) => !stopWords.has(term))
}

export function scoreResume(resumeText, jobDescription) {
  const resumeTerms = new Set(getTerms(resumeText))
  const jobTerms = getTerms(jobDescription).slice(0, 40)
  const matchedTerms = jobTerms.filter((term) => resumeTerms.has(term))
  const missingTerms = jobTerms.filter((term) => !resumeTerms.has(term))
  const matchScore = jobTerms.length ? Math.round((matchedTerms.length / jobTerms.length) * 100) : 0

  return { matchScore, matchedTerms, missingTerms, termsCompared: jobTerms.length }
}