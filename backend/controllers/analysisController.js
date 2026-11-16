import fs from 'node:fs/promises'
import { extractResumeText } from '../utils/resumeParser.js'
import { scoreResume } from '../utils/scoreResume.js'

async function analyzeFile(file, body) {
  const jobDescription = body.jobDescription?.trim()
  if (!jobDescription) throw Object.assign(new Error('Add a job description to analyze.'), { status: 400 })
  if (jobDescription.length > 20000) throw Object.assign(new Error('Job description must be 20,000 characters or fewer.'), { status: 400 })

  const resumeText = await extractResumeText(file)
  if (resumeText.trim().length < 20) {
    throw Object.assign(new Error('No readable text was found. Try a text-based resume document.'), { status: 422 })
  }

  const result = scoreResume(resumeText, jobDescription)
  if (!result.termsCompared) throw Object.assign(new Error('No relevant terms were found in the job description.'), { status: 422 })
  return { ...result, fileName: file.originalname }
}

export async function analyzeResume(request, response, next) {
  if (!request.file) return response.status(400).json({ message: 'Upload a PDF or Word resume.' })
  try {
    const result = await analyzeFile(request.file, request.body)
    return response.status(200).json(result)
  } catch (error) {
    if (!error.status) {
      error.status = 422
      error.message = 'The resume could not be read. Check the file and try again.'
    }
    return next(error)
  } finally {
    await fs.unlink(request.file.path).catch(() => {})
  }
}