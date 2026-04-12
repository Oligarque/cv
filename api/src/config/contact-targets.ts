import { env } from './env.js'

function parseTargets(raw: string): Map<string, string> {
  const map = new Map<string, string>()

  raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .forEach((entry) => {
      const [key, email] = entry.split(':').map((part) => part.trim())
      if (key && email) {
        map.set(key, email)
      }
    })

  return map
}

const targets = parseTargets(env.contactTargetsRaw)

export function resolveTarget(entryKey: string): string | undefined {
  return targets.get(entryKey) ?? env.contactDefaultTo
}

export function listTargets(): Record<string, string> {
  return Object.fromEntries(targets.entries())
}
