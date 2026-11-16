import { Router } from 'express'
import multer from 'multer'
import { analyzeResume } from '../controllers/analyzeController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()
const allowedTypes = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, callback) => {
    const extensionAllowed = /\.(pdf|docx)$/i.test(file.originalname)
    const typeAllowed = allowedTypes.has(file.mimetype)
    if (!extensionAllowed || !typeAllowed) {
      return callback(Object.assign(new Error('Invalid file type. Upload a PDF or DOCX resume.'), { status: 400 }))
    }
    return callback(null, true)
  },
})

router.post('/', requireAuth, upload.single('resume'), analyzeResume)

export default router