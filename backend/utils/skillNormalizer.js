const aliases = new Map([
  ['nodejs', 'node.js'],
  ['reactjs', 'react'],
  ['react.js', 'react'],
  ['vuejs', 'vue.js'],
  ['nextjs', 'next.js'],
  ['tailwindcss', 'tailwind css'],
  ['postgres', 'postgresql'],
  ['mongo', 'mongodb'],
  ['mongo db', 'mongodb'],
  ['golang', 'go'],
  ['js', 'javascript'],
  ['ts', 'typescript'],
  ['c sharp', 'c#'],
  ['c plus plus', 'c++'],
])

export function normalizeSkillName(raw) {
  const normalized = String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}+#.-]+/gu, ' ')
    .replace(/\s+/g, ' ')
  return aliases.get(normalized) || normalized
}

export function buildSkillLookup(skillsFromDb) {
  const lookup = new Map()
  for (const skill of skillsFromDb) {
    const canonicalName = normalizeSkillName(skill.name)
    if (canonicalName) lookup.set(canonicalName, skill)
    for (const alias of skill.aliases || []) {
      const normalizedAlias = normalizeSkillName(alias)
      if (normalizedAlias && !lookup.has(normalizedAlias)) lookup.set(normalizedAlias, skill)
    }
  }
  return lookup
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function normalizeSearchTerm(raw) {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}+#.-]+/gu, ' ')
    .replace(/\s+/g, ' ')
}

function getSkillTerms(skillLookup, skill) {
  const terms = [skill.name, ...(skill.aliases || [])]
    .map(normalizeSearchTerm)
    .filter(Boolean)

  for (const [term, candidate] of skillLookup) {
    if (candidate === skill) terms.push(term)
  }

  return [...new Set(terms)]
}

function findTermMatches(text, term) {
  const escaped = escapeRegex(term)
  const prefix = term.startsWith('.') ? '' : '(?<![a-z0-9.])'
  const pattern = new RegExp(`${prefix}${escaped}(?![a-z0-9])`, 'gi')
  const matches = []
  for (const match of text.matchAll(pattern)) {
    matches.push({ start: match.index, end: match.index + match[0].length, text: match[0] })
  }
  return matches
}

function mergeOverlappingMatches(matches) {
  const ordered = matches.sort((a, b) => a.start - b.start || b.end - a.end)
  const merged = []
  for (const match of ordered) {
    const current = merged[merged.length - 1]
    if (current && match.start < current.end) {
      if (match.end > current.end) current.end = match.end
      if (match.text.length > current.text.length) current.text = match.text
      continue
    }
    merged.push({ ...match })
  }
  return merged
}

export function extractSkillsFromText(text, skillLookup) {
  const source = String(text || '')
  const normalizedText = source.toLowerCase()
  const skills = new Set(skillLookup.values())
  const extracted = []

  for (const skill of skills) {
    const matches = mergeOverlappingMatches(
      getSkillTerms(skillLookup, skill).flatMap((term) => findTermMatches(normalizedText, term)),
    )
    if (!matches.length) continue
    extracted.push({
      name: skill.name,
      canonicalName: skill.name,
      category: skill.category,
      matchedText: source.slice(matches[0].start, matches[0].end),
      count: matches.length,
    })
  }

  return extracted
}

function getPostings(jobData) {
  if (Array.isArray(jobData)) return jobData
  if (typeof jobData === 'string') return jobData.trim() ? [jobData] : []
  if (!jobData || typeof jobData !== 'object') return []
  for (const key of ['postings', 'jobPostings', 'jobs', 'results']) {
    if (Array.isArray(jobData[key])) return jobData[key]
  }
  if (Array.isArray(jobData.data)) return jobData.data
  return Object.keys(jobData).length ? [jobData] : []
}

const excludedPostingFields = new Set([
  'id', '_id', 'url', 'link', 'company', 'companyname', 'location', 'salary',
  'date', 'postedat', 'createdat', 'updatedat',
])

function postingText(value, key = '', depth = 0) {
  if (depth > 6 || value == null || excludedPostingFields.has(key.toLowerCase())) return ''
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (Array.isArray(value)) return value.map((item) => postingText(item, '', depth + 1)).filter(Boolean).join(' ')
  if (typeof value === 'object') {
    return Object.entries(value)
      .map(([childKey, childValue]) => postingText(childValue, childKey, depth + 1))
      .filter(Boolean)
      .join(' ')
  }
  return ''
}

export function extractSkillsFromJobData(jobData, skillLookup) {
  const postings = getPostings(jobData)
  if (!postings.length) return []

  const frequencies = new Map()
  for (const posting of postings) {
    const mentioned = new Set(extractSkillsFromText(postingText(posting), skillLookup).map((skill) => skill.canonicalName))
    for (const name of mentioned) frequencies.set(name, (frequencies.get(name) || 0) + 1)
  }

  const totalPostings = postings.length
  const skillsByName = new Map([...new Set(skillLookup.values())].map((skill) => [skill.name, skill]))
  return [...frequencies.entries()]
    .map(([name, frequency]) => {
      const skill = skillsByName.get(name)
      return {
        name,
        skillId: skill?._id,
        frequency,
        percentage: Math.round((frequency / totalPostings) * 1000) / 10,
      }
    })
    .sort((a, b) => b.percentage - a.percentage || a.name.localeCompare(b.name))
}
