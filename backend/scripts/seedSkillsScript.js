import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import { seedSkills } from '../utils/seedSkills.js'

try {
  const connected = await connectDB()
  if (!connected) throw new Error('Could not connect to MongoDB. Check MONGO_URI.')

  const count = await seedSkills()
  console.log(`Upserted ${count} skills.`)
} catch (error) {
  console.error('Skill seeding failed:', error.message)
  process.exitCode = 1
} finally {
  if (mongoose.connection.readyState !== 0) await mongoose.connection.close()
}
