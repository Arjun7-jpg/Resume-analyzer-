import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export function requireDatabase(_request, response, next) {
  if (mongoose.connection.readyState !== 1) {
    return response.status(503).json({ message: 'Database is unavailable. Please try again later.' })
  }
  return next()
}

export async function requireAuth(request, response, next) {
  const authorization = request.get('authorization') || ''
  const match = authorization.match(/^Bearer\s+(.+)$/i)
  if (!match) return response.status(401).json({ message: 'A Bearer token is required.' })
  if (!process.env.JWT_SECRET) return response.status(503).json({ message: 'Authentication is not configured.' })

  let payload
  try {
    payload = jwt.verify(match[1], process.env.JWT_SECRET)
  } catch {
    return response.status(401).json({ message: 'The token is invalid or expired.' })
  }

  if (mongoose.connection.readyState !== 1) {
    return response.status(503).json({ message: 'Database is unavailable. Please try again later.' })
  }

  const user = await User.findById(payload.sub)
  if (!user) return response.status(401).json({ message: 'The token is invalid or expired.' })

  request.user = user
  return next()
}