import type { Dispatch, FormEvent, MouseEvent, SetStateAction } from 'react'

export type AnchorClickHandler = (
  event: MouseEvent<HTMLAnchorElement>,
  targetId: string,
) => void

export type ContactForm = {
  firstname: string
  name: string
  email: string
  phone: string
  message: string
}

export type ContactErrors = {
  firstnameError: string
  nameError: string
  emailError: string
  phoneError: string
  messageError: string
}

export type ContactApiSuccessResponse = {
  ok: true
  message: string
  requestId: string
}

export type ContactApiErrorResponse = {
  ok: false
  code: string
  message: string
  requestId?: string
  fieldErrors?: Partial<Record<keyof ContactForm, string>> & {
    entryKey?: string
  }
}

export type ContactResponse = ContactApiSuccessResponse | ContactApiErrorResponse

export type ContactFormSetter = Dispatch<SetStateAction<ContactForm>>

export type ContactSubmitHandler = (event: FormEvent<HTMLFormElement>) => void

export type TextSegment = {
  text: string
  kind?: 'plain' | 'lang' | 'strong'
}

export type NavItem = {
  id: string
  label: string
}

export type AboutData = {
  profileImage: string
  profileAlt: string
  title: string
  subtitle: string
  cvHref: string
  cvLabel: string
  paragraphs: TextSegment[][]
}

export type SkillItemData = {
  title: string
  description: TextSegment[]
}

export type SkillCategoryData = {
  title: string
  items: SkillItemData[]
}

export type ExperienceData = {
  organization: string
  role: string
  period: string
  tasks: string[]
  inverted?: boolean
}

export type EducationData = {
  period: string
  school: string
  degree: string
  details: string[]
  withAward?: boolean
}

export type PortfolioSubItem = {
  label: string
  href: string
}

export type PortfolioData = {
  imageSrc: string
  alt: string
  mode?: 'spa' | 'legacy'
  href?: string
  label?: string
  subItems?: PortfolioSubItem[]
}

export type ContactContent = {
  apiBaseUrl: string
  apiPath: string
  title: string
  labels: {
    firstname: string
    name: string
    email: string
    phone: string
    message: string
  }
  placeholders: {
    firstname: string
    name: string
    email: string
    phone: string
    message: string
  }
  requiredNote: TextSegment[]
  submitDefault: string
  submitPending: string
  submitSuccessMessage: string
  submitValidationMessage: string
  submitErrorMessage: string
  submitNetworkErrorMessage: string
}

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'validation-error' | 'network-error'

export type HobbyData = {
  title: string
  description: string
}
