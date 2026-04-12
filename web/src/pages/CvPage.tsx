import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { FormEvent } from 'react'
import Footer from '../components/cv/layout/Footer'
import Navbar from '../components/cv/layout/Navbar'
import type {
  ContactApiErrorResponse,
  ContactErrors,
  ContactForm,
  ContactResponse,
  SubmitStatus,
} from '../components/cv/model/types'
import { CONTACT_CONTENT } from '../components/cv/model/cv.data'
import AboutSection from '../components/cv/sections/AboutSection'
import ContactSection from '../components/cv/sections/ContactSection'
import EducationSection from '../components/cv/sections/EducationSection'
import ExperienceSection from '../components/cv/sections/ExperienceSection'
import HobbiesSection from '../components/cv/sections/HobbiesSection'
import PortfolioSection from '../components/cv/sections/PortfolioSection'
import SkillsSection from '../components/cv/sections/SkillsSection'
import '../cv.css'

const initialForm: ContactForm = {
  firstname: '',
  name: '',
  email: '',
  phone: '',
  message: '',
}

const initialErrors: ContactErrors = {
  firstnameError: '',
  nameError: '',
  emailError: '',
  phoneError: '',
  messageError: '',
}

const initialSubmitStatus: SubmitStatus = 'idle'

function validateForm(form: ContactForm): ContactErrors {
  const nextErrors: ContactErrors = { ...initialErrors }

  if (!form.firstname.trim()) {
    nextErrors.firstnameError = 'Veuillez renseigner votre prenom !'
  }

  if (!form.name.trim()) {
    nextErrors.nameError = 'Veuillez indiquer votre nom !'
  }

  if (!form.email.trim()) {
    nextErrors.emailError = 'Veuillez renseigner votre email !'
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    nextErrors.emailError = 'Entrez un email valide !'
  }

  if (!form.message.trim()) {
    nextErrors.messageError = "Qu'est-ce que tu veux me dire ?"
  }

  return nextErrors
}

function CvPage() {
  const location = useLocation()
  const [form, setForm] = useState<ContactForm>(initialForm)
  const [errors, setErrors] = useState<ContactErrors>(initialErrors)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>(initialSubmitStatus)
  const [submitMessage, setSubmitMessage] = useState('')

  // Auto-scroll to portfolio section when navigating from other pages
  useEffect(() => {
    if (location.hash === '#portfolio') {
      setTimeout(() => {
        const portfolioElement = document.getElementById('portfolio')
        if (portfolioElement) {
          portfolioElement.scrollIntoView({ behavior: 'smooth' })
        }
      }, 0)
    }
  }, [location.hash])

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault()
    const target = document.querySelector(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState(null, '', targetId)
    }
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()

    const validationErrors = validateForm(form)
    const hasValidationErrors = Object.values(validationErrors).some(Boolean)

    if (hasValidationErrors) {
      setErrors(validationErrors)
      setSubmitStatus('validation-error')
      setSubmitMessage(CONTACT_CONTENT.submitValidationMessage)
      return
    }

    setErrors(initialErrors)
    setSubmitStatus('submitting')
    setSubmitMessage('')
    setIsSubmitting(true)

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? CONTACT_CONTENT.apiBaseUrl
    const contactPath = import.meta.env.VITE_CONTACT_ENDPOINT_PATH ?? CONTACT_CONTENT.apiPath
    const endpoint = new URL(contactPath, apiBaseUrl).toString()
    const payload = {
      firstname: form.firstname.trim(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = (await response.json()) as ContactResponse

      if (response.ok && data.ok) {
        setSubmitStatus('success')
        setSubmitMessage(data.message || CONTACT_CONTENT.submitSuccessMessage)
        setErrors(initialErrors)
        setForm(initialForm)
      } else {
        const errorData = data as ContactApiErrorResponse
        const fieldErrors = errorData.fieldErrors ?? {}

        setErrors({
          firstnameError: fieldErrors.firstname || '',
          nameError: fieldErrors.name || '',
          emailError: fieldErrors.email || '',
          phoneError: fieldErrors.phone || '',
          messageError: fieldErrors.message || '',
        })

        if (response.status >= 400 && response.status < 500) {
          setSubmitStatus('validation-error')
          setSubmitMessage(errorData.message || CONTACT_CONTENT.submitValidationMessage)
        } else {
          setSubmitStatus('network-error')
          setSubmitMessage(errorData.message || CONTACT_CONTENT.submitErrorMessage)
        }
      }
    } catch {
      setSubmitStatus('network-error')
      setSubmitMessage(CONTACT_CONTENT.submitNetworkErrorMessage)
      setErrors(initialErrors)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Navbar onAnchorClick={handleAnchorClick} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <PortfolioSection />
      <HobbiesSection />
      <ContactSection
        form={form}
        setForm={setForm}
        errors={errors}
        isSubmitting={isSubmitting}
        submitStatus={submitStatus}
        submitMessage={submitMessage}
        onSubmit={handleSubmit}
      />
      <Footer onAnchorClick={handleAnchorClick} />
    </>
  )
}

export default CvPage
