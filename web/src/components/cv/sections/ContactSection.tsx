import type {
  ContactErrors,
  ContactForm,
  ContactFormSetter,
  ContactSubmitHandler,
  SubmitStatus,
} from '../model/types'
import { CONTACT_CONTENT } from '../model/cv.data'
import RichText from '../ui/RichText'

type ContactSectionProps = {
  form: ContactForm
  setForm: ContactFormSetter
  errors: ContactErrors
  isSubmitting: boolean
  submitStatus: SubmitStatus
  submitMessage: string
  onSubmit: ContactSubmitHandler
}

function ContactSection({
  form,
  setForm,
  errors,
  isSubmitting,
  submitStatus,
  submitMessage,
  onSubmit,
}: ContactSectionProps) {
  const showStatus = submitMessage.trim().length > 0

  return (
    <section id="contact">
      <div className="container">
        <div className="white-divider"></div>
        <div className="heading"><h2>{CONTACT_CONTENT.title}</h2></div>
        {showStatus && (
          <div className={`contact-status contact-status--${submitStatus}`} role="status" aria-live="polite">
            {submitMessage}
          </div>
        )}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <form id="contact-form" method="post" action="" role="form" onSubmit={onSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <label htmlFor="firstname">{CONTACT_CONTENT.labels.firstname}</label>
                  <input
                    id="firstname"
                    type="text"
                    name="firstname"
                    className={`form-control ${errors.firstnameError ? 'is-invalid' : ''}`}
                    placeholder={CONTACT_CONTENT.placeholders.firstname}
                    value={form.firstname}
                    aria-invalid={Boolean(errors.firstnameError)}
                    onChange={(e) => setForm((prev) => ({ ...prev, firstname: e.target.value }))}
                  />
                  <p className="comments">{errors.firstnameError}</p>
                </div>
                <div className="col-md-6">
                  <label htmlFor="name">{CONTACT_CONTENT.labels.name}</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className={`form-control ${errors.nameError ? 'is-invalid' : ''}`}
                    placeholder={CONTACT_CONTENT.placeholders.name}
                    value={form.name}
                    aria-invalid={Boolean(errors.nameError)}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  />
                  <p className="comments">{errors.nameError}</p>
                </div>
                <div className="col-md-6">
                  <label htmlFor="email">{CONTACT_CONTENT.labels.email}</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className={`form-control ${errors.emailError ? 'is-invalid' : ''}`}
                    placeholder={CONTACT_CONTENT.placeholders.email}
                    value={form.email}
                    aria-invalid={Boolean(errors.emailError)}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  />
                  <p className="comments">{errors.emailError}</p>
                </div>
                <div className="col-md-6">
                  <label htmlFor="phone">{CONTACT_CONTENT.labels.phone}</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    className={`form-control ${errors.phoneError ? 'is-invalid' : ''}`}
                    placeholder={CONTACT_CONTENT.placeholders.phone}
                    value={form.phone}
                    aria-invalid={Boolean(errors.phoneError)}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  />
                  <p className="comments">{errors.phoneError}</p>
                </div>
                <div className="col-12">
                  <label htmlFor="message">{CONTACT_CONTENT.labels.message}</label>
                  <textarea
                    id="message"
                    name="message"
                    className={`form-control ${errors.messageError ? 'is-invalid' : ''}`}
                    style={{ height: '200px' }}
                    placeholder={CONTACT_CONTENT.placeholders.message}
                    value={form.message}
                    aria-invalid={Boolean(errors.messageError)}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  ></textarea>
                  <p className="comments">{errors.messageError}</p>
                </div>
                <div className="col-12">
                  <p className="blue"><RichText segments={CONTACT_CONTENT.requiredNote} /></p>
                </div>
                <div className="col-12">
                  <input
                    type="submit"
                    className="button1"
                    value={isSubmitting ? CONTACT_CONTENT.submitPending : CONTACT_CONTENT.submitDefault}
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                  />
                </div>
                {submitStatus === 'success' && (
                  <div className="col-12">
                    <p className="thank-you">{submitMessage}</p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
