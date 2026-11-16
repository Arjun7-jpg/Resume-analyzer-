import mongoose from 'mongoose'

const skillProgressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
  analysisId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
  status: { type: String, enum: ['not-started', 'learning', 'completed'], default: 'not-started' },
  startedAt: { type: Date },
  completedAt: { type: Date },
  notes: { type: String, trim: true, default: '' },
}, { timestamps: true })

skillProgressSchema.index({ userId: 1, skillId: 1, analysisId: 1 }, { unique: true })

const SkillProgress = mongoose.models.SkillProgress || mongoose.model('SkillProgress', skillProgressSchema)

export default SkillProgress
