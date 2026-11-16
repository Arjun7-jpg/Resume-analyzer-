import mongoose from 'mongoose'

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  provider: { type: String, required: true, trim: true },
  url: { type: String, required: true, trim: true },
  type: { type: String, enum: ['course', 'docs', 'video', 'practice', 'article'], required: true },
  estimatedHours: { type: Number, min: 0 },
  isFree: { type: Boolean, default: true },
})

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  normalizedName: { type: String, required: true, unique: true, index: true, trim: true },
  aliases: { type: [String], default: [] },
  category: {
    type: String,
    enum: ['language', 'frontend', 'backend', 'database', 'devops', 'cloud', 'mobile', 'data', 'testing', 'tools', 'soft-skill', 'other'],
    required: true,
  },
  description: { type: String, trim: true, default: '' },
  resources: { type: [resourceSchema], default: [] },
  estimatedHours: { type: Number, min: 0, default: 0 },
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  relatedSkills: { type: [String], default: [] },
  resumeSnippet: { type: String, trim: true, default: '' },
  demandWeight: { type: Number, min: 1, max: 10, default: 5 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true })

skillSchema.index({ category: 1 })
skillSchema.index({ demandWeight: -1 })

const Skill = mongoose.models.Skill || mongoose.model('Skill', skillSchema)

export default Skill
