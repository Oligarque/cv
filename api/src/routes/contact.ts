import { Router } from 'express'
import type { ContactPayload } from '../types.js'
import { resolveTarget } from '../config/contact-targets.js'
import { sendContactEmail } from '../services/mailer.js'
import {
  contactBodySchema,
  entryKeySchema,
  zodToFieldErrors,
} from '../validators/contact.js'
import { HttpError } from '../utils/http-error.js'

export const contactRouter = Router()

contactRouter.post('/v1/contact/:entryKey', async (req, res, next) => {
  try {
    const entryResult = entryKeySchema.safeParse(req.params.entryKey)
    if (!entryResult.success) {
      throw new HttpError(
        400,
        'VALIDATION_ERROR',
        'Entry key invalide.',
        { entryKey: 'Entry key invalide.' },
      )
    }

    const bodyResult = contactBodySchema.safeParse(req.body)
    if (!bodyResult.success) {
      throw new HttpError(
        400,
        'VALIDATION_ERROR',
        'Certains champs sont invalides.',
        zodToFieldErrors(bodyResult.error),
      )
    }

    const entryKey = entryResult.data
    const payload = bodyResult.data as ContactPayload

    const recipient = resolveTarget(entryKey)
    if (!recipient) {
      throw new HttpError(
        404,
        'ENTRY_NOT_FOUND',
        `Aucun recipient configure pour entry '${entryKey}'.`,
      )
    }

    await sendContactEmail({
      to: recipient,
      entryKey,
      requestId: req.requestId,
      payload,
    })

    res.status(200).json({
      ok: true,
      message: 'Votre message a bien ete envoye.',
      requestId: req.requestId,
    })
  } catch (error) {
    next(error)
  }
})

contactRouter.all('/v1/contact/:entryKey', (req, _res, next) => {
  next(new HttpError(405, 'METHOD_NOT_ALLOWED', 'Methode non autorisee.'))
})
