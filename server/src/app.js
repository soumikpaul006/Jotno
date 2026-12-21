import path from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import express from 'express'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import mongoose from 'mongoose'
import { validateRegistration } from './validate.js'

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist')

// `save` stores one registration. It is passed in so tests can replace it.
export function createApp({ save }) {
  const app = express()

  // One proxy sits in front of the app on hosts such as Render, so the rate
  // limit sees the visitor's address and not the proxy's.
  app.set('trust proxy', 1)

  app.use(
    helmet({
      contentSecurityPolicy: {
        // docs.google.com is only needed if you switch to a Google Form.
        directives: { 'frame-src': ["'self'", 'https://docs.google.com'] },
      },
    }),
  )
  app.use(express.json({ limit: '20kb' }))

  app.get('/api/health', (req, res) => {
    const connected = mongoose.connection.readyState === 1
    res.status(connected ? 200 : 503).json({ ok: connected })
  })

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many attempts from this connection. Try again in 15 minutes.' },
  })

  app.post('/api/registrations', limiter, async (req, res) => {
    // Hidden field that people never see. If it is filled in, a bot sent this.
    if (req.body?.website) return res.status(201).json({ ok: true })

    const { data, errors, ok } = validateRegistration(req.body)
    if (!ok) return res.status(400).json({ error: 'Check the highlighted fields.', errors })

    await save(data)
    res.status(201).json({ ok: true })
  })

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))

  // In production this server also serves the built React app.
  if (existsSync(DIST)) {
    app.use(express.static(DIST))
    app.get('/{*path}', (req, res) => res.sendFile(path.join(DIST, 'index.html')))
  }

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    const status = err.status >= 400 && err.status < 500 ? err.status : 500
    if (status === 500) console.error(err)
    res.status(status).json({
      error:
        status === 500
          ? 'Your registration was not saved. Try again in a few minutes.'
          : 'That request could not be read.',
    })
  })

  return app
}
