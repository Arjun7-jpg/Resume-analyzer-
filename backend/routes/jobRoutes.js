import { Router } from 'express'
import multer from 'multer'
import { analyzeRoleRequirements, getJobCategories, getRolesByCategory } from '../controllers/jobController.js'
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
    if (!extensionAllowed || !allowedTypes.has(file.mimetype)) {
      return callback(Object.assign(new Error('Invalid file type. Upload a PDF or DOCX resume.'), { status: 400 }))
    }
    return callback(null, true)
  },
})

router.use(requireAuth)
router.get('/categories', getJobCategories)
router.get('/roles', getRolesByCategory)
router.post('/analyze', upload.single('resume'), analyzeRoleRequirements)

export default router
