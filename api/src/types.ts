export type ContactPayload = {
  firstname: string
  name: string
  email: string
  phone?: string
  message: string
}

export type ContactSuccessResponse = {
  ok: true
  message: string
  requestId: string
}

export type ContactErrorResponse = {
  ok: false
  code: string
  message: string
  requestId?: string
  fieldErrors?: Record<string, string>
}

declare global {
  namespace Express {
    interface Request {
      requestId: string
    }
  }
}

export {}
