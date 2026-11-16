import { Router } from 'express'
import { rewriteBulletPoint } from '../controllers/aiController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/rewrite-bullet', requireAuth, rewriteBulletPoint)

export default router