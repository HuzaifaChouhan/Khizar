import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, LoaderCircle, Send } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { contactEnquiry } from '../../data/contactData.js'

const INITIAL_VALUES = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+?[\d\s().-]+$/
// No backend is connected. This delay only shows the loading state.
const DEMO_SUBMIT_DELAY = 600

const getFieldError = (name, value) => {
  const trimmed = value.trim()

  switch (name) {
    case 'fullName':
      return trimmed ? '' : 'Please enter your full name.'
    case 'email':
      if (!trimmed) return 'Please enter your email address.'
      return EMAIL_PATTERN.test(trimmed) ? '' : 'Enter a valid email address.'
    case 'phone': {
      if (!trimmed) return ''
      const digits = trimmed.replace(/\D/g, '')
      return PHONE_PATTERN.test(trimmed) && digits.length >= 7 && digits.length <= 15
        ? ''
        : 'Enter a valid phone number (7-15 digits).'
    }
    case 'subject':
      return trimmed ? '' : 'Please enter a subject.'
    case 'message':
      return trimmed ? '' : 'Please enter your message.'
    default:
      return ''
  }
}

const validateForm = (values) =>
  Object.keys(INITIAL_VALUES).reduce((nextErrors, name) => {
    const error = getFieldError(name, values[name])
    if (error) nextErrors[name] = error
    return nextErrors
  }, {})

function Field({
  name,
  label,
  value,
  onChange,
  error,
  optional = false,
  type = 'text',
  inputMode,
  autoComplete,
  placeholder,
  multiline = false,
  rows,
}) {
  const controlClass = `mt-2 w-full rounded-md border bg-white px-4 text-sm text-navy shadow-[0_1px_2px_rgba(11,22,40,0.04)] placeholder:text-slate-400 transition-colors duration-300 focus:outline-none focus:ring-2 ${
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
      : 'border-slate-200 focus:border-gold focus:ring-gold/30'
  } ${multiline ? 'min-h-[168px] resize-y py-3' : 'h-12'}`

  const controlProps = {
    id: name,
    name,
    value,
    onChange,
    required: !optional,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? `${name}-error` : undefined,
    placeholder,
    autoComplete,
    className: controlClass,
  }

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-navy">
        {label}
        {optional ? (
          <>
            {' '}
            <span className="ml-1 text-xs font-normal text-slate-500">(Optional)</span>
          </>
        ) : (
          <>
            {' '}
            <span className="text-gold-muted" aria-hidden="true">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </label>

      {multiline ? (
        <textarea {...controlProps} rows={rows} />
      ) : (
        <input {...controlProps} type={type} inputMode={inputMode} />
      )}

      {error && (
        <p
          id={`${name}-error`}
          role="alert"
          className="mt-2 flex items-start gap-1.5 text-sm leading-snug text-red-600"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactEnquiryForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const formRef = useRef(null)
  const submitLock = useRef(false)

  const isSubmitting = status === 'submitting'

  const handleChange = (event) => {
    const { name, value } = event.target

    setValues((current) => ({ ...current, [name]: value }))

    if (status === 'success') setStatus('idle')

    if (errors[name]) {
      const nextError = getFieldError(name, value)
      setErrors((current) => {
        const next = { ...current }
        if (nextError) next[name] = nextError
        else delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitLock.current) return

    const nextErrors = validateForm(values)
    setErrors(nextErrors)

    const firstErrorField = Object.keys(nextErrors)[0]
    if (firstErrorField) {
      setStatus('idle')
      requestAnimationFrame(() => {
        formRef.current?.querySelector(`[name="${firstErrorField}"]`)?.focus()
      })
      return
    }

    submitLock.current = true
    setStatus('submitting')

    await new Promise((resolve) => setTimeout(resolve, DEMO_SUBMIT_DELAY))

    submitLock.current = false
    setValues(INITIAL_VALUES)
    setErrors({})
    setStatus('success')
  }

  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={contactEnquiry.eyebrow} title={contactEnquiry.title} />

        <Reveal delay={0.14}>
          <div className="mx-auto mt-6 flex max-w-2xl justify-center text-center">
            <p className="text-base leading-relaxed text-steel/85 sm:text-lg">
              {contactEnquiry.description}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mx-auto mt-10 max-w-4xl lg:mt-12">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
            className="relative overflow-hidden rounded-sm border border-slate-200 bg-white p-6 shadow-[0_28px_60px_-32px_rgba(11,22,40,0.35)] sm:p-8 lg:p-10"
          >
            <span className="absolute inset-x-0 top-0 h-[3px] bg-gold" aria-hidden="true" />

            {status === 'success' && (
              <div className="mb-6 flex items-start gap-3 rounded-sm border border-gold/60 bg-gold/10 p-4 text-navy sm:p-5">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-gold-muted"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base font-bold text-navy">Demonstration only</p>
                  <p className="mt-1 text-sm leading-relaxed text-steel">
                    Your enquiry was not sent. This form is not connected to a backend yet. No
                    email was delivered, and KHIZAR FORGE AND FITTINGS has not received your
                    message.
                  </p>
                </div>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-6">
              <Field
                name="fullName"
                label="Full Name"
                value={values.fullName}
                onChange={handleChange}
                error={errors.fullName}
                autoComplete="name"
                placeholder="Enter your full name"
              />

              <Field
                name="companyName"
                label="Company Name"
                optional
                value={values.companyName}
                onChange={handleChange}
                autoComplete="organization"
                placeholder="Enter your company name"
              />

              <Field
                name="email"
                label="Email Address"
                type="email"
                inputMode="email"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                autoComplete="email"
                placeholder="Enter your email address"
              />

              <Field
                name="phone"
                label="Phone Number"
                optional
                type="tel"
                inputMode="tel"
                value={values.phone}
                onChange={handleChange}
                error={errors.phone}
                autoComplete="tel"
                placeholder="Enter your phone number"
              />

              <div className="sm:col-span-2">
                <Field
                  name="subject"
                  label="Subject"
                  value={values.subject}
                  onChange={handleChange}
                  error={errors.subject}
                  placeholder="Enter a subject"
                />
              </div>

              <div className="sm:col-span-2">
                <Field
                  name="message"
                  label="Message"
                  multiline
                  rows={6}
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                  placeholder="Write your message"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="btn btn-gold group w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={17} aria-hidden="true" className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

              <p className="text-xs leading-relaxed text-slate-500">
                Fields marked{' '}
                <span className="text-gold-muted" aria-hidden="true">
                  *
                </span>{' '}
                are required.
              </p>
            </div>

            <SectionNote theme="light">
              This form is a front-end demonstration. It is not connected to a backend yet, so your
              message will not be sent.
            </SectionNote>

            <p className="sr-only" role="status" aria-live="polite">
              {isSubmitting
                ? 'Submitting your enquiry.'
                : status === 'success'
                  ? 'Demonstration only. Your enquiry was not sent because this form is not connected to a backend.'
                  : ''}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
