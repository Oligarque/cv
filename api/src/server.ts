import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler } from './middleware/error-handler.js'
import { notFoundHandler } from './middleware/not-found.js'
import { requestIdMiddleware } from './middleware/request-id.js'
import { contactRouter } from './routes/contact.js'
import { healthRouter } from './routes/health.js'

const app = express()

app.use(requestIdMiddleware)
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true)
        return
      }

      const exactMatch = env.allowedOrigins.includes(origin)
      const regexMatch = env.allowedOriginRegex.some((regex) => regex.test(origin))

      if (exactMatch || regexMatch) {
        callback(null, true)
        return
      }

      callback(new Error('CORS_BLOCKED'))
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'X-Request-Id'],
    credentials: false,
  }),
)

app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: false }))

app.use(env.apiBasePath, healthRouter)
app.use(env.apiBasePath, contactRouter)

app.use(notFoundHandler)
app.use(errorHandler)

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`[api] running on port ${env.port}`)
})
