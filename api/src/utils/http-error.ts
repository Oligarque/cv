export class HttpError extends Error {
  public readonly status: number
  public readonly code: string
  public readonly fieldErrors?: Record<string, string>

  constructor(
    status: number,
    code: string,
    message: string,
    fieldErrors?: Record<string, string>,
  ) {
    super(message)
    this.status = status
    this.code = code
    this.fieldErrors = fieldErrors
  }
}
