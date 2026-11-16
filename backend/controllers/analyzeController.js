import { analyzeResumeAgainstJD } from '../utils/analyzerEngine.js'
import { extractTextFromResume } from '../utils/resumeParser.js'

const allowedTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

export async function analyzeResume(request, response, next) {
  const file = request.file
  const jobDescription = request.body?.jobDescription?.trim()

  if (!file) return response.status(400).json({ message: 'Upload a PDF or DOCX resume.' })
  if (!allowedTypes.has(file.mimetype)) {
    return response.status(400).json({ message: 'Invalid file type. Upload a PDF or DOCX resume.' })
  }
  if (!jobDescription || jobDescription.length < 50) {
    return response.status(400).json({ message: 'Job description is too short. Add at least 50 characters.' })
  }
  if (jobDescription.length > 30000) {
    return response.status(400).json({ message: 'Job description must be 30,000 characters or fewer.' })
  }

  try {
    const resumeText = await extractTextFromResume(file.buffer, file.mimetype)
    if (resumeText.length < 20) {
      return response.status(422).json({ message: 'No readable text was found in the resume.' })
    }
    const analysis = analyzeResumeAgainstJD(resumeText, jobDescription)
    return response.status(200).json({
      fileName: file.originalname,
      analysis,
    })
  } catch (error) {
    if (!error.status) {
      error.status = 422
      error.message = 'The resume could not be parsed. Check the document and try again.'
    }
    return next(error)
  }
}