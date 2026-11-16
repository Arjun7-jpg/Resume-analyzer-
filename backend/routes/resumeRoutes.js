import { Router } from 'express'
import { deleteResume, getResumeById, getResumes } from '../controllers/resumeController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.use(requireAuth)
router.get('/', getResumes)
router.get('/:id', getResumeById)
router.delete('/:id', deleteResume)

export default router
