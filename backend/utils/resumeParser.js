import mammoth from 'mammoth'
import pdfParse from 'pdf-parse'
import WordExtractor from 'word-extractor'

const wordExtractor = new WordExtractor()
const sectionAliases = {
  skills: ['skills', 'technical skills', 'core competencies', 'key skills', 'areas of expertise'],
  experience: ['professional experience', 'work experience', 'employment history', 'work history', 'experience'],
  education: ['education', 'academic background'],
  summary: ['professional summary', 'summary', 'profile', 'objective', 'career objective'],
  certifications: ['certifications', 'certificates', 'licenses', 'licences'],
  projects: ['projects', 'selected projects', 'personal projects'],
}
const allSectionAliases = Object.values(sectionAliases).flat()
const misspellings = [
  'accomodate', 'acheive', 'acheivement', 'adress', 'calender', 'comming', 'enviroment',
  'experiance', 'goverment', 'independant', 'occurred', 'recieve', 'responsiblities',
  'seperate', 'sucessful', 'untill',
]

function normalizeFileType(fileType) {
  const value = String(fileType || '').toLowerCase().trim()
  if (value.includes('pdf')) return 'pdf'
  if (value.includes('wordprocessingml') || value.includes('docx')) return 'docx'
  if (value.includes('msword') || value === 'doc' || value.endsWith('.doc')) return 'doc'
  throw Object.assign(new Error('Only PDF, DOC, and DOCX resumes are supported.'), { status: 400 })
}

function cleanText(text) {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function matchHeading(line) {
  for (const [key, aliases] of Object.entries(sectionAliases)) {
    const aliasPattern = aliases.map(escapeRegex).join('|')
    const match = line.trim().match(new RegExp(`^(?:${aliasPattern})(?:\\s*[:|\\-–—]\\s*(.*))?$`, 'i'))
    if (match) return { key, content: match[1]?.trim() || '' }
  }
  return null
}

function getSection(lines, sectionName) {
  const start = lines.findIndex((line) => matchHeading(line)?.key === sectionName)
  if (start < 0) return { found: false, lines: [] }

  const firstHeading = matchHeading(lines[start])
  const content = firstHeading.content ? [firstHeading.content] : []
  for (let index = start + 1; index < lines.length; index += 1) {
    if (matchHeading(lines[index])) break
    const entry = lines[index].replace(/^\s*(?:[-*•▪◦]|\d+[.)])\s*/, '').trim()
    if (entry) content.push(entry)
  }
  return { found: true, lines: content }
}

function unique(values) {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))]
}

function extractSkills(lines, section) {
  if (!section.found) return []
  return unique(section.lines.flatMap((line) => line.split(/[,;|•·]+/g)))
    .filter((skill) => skill.length <= 60)
    .slice(0, 60)
}

function estimateExperienceYears(text) {
  const explicitYears = [...text.matchAll(/\b(\d+(?:\.\d+)?)\s*\+?\s*years?\b/gi)]
    .map((match) => Number(match[1]))
  if (explicitYears.length) return Math.max(...explicitYears)

  const currentYear = new Date().getFullYear()
  const ranges = [...text.matchAll(/\b((?:19|20)\d{2})\s*(?:-|–|—|to)\s*((?:19|20)\d{2}|present|current)\b/gi)]
  const months = ranges.reduce((total, match) => {
    const startYear = Number(match[1])
    const endYear = /present|current/i.test(match[2]) ? currentYear : Number(match[2])
    return total + Math.max(0, endYear - startYear) * 12
  }, 0)
  return Math.round((months / 12) * 10) / 10
}

function extractName(text, lines) {
  const named = text.match(/^\s*name\s*:\s*([^\n]+)/im)?.[1]?.trim()
  if (named) return named

  const firstLine = lines.find((line) => line.trim())?.trim() || ''
  if (!firstLine || firstLine.length > 80 || /@|https?:|resume|curriculum vitae/i.test(firstLine)) return ''
  if (matchHeading(firstLine) || /\d{4}/.test(firstLine)) return ''
  return firstLine.replace(/^[|•\-\s]+|[|•\-\s]+$/g, '')
}

