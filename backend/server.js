import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import { connectDB } from './config/db.js'

// Routes
import analysisRoutes from './routes/analysisRoutes.js'
import authRoutes from './routes/authRoutes.js'
import resumeRoutes from './routes/resumeRoutes.js'
import analyzeRoutes from './routes/analyzeRoutes.js'
import jobRoutes from './routes/jobRoutes.js'
import aiRoutes from './routes/aiRoutes.js'
import skillGapRoutes from './routes/skillGapRoutes.js'
import skillRoutes from './routes/skillRoutes.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

// ==========================================
// BULLETPROOF CORS (allows ANY localhost port in dev)
// ==========================================
const prodOrigin = process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/$/, '') : null

const isAllowedOrigin = (origin) => {
  if (!origin) return true // mobile apps, Postman, curl
  if (prodOrigin && origin === prodOrigin) return true // your Vercel URL in production
  // In development, trust any localhost / 127.0.0.1 on any port (5173, 5175, etc.)
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
}

app.use(cors({
  origin: function (origin, callback) {
    if (isAllowedOrigin(origin)) return callback(null, true)
    console.log('🚫 CORS BLOCKED ORIGIN:', origin)
    callback(new Error('Not allowed by CORS'))
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

// ==========================================
// MIDDLEWARE & ROUTES
// ==========================================
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }))

app.use('/api/auth', authRoutes)
app.use('/api/analysis', analysisRoutes)
app.use('/api/resumes', resumeRoutes)
app.use('/api/analyze', analyzeRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/skill-gap', skillGapRoutes)
app.use('/api/skills', skillRoutes)

// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================
app.use((error, _request, response, _next) => {
  const status = error.status
    || (error.code === 11000 ? 409
    : error.code === 'LIMIT_FILE_SIZE' ? 413
    : error.code?.startsWith('LIMIT_') ? 400
    : error instanceof SyntaxError ? 400
    : error.name === 'ValidationError' || error.name === 'CastError' ? 400
    : error.name?.includes('Mongoose') || error.name?.startsWith('Mongo') ? 503
    : 500)

  if (status >= 500) console.error('🔥 SERVER ERROR:', error)

  const message = status === 500
    ? 'Something went wrong. Please try again.'
    : status === 503
      ? 'Database or dependent service is unavailable. Please try again later.'
      : error.message

  return response.status(status).json({ message })
})

// ==========================================
// DB + START
// ==========================================
try {
  await connectDB()
  app.listen(port, () => console.log(`✅ API listening on http://localhost:${port}`))
} catch (error) {
  console.error('❌ Failed to connect to database:', error.message)
  process.exit(1)
}