import { createHash, randomBytes } from 'node:crypto'
import User from '../models/User.js'
import { createAuthToken } from '../utils/auth.js'
import { sendPasswordResetEmail } from '../utils/email.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordByteLength = (password) => Buffer.byteLength(password, 'utf8')

function userResponse(user) {
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt }
}

function validEmail(email) {
  return typeof email === 'string' && emailPattern.test(email.trim())
}

export async function registerUser(request, response) {
  const { name, email, password } = request.body || {}
  if (!process.env.JWT_SECRET) {
    return response.status(503).json({ message: 'Authentication is not configured.' })
  }
  if (typeof name !== 'string' || !name.trim()) {
    return response.status(400).json({ message: 'Name is required.' })
  }
  if (!validEmail(email)) return response.status(400).json({ message: 'Enter a valid email address.' })
  if (typeof password !== 'string' || password.length < 8 || passwordByteLength(password) > 72) {
    return response.status(400).json({ message: 'Password must be 8 or more characters and no more than 72 bytes.' })
  }

  const normalizedEmail = email.trim().toLowerCase()
  if (await User.exists({ email: normalizedEmail })) {
    return response.status(409).json({ message: 'An account with this email already exists.' })
  }

  try {
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password })
    const token = createAuthToken(user.id)
    return response.status(201).json({ token, user: userResponse(user) })
  } catch (error) {
    if (error.code === 11000) return response.status(409).json({ message: 'An account with this email already exists.' })
    throw error
  }
}

export async function loginUser(request, response) {
  const { email, password } = request.body || {}
  if (!process.env.JWT_SECRET) {
    return response.status(503).json({ message: 'Authentication is not configured.' })
  }
  if (!validEmail(email) || typeof password !== 'string' || !password) {
    return response.status(400).json({ message: 'A valid email and password are required.' })
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
  if (!user || !(await user.comparePassword(password))) {
    return response.status(401).json({ message: 'Email or password is incorrect.' })
  }

  const token = createAuthToken(user.id)
  return response.status(200).json({ token, user: userResponse(user) })
}

export function getProfile(request, response) {
  return response.status(200).json({ user: userResponse(request.user) })
}

export async function updateProfile(request, response) {
  const name = request.body?.name
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 80) {
    return response.status(400).json({ message: 'Name must be between 1 and 80 characters.' })
  }

  request.user.name = name.trim()
  await request.user.save()
  return response.status(200).json({ user: userResponse(request.user) })
}

export async function changePassword(request, response) {
  const { currentPassword, newPassword } = request.body || {}
  if (typeof currentPassword !== 'string' || !currentPassword || typeof newPassword !== 'string') {
    return response.status(400).json({ message: 'Current and new passwords are required.' })
  }
  if (newPassword.length < 8 || passwordByteLength(newPassword) > 72) {
    return response.status(400).json({ message: 'New password must be 8 or more characters and no more than 72 bytes.' })
  }

  const user = await User.findById(request.user.id).select('+password')
  if (!user || !(await user.comparePassword(currentPassword))) {
    return response.status(401).json({ message: 'Current password is incorrect.' })
  }

  user.password = newPassword
  await user.save()
  return response.status(200).json({ message: 'Password changed successfully.' })
}

export async function requestPasswordReset(request, response) {
  const genericResponse = { message: 'If an account exists for that email, a reset link will be sent.' }
  const email = request.body?.email
  if (!validEmail(email)) return response.status(400).json({ message: 'Enter a valid email address.' })

  const normalizedEmail = email.trim().toLowerCase()
  const user = await User.findOne({ email: normalizedEmail })
  if (!user) return response.status(200).json({ message: genericResponse.message })

  const rawToken = randomBytes(32).toString('hex')
  user.resetTokenHash = createHash('sha256').update(rawToken).digest('hex')
  user.resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000)
  await user.save()

  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
  const resetUrl = `${frontendUrl}/reset-password/${rawToken}`
  try {
    await sendPasswordResetEmail(user.email, resetUrl)
  } catch (error) {
    user.resetTokenHash = undefined
    user.resetTokenExpires = undefined
    await user.save()
    error.status = 503
    error.message = 'Password reset email could not be sent. Please try again later.'
    throw error
  }

  return response.status(200).json({ message: genericResponse.message })
}

export async function resetPassword(request, response) {
  const { token } = request.params
  const { password } = request.body || {}
  if (!/^[a-f0-9]{64}$/i.test(token || '')) {
    return response.status(400).json({ message: 'The reset token is invalid or expired.' })
  }
  if (typeof password !== 'string' || password.length < 8 || passwordByteLength(password) > 72) {
    return response.status(400).json({ message: 'Password must be 8 or more characters and no more than 72 bytes.' })
  }

  const resetTokenHash = createHash('sha256').update(token).digest('hex')
  const user = await User.findOne({ resetTokenHash, resetTokenExpires: { $gt: Date.now() } })
    .select('+resetTokenHash +resetTokenExpires')
  if (!user) return response.status(400).json({ message: 'The reset token is invalid or expired.' })

  user.password = password
  user.resetTokenHash = undefined
  user.resetTokenExpires = undefined
  await user.save()
  return response.status(200).json({ message: 'Password updated. You can now sign in.' })
}