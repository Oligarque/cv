import type { NextFunction, Request, Response } from 'express'
import { createRequestId } from '../utils/request-id.js'

export function requestIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  req.requestId = req.header('x-request-id') || createRequestId()
  res.setHeader('x-request-id', req.requestId)
  next()
}
