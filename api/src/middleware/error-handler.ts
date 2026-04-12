import type { NextFunction, Request, Response } from 'express'
import { HttpError } from '../utils/http-error.js'

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof HttpError) {
    res.status(err.status).json({
      ok: false,
      code: err.code,
      message: err.message,
      fieldErrors: err.fieldErrors,
      requestId: req.requestId,
    })
    return
  }

  if (err instanceof Error && err.message === 'CORS_BLOCKED') {
    res.status(403).json({
      ok: false,
      code: 'CORS_BLOCKED',
      message: 'Origine non autorisee.',
      requestId: req.requestId,
    })
    return
  }

  res.status(500).json({
    ok: false,
    code: 'INTERNAL_ERROR',
    message: 'Une erreur est survenue cote serveur.',
    requestId: req.requestId,
  })
}
