import { Router } from 'express'
import { analyzeResume } from '../controllers/analysisController.js'
import upload from '../middleware/resumeUpload.js'

const router = Router()
router.post('/', upload.single('resume'), analyzeResume)

export default router