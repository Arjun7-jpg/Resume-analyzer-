import Resume from '../models/Resume.js'

function serializeResume(resume, includeText = false) {
  const result = resume.toObject ? resume.toObject() : resume
  const serialized = {
    ...result,
    matchScore: Math.round(result.jobMatchData?.overallMatchScore ?? result.score * 10),
    targetRole: result.jobRole,
  }
  if (!includeText) delete serialized.originalText
  return serialized
}

export async function getResumes(request, response) {
  const resumes = await Resume.find({ userId: request.user.id }).sort({ createdAt: -1 }).select('-originalText -skillGap').lean()
  const serialized = resumes.map((resume) => serializeResume(resume))
  return response.status(200).json({ resumes: serialized })
}

export async function getResumeById(request, response) {
  const resume = await Resume.findOne({ _id: request.params.id, userId: request.user.id }).select('+originalText')
  if (!resume) return response.status(404).json({ message: 'Resume analysis not found.' })
  return response.status(200).json({ resume: serializeResume(resume, true) })
}

export async function deleteResume(request, response) {
  const resume = await Resume.findOneAndDelete({ _id: request.params.id, userId: request.user.id })
  if (!resume) return response.status(404).json({ message: 'Resume analysis not found.' })
  return response.status(200).json({ message: 'Resume analysis deleted.' })
}
