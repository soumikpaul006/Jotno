import mongoose from 'mongoose'
import { createApp } from './app.js'
import Registration from './Registration.js'

const { MONGODB_URI, PORT = 5001 } = process.env

if (!MONGODB_URI) {
  console.error('MONGODB_URI is not set. Copy server/.env.example to server/.env and fill it in.')
  process.exit(1)
}

try {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message)
  process.exit(1)
}

const app = createApp({ save: (data) => Registration.create(data) })
app.listen(PORT, () => console.log(`Jotno server is running on http://localhost:${PORT}`))
