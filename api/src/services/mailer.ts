import nodemailer from 'nodemailer'
import { env } from '../config/env.js'
import type { ContactPayload } from '../types.js'

const transporter = nodemailer.createTransport({
  host: env.smtp.host,
  port: env.smtp.port,
  secure: env.smtp.secure,
  auth: {
    user: env.smtp.user,
    pass: env.smtp.pass,
  },
})

type SendArgs = {
  to: string
  entryKey: string
  requestId: string
  payload: ContactPayload
}

export async function sendContactEmail(args: SendArgs): Promise<void> {
  const { to, entryKey, requestId, payload } = args

  const phonePart = payload.phone?.trim() ? `\nTelephone: ${payload.phone}` : ''
  const text = [
    `Entry: ${entryKey}`,
    `RequestId: ${requestId}`,
    `Prenom: ${payload.firstname}`,
    `Nom: ${payload.name}`,
    `Email: ${payload.email}`,
    `${phonePart ? `Telephone: ${payload.phone}` : 'Telephone: (non renseigne)'}`,
    '',
    'Message:',
    payload.message,
  ].join('\n')

  await transporter.sendMail({
    from: env.smtp.from,
    to,
    replyTo: payload.email,
    subject: `[${entryKey}] Nouveau message de contact`,
    text,
  })
}
