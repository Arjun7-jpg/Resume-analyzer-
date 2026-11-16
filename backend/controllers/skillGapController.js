import mongoose from 'mongoose'
import Resume from '../models/Resume.js'
import Skill from '../models/Skill.js'
import SkillProgress from '../models/SkillProgress.js'
import { analyzeSkillGap } from '../utils/skillGapAnalyzer.js'

const cacheDurationMs = 24 * 60 * 60 * 1000
const progressStatuses = new Set(['not-started', 'learning', 'completed'])
const skillCategories = new Set(['language', 'frontend', 'backend', 'database', 'devops', 'cloud', 'mobile', 'data', 'testing', 'tools', 'soft-skill', 'other'])

function controllerError(response, error) {
  const status = error.status || (error.name === 'CastError' ? 400 : error.code === 11000 ? 409 : 500)
  if (status >= 500) console.error('Skill-gap API error:', error)
  return response.status(status).json({
    success: false,
    message: status === 500 ? 'Could not complete the skill-gap request.' : error.message,
  })
}

async function getOwnedResume(request) {
  const { analysisId } = request.params
  if (!mongoose.isValidObjectId(analysisId)) {
    throw Object.assign(new Error('Invalid analysis ID.'), { status: 400 })
  }
  const resume = await Resume.findById(analysisId).select('+originalText')
  if (!resume) throw Object.assign(new Error('Resume analysis not found.'), { status: 404 })
  if (String(resume.userId) !== String(request.user.id)) {
    throw Object.assign(new Error('You do not have access to this resume analysis.'), { status: 403 })
  }
  return resume
}

function hasFreshSkillGap(resume) {
  if (!resume.skillGap || !resume.skillGapUpdatedAt) return false
  const age = Date.now() - new Date(resume.skillGapUpdatedAt).getTime()
  return age >= 0 && age < cacheDurationMs
}

async function computeAndSaveSkillGap(resume, userId) {
  if (!resume.jobRole) {
    throw Object.assign(new Error('This resume analysis has no target job role.'), { status: 400 })
  }
  resume.skillGap = await analyzeSkillGap({
    resumeText: resume.originalText,
    resumeSkills: resume.parsedData?.skills || [],
    jobRole: resume.jobRole,
    jobData: resume.jobMatchData?.jobData || resume.jobMatchData?.jobPostings || null,
    userId,
    analysisId: resume._id,
  })
  resume.skillGapUpdatedAt = new Date()
  await resume.save()
  return resume.skillGap
}

export async function getSkillGap(request, response) {
  try {
    const resume = await getOwnedResume(request)
    const skillGap = hasFreshSkillGap(resume)
      ? resume.skillGap
      : await computeAndSaveSkillGap(resume, request.user.id)
    return response.status(200).json({ success: true, data: skillGap })
  } catch (error) {
    return controllerError(response, error)
  }
}

export async function recomputeSkillGap(request, response) {
  try {
    const resume = await getOwnedResume(request)
    const skillGap = await computeAndSaveSkillGap(resume, request.user.id)
    return response.status(200).json({ success: true, data: skillGap })
  } catch (error) {
    return controllerError(response, error)
  }
}

export async function getLearningRoadmap(request, response) {
  try {
    const resume = await getOwnedResume(request)
    const skillGap = hasFreshSkillGap(resume)
      ? resume.skillGap
      : await computeAndSaveSkillGap(resume, request.user.id)
    return response.status(200).json({
      success: true,
      data: { summary: skillGap.summary, learningPath: skillGap.learningPath },
    })
  } catch (error) {
    return controllerError(response, error)
  }
}

export async function updateSkillProgress(request, response) {
  try {
    const resume = await getOwnedResume(request)
    const skillGap = hasFreshSkillGap(resume)
      ? resume.skillGap
      : await computeAndSaveSkillGap(resume, request.user.id)
    const { skillId } = request.params
    const { status, notes } = request.body || {}
    if (!mongoose.isValidObjectId(skillId)) {
      return response.status(400).json({ success: false, message: 'Invalid skill ID.' })
    }
    if (!progressStatuses.has(status)) {
      return response.status(400).json({ success: false, message: 'Select a valid skill progress status.' })
    }
    if (notes !== undefined && (typeof notes !== 'string' || notes.length > 2000)) {
      return response.status(400).json({ success: false, message: 'Progress notes must be 2,000 characters or fewer.' })
    }
    if (!skillGap.missingSkills.some((skill) => String(skill.skillId) === String(skillId))) {
      return response.status(404).json({ success: false, message: 'This skill is not a gap for the selected analysis.' })
    }

    const filter = { userId: request.user.id, skillId, analysisId: resume._id }
    const existing = await SkillProgress.findOne(filter)
    const now = new Date()
    const update = { $set: { status } }
    if (notes !== undefined) update.$set.notes = notes.trim()
    if (status === 'learning') {
      update.$set.startedAt = existing?.startedAt || now
      update.$unset = { completedAt: 1 }
    } else if (status === 'completed') {
      update.$set.startedAt = existing?.startedAt || now
      update.$set.completedAt = now
    } else {
      update.$unset = { startedAt: 1, completedAt: 1 }
    }

    const progress = await SkillProgress.findOneAndUpdate(filter, update, {
      upsert: true,
      returnDocument: 'after',
      runValidators: true,
      setDefaultsOnInsert: true,
    })
    const progressStatus = skillGap.missingSkills.find((skill) => String(skill.skillId) === String(skillId))
    progressStatus.progressStatus = progress.status
    resume.skillGap = skillGap
    await resume.save()

    return response.status(200).json({ success: true, data: progress })
  } catch (error) {
    return controllerError(response, error)
  }
}

export async function searchSkills(request, response) {
  try {
    const query = String(request.query.q || '').trim()
    const category = String(request.query.category || '').trim()
    if (!query) return response.status(400).json({ success: false, message: 'A search term is required.' })
    if (category && !skillCategories.has(category)) {
      return response.status(400).json({ success: false, message: 'Select a valid skill category.' })
    }

    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const search = new RegExp(escaped, 'i')
    const skills = await Skill.find({
      isActive: true,
      ...(category ? { category } : {}),
      $or: [{ name: search }, { aliases: search }],
    }).select('name category difficulty estimatedHours resources').limit(20).lean()
    return response.status(200).json({ success: true, data: skills })
  } catch (error) {
    return controllerError(response, error)
  }
}

export async function getResourcesForSkill(request, response) {
  try {
    if (!mongoose.isValidObjectId(request.params.skillId)) {
      return response.status(400).json({ success: false, message: 'Invalid skill ID.' })
    }
    const skill = await Skill.findOne({ _id: request.params.skillId, isActive: true })
      .select('name resources')
      .lean()
    if (!skill) return response.status(404).json({ success: false, message: 'Skill not found.' })
    return response.status(200).json({ success: true, data: { name: skill.name, resources: skill.resources } })
  } catch (error) {
    return controllerError(response, error)
  }
}
