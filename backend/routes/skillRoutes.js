import { Router } from 'express'
import { getResourcesForSkill, searchSkills } from '../controllers/skillGapController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

router.use(requireAuth)
router.get('/search', searchSkills)
router.get('/:skillId/resources', getResourcesForSkill)

export default router
