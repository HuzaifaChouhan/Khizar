import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Info, LoaderCircle, Send } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import {
  CustomerInformation,
  ProductRequirements,
  DeliveryRequirements,
  AdditionalInformation,
} from './RFQSections.jsx'
import DocumentUpload from './DocumentUpload.jsx'
import RFQReview from './RFQReview.jsx'
import { rfqIntro, rfqUpload } from '../../data/rfqData.js'
import {
  INITIAL_ADDITIONAL,
  INITIAL_CUSTOMER,
  INITIAL_DELIVERY,
  createProductEntry,
  getCustomerFieldError,
  getDeliveryFieldError,
  getFileError,
  getProductFieldError,
  getTodayIso,
  validateCustomer,
  validateDelivery,
  validateProducts,
  validateUpload,
} from './rfqValidation.js'

const STEPS = [
  { id: 'customer', title: 'Customer Information' },
  { id: 'products', title: 'Product Requirements' },
  { id: 'delivery', title: 'Quantity & Delivery' },
  { id: 'drawings', title: 'Drawings & Additional Info' },
  { id: 'review', title: 'Review & Submit' },
]

// No backend is connected. This delay only shows the loading state.
const DEMO_SUBMIT_DELAY = 600
const DELIVERY_FIELDS = Object.keys(INITIAL_DELIVERY)

const getStepForError = (key) => {
  if (key.startsWith('product-')) return 1
  if (DELIVERY_FIELDS.includes(key)) return 2
  if (key === 'files') return 3
  return 0
}

