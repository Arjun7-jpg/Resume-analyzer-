import { Router } from 'express'
import { getLearningRoadmap, getSkillGap, recomputeSkillGap, updateSkillProgress } from '../controllers/skillGapController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.use(requireAuth)
router.get('/:analysisId', getSkillGap)
router.post('/:analysisId/recompute', recomputeSkillGap)
router.get('/:analysisId/roadmap', getLearningRoadmap)
router.patch('/:analysisId/progress/:skillId', updateSkillProgress)

export default router