function extractLinks(text) {
  const urls = text.match(/\b(?:https?:\/\/|www\.)[^\s<>()]+/gi) || []
  const profiles = text.match(/\b(?:linkedin\.com|github\.com|gitlab\.com|behance\.net|dribbble\.com)\/[a-z0-9_./-]+/gi) || []
  return unique([...urls, ...profiles].map((link) => link.replace(/[),.;]+$/, ''))).slice(0, 20)
}

function parseResumeData(originalText) {
  const lines = originalText.split('\n').map((line) => line.trim()).filter(Boolean)
  const sections = Object.fromEntries(Object.keys(sectionAliases).map((key) => [key, getSection(lines, key)]))
  const email = originalText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || ''
  const phoneCandidates = originalText.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}(?:\s*(?:x|ext\.?)[\s.-]*\d+)?/gi) || []
  const phone = phoneCandidates.find((candidate) => (candidate.match(/\d/g) || []).length >= 10)?.trim() || ''
  const summarySection = sections.summary
  const paragraphs = originalText.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean)
  const fallbackSummary = paragraphs.find((paragraph) => paragraph.length >= 35 && !paragraph.includes('@')) || ''
  const summary = summarySection.lines.join(' ').trim() || fallbackSummary
  const sectionHeadings = unique(lines.map((line) => matchHeading(line)?.key || ''))
  const wordCount = originalText.match(/[\p{L}\p{N}]+/gu)?.length || 0
  const contentLines = lines.filter((line) => !matchHeading(line))
  const longLineCount = contentLines.filter((line) => line.length > 220).length
  const spellingFlags = misspellings.filter((word) => new RegExp(`\\b${escapeRegex(word)}\\b`, 'i').test(originalText))
  const yearsExperience = estimateExperienceYears(originalText)

  return {
    name: extractName(originalText, lines),
    email,
    phone,
    skills: extractSkills(lines, sections.skills),
    experience: sections.experience.lines.slice(0, 50),
    education: sections.education.lines.slice(0, 30),
    summary,
    certifications: sections.certifications.lines.slice(0, 30),
    projects: sections.projects.lines.slice(0, 40),
    links: extractLinks(originalText),
    qualitySignals: {
      yearsExperience,
      sectionHeadings,
      wordCount,
      estimatedPages: wordCount ? Math.max(1, Math.ceil(wordCount / 500)) : 0,
      formattingConsistent: contentLines.length >= 5 && longLineCount / contentLines.length <= 0.15,
      spellingFlags,
      hasSkillsSection: sections.skills.found,
    },
  }
}

export async function parseResume(fileBuffer, fileType) {
  if (!Buffer.isBuffer(fileBuffer) || !fileBuffer.length) {
    throw Object.assign(new Error('Resume file is empty or invalid.'), { status: 400 })
  }

  const normalizedType = normalizeFileType(fileType)
  let extractedText
  if (normalizedType === 'pdf') {
    const parsed = await pdfParse(fileBuffer)
    extractedText = parsed.text
  } else if (normalizedType === 'docx') {
    const parsed = await mammoth.extractRawText({ buffer: fileBuffer })
    extractedText = parsed.value
  } else {
    const document = await wordExtractor.extract(fileBuffer)
    extractedText = document.getBody()
  }

  const originalText = cleanText(extractedText || '')
  return { originalText, parsedData: parseResumeData(originalText) }
}

export async function extractResumeText(file) {
  const fileBuffer = await import('node:fs/promises').then(({ readFile }) => readFile(file.path))
  const fileType = file.originalname.toLowerCase().split('.').pop()
  const { originalText } = await parseResume(fileBuffer, fileType)
  return originalText
}

export async function extractTextFromResume(fileBuffer, mimetype) {
  if (!Buffer.isBuffer(fileBuffer) || !fileBuffer.length) {
    throw Object.assign(new Error('Resume file is empty or invalid.'), { status: 400 })
  }

  let extractedText
  if (mimetype === 'application/pdf') {
    const parsed = await pdfParse(fileBuffer)
    extractedText = parsed.text
  } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const parsed = await mammoth.extractRawText({ buffer: fileBuffer })
    extractedText = parsed.value
  } else {
    throw Object.assign(new Error('Invalid file type. Upload a PDF or DOCX resume.'), { status: 400 })
  }

  return String(extractedText || '')
    .normalize('NFKC')
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/[ \t]*\n[ \t]*/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .toLowerCase()
}