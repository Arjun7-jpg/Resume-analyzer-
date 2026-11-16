import mongoose from 'mongoose'

mongoose.connection.on('error', (error) => {
  console.error('MongoDB connection error:', error.message)
})

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB connection lost.')
})

export async function connectDB(uri = process.env.MONGO_URI) {
  if (!uri) {
    console.warn('MONGO_URI is not set. Authentication endpoints are unavailable.')
    return false
  }

  try {
    await mongoose.connect(uri)
    console.log('MongoDB connected')
    return true
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    return false
  }
}