export default function RFQForm() {
  const [step, setStep] = useState(0)
  const [customer, setCustomer] = useState(INITIAL_CUSTOMER)
  const [products, setProducts] = useState(() => [createProductEntry('1')])
  const [delivery, setDelivery] = useState(INITIAL_DELIVERY)
  const [additional, setAdditional] = useState(INITIAL_ADDITIONAL)
  const [files, setFiles] = useState([])
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const formRef = useRef(null)
  const submitLock = useRef(false)
  const nextProductIdRef = useRef(2)
  const fileIdRef = useRef(0)
  const todayIso = getTodayIso()

  const isSubmitting = status === 'submitting'
  const isSuccess = status === 'success'

  const markEdited = () => {
    if (status === 'success') setStatus('idle')
  }

  const updateError = (name, nextError) => {
    setErrors((current) => {
      if (!current[name] && !nextError) return current
      const next = { ...current }
      if (nextError) next[name] = nextError
      else delete next[name]
      return next
    })
  }

  const handleCustomerChange = (event) => {
    const { name, value } = event.target
    markEdited()
    setCustomer((current) => ({ ...current, [name]: value }))
    if (errors[name]) updateError(name, getCustomerFieldError(name, value))
  }

  const handleProductChange = (id, field, value) => {
    markEdited()
    setProducts((current) =>
      current.map((product) =>
        product.id === id
          ? {
              ...product,
              [field]: value,
              ...(field === 'category' ? { productName: '' } : {}),
            }
          : product,
      ),
    )

    const fieldId = `product-${id}-${field}`
    if (errors[fieldId]) {
      updateError(fieldId, getProductFieldError(field, value))
    }
    if (field === 'category') {
      const nameId = `product-${id}-productName`
      if (errors[nameId]) updateError(nameId, '')
    }
  }

  const handleAddProduct = () => {
    markEdited()
    const id = String(nextProductIdRef.current)
    nextProductIdRef.current += 1
    setProducts((current) => [...current, createProductEntry(id)])
    requestAnimationFrame(() => {
      document.getElementById(`product-${id}-category`)?.focus()
    })
  }

  const handleRemoveProduct = (id) => {
    if (products.length <= 1) return
    markEdited()
    setProducts((current) => current.filter((product) => product.id !== id))
    setErrors((current) => {
      const next = { ...current }
      Object.keys(next).forEach((key) => {
        if (key.startsWith(`product-${id}-`)) delete next[key]
      })
      return next
    })
  }

  const handleDeliveryChange = (event) => {
    const { name, value } = event.target
    markEdited()
    setDelivery((current) => ({ ...current, [name]: value }))
    if (errors[name]) updateError(name, getDeliveryFieldError(name, value, todayIso))
  }

  const handleAdditionalChange = (event) => {
    const { name, value } = event.target
    markEdited()
    setAdditional((current) => ({ ...current, [name]: value }))
  }

  const handleAddFiles = (selectedFiles) => {
    if (selectedFiles.length === 0) return
    markEdited()
    const entries = selectedFiles.map((file) => {
      fileIdRef.current += 1
      return {
        id: `file-${fileIdRef.current}`,
        file,
        error: getFileError(file, rfqUpload),
      }
    })
    setFiles((current) => [...current, ...entries])
    if (errors.files) updateError('files', '')
  }

  const handleRemoveFile = (id) => {
    markEdited()
    const remaining = files.filter((entry) => entry.id !== id)
    setFiles(remaining)
    if (errors.files && !remaining.some((entry) => entry.error)) {
      updateError('files', '')
    }
  }

  const scrollFormTop = () => {
    requestAnimationFrame(() => {
      const target = document.getElementById('rfq-form')
      if (!target) return
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({
        behavior: reduceMotion ? 'instant' : 'smooth',
        block: 'start',
      })
    })
  }

  const focusFirstInvalid = () => {
    requestAnimationFrame(() => {
      formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
    })
  }

  const stepValidators = [
    () => validateCustomer(customer),
    () => validateProducts(products),
    () => validateDelivery(delivery, todayIso),
    () => validateUpload(files),
  ]

  const getStepErrors = (stepIndex) => stepValidators[stepIndex]?.() ?? {}

  const handleNext = () => {
    if (isSubmitting || step >= STEPS.length - 1) return
    const nextErrors = getStepErrors(step)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid()
      return
    }
    setStep(step + 1)
    scrollFormTop()
  }

  const handleBack = () => {
    if (isSubmitting || step === 0) return
    setStep(step - 1)
    scrollFormTop()
  }

  const handleEditStep = (targetStep) => {
    if (isSubmitting) return
    setStep(targetStep)
    scrollFormTop()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitLock.current || step !== STEPS.length - 1 || status === 'success') return

    const allErrors = Object.assign({}, ...stepValidators.map((validate) => validate()))
    setErrors(allErrors)

    if (Object.keys(allErrors).length > 0) {
      const errorStep = Math.min(
        ...Object.keys(allErrors).map((key) => getStepForError(key)),
      )
      setStep(errorStep)
      focusFirstInvalid()
      return
    }

    submitLock.current = true
    setStatus('submitting')

    await new Promise((resolve) => setTimeout(resolve, DEMO_SUBMIT_DELAY))

    submitLock.current = false
    setStatus('success')
  }

  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={rfqIntro.eyebrow} title={rfqIntro.title} />

        <Reveal delay={0.14}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-steel/80 sm:text-lg">
            {rfqIntro.description}
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mx-auto mt-10 max-w-5xl lg:mt-12">
          <form
            ref={formRef}
            id="rfq-form"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
            className="relative scroll-mt-24 overflow-hidden rounded-sm border border-slate-200 bg-white p-5 shadow-[0_28px_60px_-32px_rgba(11,22,40,0.35)] sm:p-8 lg:p-10"
          >
            <span className="absolute inset-x-0 top-0 h-[3px] bg-gold" aria-hidden="true" />

            <div className="rounded-sm border border-slate-200 bg-mist p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-steel">
                  Quote Request Progress
                </p>
                <p className="text-xs font-medium text-steel" aria-live="polite">
                  Step {step + 1} of {STEPS.length}:{' '}
                  <span className="font-semibold text-navy">{STEPS[step].title}</span>
                </p>
              </div>

              <div className="mt-4 grid grid-cols-5 gap-1.5" aria-hidden="true">
                {STEPS.map((item, index) => (
                  <span
                    key={item.id}
                    className={`h-1 rounded-full transition-colors duration-300 ${
                      index <= step ? 'bg-gold' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              <nav aria-label="Quote request steps" className="mt-4 hidden lg:block">
                <ol className="grid grid-cols-5 gap-2">
                  {STEPS.map((item, index) => {
                    const isCurrent = index === step
                    const isComplete = index < step
                    const canGoBack = index < step && !isSubmitting
                    const stepBody = (
                      <>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                            isCurrent
                              ? 'border-gold bg-gold text-navy'
                              : isComplete
                                ? 'border-gold bg-gold/15 text-gold-muted'
                                : 'border-slate-300 bg-white text-slate-400'
                          }`}
                        >
                          {isComplete ? (
                            <Check size={14} aria-hidden="true" />
                          ) : (
                            String(index + 1).padStart(2, '0')
                          )}
                        </span>
                        <span
                          className={`text-xs font-semibold leading-snug ${
                            isCurrent
                              ? 'text-navy'
                              : isComplete
                                ? 'text-steel'
                                : 'text-slate-400'
                          }`}
                        >
                          {item.title}
                        </span>
                      </>
                    )

                    return (
                      <li key={item.id}>
                        {canGoBack ? (
                          <button
                            type="button"
                            onClick={() => handleEditStep(index)}
                            aria-label={`Go back to step ${index + 1}: ${item.title}`}
                            className="flex w-full items-start gap-2 rounded-sm p-1 text-left transition-colors duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
                          >
                            {stepBody}
                          </button>
                        ) : (
                          <div
                            aria-current={isCurrent ? 'step' : undefined}
                            className="flex items-start gap-2 p-1"
                          >
                            {stepBody}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </nav>
            </div>

            <div className="mt-8">
              {step === 0 && (
                <CustomerInformation
                  values={customer}
                  errors={errors}
                  onChange={handleCustomerChange}
                />
              )}

              {step === 1 && (
                <ProductRequirements
                  products={products}
                  errors={errors}
                  onProductChange={handleProductChange}
                  onAddProduct={handleAddProduct}
                  onRemoveProduct={handleRemoveProduct}
                />
              )}

              {step === 2 && (
                <DeliveryRequirements
                  values={delivery}
                  errors={errors}
                  onChange={handleDeliveryChange}
                  todayIso={todayIso}
                />
              )}

              {step === 3 && (
                <>
                  <DocumentUpload
                    files={files}
                    error={errors.files}
                    onAddFiles={handleAddFiles}
                    onRemoveFile={handleRemoveFile}
                  />
                  <div className="mt-8 border-t border-slate-200 pt-8">
                    <AdditionalInformation
                      values={additional}
                      onChange={handleAdditionalChange}
                    />
                  </div>
                </>
              )}

              {step === 4 && (
                <RFQReview
                  customer={customer}
                  products={products}
                  delivery={delivery}
                  additional={additional}
                  files={files}
                  onEdit={handleEditStep}
                />
              )}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              {isSuccess && (
                <div className="mb-6 flex items-start gap-3 rounded-sm border border-gold/60 bg-gold/10 p-4 text-navy sm:p-5">
                  <Info
                    size={20}
                    className="mt-0.5 shrink-0 text-gold-muted"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-base font-bold text-navy">
                      Demonstration only — request not sent
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-steel">
                      Your quote request was not sent. This form is not connected to a backend
                      yet. No email was delivered, no RFQ reference number was created, and
                      KHIZAR FORGE AND FITTINGS has not received this request.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={isSubmitting}
                    className="btn w-full border border-slate-300 bg-white text-navy hover:border-gold hover:bg-mist disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <ArrowLeft size={17} aria-hidden="true" />
                    {step === STEPS.length - 1 ? 'Back to Edit' : 'Back'}
                  </button>
                ) : (
                  <span className="hidden sm:block" aria-hidden="true" />
                )}

                {/* The keys stop React reusing the Continue button as the Submit button,
                    which would submit the form on the same click. */}
                {step < STEPS.length - 1 ? (
                  <button
                    key="next"
                    type="button"
                    onClick={handleNext}
                    className="btn btn-gold group w-full sm:w-auto"
                  >
                    {step === 3 ? 'Review Request' : 'Continue'}
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                ) : (
                  <button
                    key="submit"
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    aria-busy={isSubmitting}
                    className="btn btn-gold group w-full px-4 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:px-7"
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle
                          size={17}
                          aria-hidden="true"
                          className="animate-spin"
                        />
                        Submitting...
                      </>
                    ) : isSuccess ? (
                      'Request Not Sent'
                    ) : (
                      <>
                        Submit Quote Request
                        <Send
                          size={17}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                )}
              </div>

              <p className="sr-only" role="status" aria-live="polite">
                {isSubmitting
                  ? 'Submitting your quote request.'
                  : isSuccess
                    ? 'Demonstration only. Your quote request was not sent because this form is not connected to a backend.'
                    : ''}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}