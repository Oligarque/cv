import type { Request, Response } from 'express'

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    ok: false,
    code: 'NOT_FOUND',
    message: 'Route introuvable.',
    requestId: req.requestId,
  })
}
