import { Router } from 'express'
import {
  getProfile,
  changePassword,
  loginUser,
  registerUser,
  requestPasswordReset,
  resetPassword,
  updateProfile,
} from '../controllers/authController.js'
import { requireAuth, requireDatabase } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/register', requireDatabase, registerUser)
router.post('/login', requireDatabase, loginUser)
router.get('/profile', requireAuth, getProfile)
router.patch('/profile', requireAuth, updateProfile)
router.patch('/change-password', requireAuth, changePassword)
router.post('/forgot-password', requireDatabase, requestPasswordReset)
router.post('/reset-password/:token', requireDatabase, resetPassword)

export default router