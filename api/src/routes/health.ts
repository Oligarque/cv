import { Router } from 'express'
import { listTargets } from '../config/contact-targets.js'

export const healthRouter = Router()

healthRouter.get('/health', (req, res) => {
  res.status(200).json({
    ok: true,
    service: 'rivierenathan-api',
    message: 'healthy',
    targets: listTargets(),
    requestId: req.requestId,
  })
})
