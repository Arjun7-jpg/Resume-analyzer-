import { getAllCategories, getRoleDetails, getRolesByCategory as findRolesByCategory } from '../data/jobRolesData.js'
import Resume from '../models/Resume.js'
import { analyzeResumeForRole } from '../utils/careerPathAnalyzer.js'
import { parseResume } from '../utils/resumeParser.js'
import { analyzeSkillGap } from '../utils/skillGapAnalyzer.js'

export function getJobCategories(_request, response) {
  return response.status(200).json({ categories: getAllCategories() })
}

export function getRolesByCategory(request, response) {
  const category = String(request.query.category || '').trim()
  if (!category) return response.status(400).json({ message: 'A job category is required.' })
  const roles = findRolesByCategory(category)
  if (!roles.length) return response.status(404).json({ message: 'No job roles were found for that category.' })
  return response.status(200).json({ roles })
}

export async function analyzeRoleRequirements(request, response, next) {
  const roleId = String(request.body?.roleId || '').trim()
  if (!roleId) return response.status(400).json({ message: 'Select a job role.' })
  const role = getRoleDetails(roleId)
  if (!role) return response.status(404).json({ message: 'Selected job role was not found.' })

  if (request.file) {
    try {
      const { originalText, parsedData } = await parseResume(request.file.buffer, request.file.mimetype)
      const analysis = analyzeResumeForRole(originalText, roleId)
      const resume = await Resume.create({
        userId: request.user.id,
        fileName: request.file.originalname,
        fileType: request.file.originalname.toLowerCase().split('.').pop(),
        originalText,
        parsedData,
        score: analysis.matchScore / 10,
        breakdown: {
          careerFit: {
            score: analysis.matchScore,
            maxScore: 100,
            feedback: [analysis.summaryFeedback],
          },
        },
        suggestions: analysis.recommendations,
        jobRole: role.title,
        jobMatchData: { overallMatchScore: analysis.matchScore },
      })

      try {
        resume.skillGap = await analyzeSkillGap({
          resumeText: originalText,
          resumeSkills: parsedData.skills,
          jobRole: role.title,
          userId: request.user.id,
          analysisId: resume._id,
        })
        resume.skillGapUpdatedAt = new Date()
        await resume.save()
      } catch (error) {
        console.warn('Skill-gap analysis failed; the role analysis will still be returned:', error.message)
      }

      return response.status(200).json({
        requirements: {
          ...analysis,
          fileName: request.file.originalname,
          analysisId: String(resume._id),
          skillGap: resume.skillGap,
        },
      })
    } catch (error) {
      if (!error.status) {
        error.status = 422
        error.message = 'The resume could not be parsed. Check the document and try again.'
      }
      return next(error)
    }
  }

  return response.status(200).json({
    requirements: {
      category: role.category,
      roleTitle: role.title,
      requiredSkills: role.requiredSkills,
      preferredSkills: role.preferredSkills,
      recommendedCourses: role.courseRecommendations,
    },
  })
}
