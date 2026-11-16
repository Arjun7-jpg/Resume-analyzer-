import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  fileName: { type: String, required: true, trim: true },
  fileType: { type: String, enum: ['pdf', 'doc', 'docx'], required: true },
  originalText: { type: String, required: true, select: false },
  parsedData: { type: mongoose.Schema.Types.Mixed, required: true },
  score: { type: Number, required: true, min: 0, max: 10 },
  breakdown: { type: mongoose.Schema.Types.Mixed, required: true },
  suggestions: { type: [String], default: [] },
  jobRole: { type: String, trim: true, maxlength: 120, default: '' },
  jobMatchData: { type: mongoose.Schema.Types.Mixed, default: null },
  skillGap: { type: mongoose.Schema.Types.Mixed, default: null },
  skillGapUpdatedAt: { type: Date },
  createdAt: { type: Date, default: Date.now, index: true },
})

const Resume = mongoose.model('Resume', resumeSchema)

export default Resume