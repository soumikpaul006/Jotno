import mongoose from 'mongoose'
import { createApp } from './app.js'
import Registration from './Registration.js'

// Vercel starts this file on demand and does not run index.js, so the database
// connection is opened by the first request and reused by the ones after it.
let connecting

function connect() {
  if (mongoose.connection.readyState === 1) return
  connecting ??= mongoose
    .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
    .finally(() => (connecting = undefined))
  return connecting
}

const app = createApp({ save: (data) => Registration.create(data) })

export default async function handler(req, res) {
  try {
    if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set in Vercel.')
    await connect()
  } catch (err) {
    console.error('Could not connect to MongoDB:', err.message)
    res.statusCode = 503
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Your registration was not saved. Try again in a few minutes.' }))
    return
  }
  app(req, res)
}
