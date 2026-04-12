import { z } from 'zod'

const nonEmpty = (message: string) => z.string().trim().min(1, message)

export const entryKeySchema = z
  .string()
  .trim()
  .min(1)
  .regex(/^[a-zA-Z0-9_-]+$/)

export const contactBodySchema = z.object({
  firstname: nonEmpty('Le prenom est requis.'),
  name: nonEmpty('Le nom est requis.'),
  email: nonEmpty("L'email est requis.").email('Adresse email invalide.'),
  phone: z.string().trim().optional(),
  message: nonEmpty('Le message est requis.'),
})

export function zodToFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {}

  for (const issue of error.issues) {
    const fieldName = issue.path[0]
    if (typeof fieldName === 'string' && !fieldErrors[fieldName]) {
      fieldErrors[fieldName] = issue.message
    }
  }

  return fieldErrors
}
