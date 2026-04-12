import dotenv from 'dotenv'

dotenv.config()

function parseCsv(value: string | undefined): string[] {
  if (!value) {
    return []
  }
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function parseBool(value: string | undefined, fallback: boolean): boolean {
  if (!value) {
    return fallback
  }
  return value.toLowerCase() === 'true'
}

function parseRegexList(value: string | undefined): RegExp[] {
  return parseCsv(value)
    .map((pattern) => {
      try {
        return new RegExp(pattern)
      } catch {
        return null
      }
    })
    .filter((item): item is RegExp => item !== null)
}

function normalizeBasePath(value: string | undefined): string {
  const raw = (value ?? '/cv-api').trim()
  if (!raw || raw === '/') {
    return ''
  }

  const withLeadingSlash = raw.startsWith('/') ? raw : `/${raw}`
  return withLeadingSlash.replace(/\/+$/, '')
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 8080),
  apiBasePath: normalizeBasePath(process.env.API_BASE_PATH),

  allowedOrigins: parseCsv(process.env.ALLOWED_ORIGINS),
  allowedOriginRegex: parseRegexList(process.env.ALLOWED_ORIGIN_REGEX),

  contactTargetsRaw: process.env.CONTACT_TARGETS ?? '',
  contactDefaultTo: process.env.CONTACT_DEFAULT_TO,

  smtp: {
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: parseBool(process.env.SMTP_SECURE, false),
    user: process.env.SMTP_USER ?? '',
    pass: process.env.SMTP_PASS ?? '',
    from: process.env.SMTP_FROM ?? '',
  },
}
