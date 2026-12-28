import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, Image as ImageIcon, X, ZoomIn } from 'lucide-react'

export default function ProductGallery({ image, imageAlt, gallery = [], name, illustrativeImage = false }) {
  const images = [...new Set([image, ...gallery].filter(Boolean))]
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const closeButtonRef = useRef(null)
  const dialogRef = useRef(null)

  const showNext = () => setActiveIndex((index) => (index + 1) % images.length)
  const showPrev = () => setActiveIndex((index) => (index - 1 + images.length) % images.length)

  useEffect(() => {
    if (!lightboxOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    document.body.style.overflow = 'hidden'

    const focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false)
        return
      }
      if (images.length > 1 && event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((index) => (index + 1) % images.length)
        return
      }
      if (images.length > 1 && event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((index) => (index - 1 + images.length) % images.length)
        return
      }
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button:not([disabled])')
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [lightboxOpen, images.length])

  if (!images.length) {
    return (
      <div>
        <div className="relative">
          <div
            className="absolute -left-4 -top-4 hidden h-20 w-20 border-l-2 border-t-2 border-gold sm:block"
            aria-hidden="true"
          />
          <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-sm border border-slate-200 bg-white p-6 text-center shadow-[0_28px_60px_-30px_rgba(11,22,40,0.35)]">
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-gold-muted/70 bg-mist/60">
              <ImageIcon size={36} className="text-gold-muted" aria-hidden="true" />
              <span className="text-sm italic text-steel">[Product Image]</span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-steel/70">
                Image Pending
              </span>
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          Product image for {name} will be added after approval.
        </p>
      </div>
    )
  }

  const activeImage = images[activeIndex] ?? images[0]
  const activeAlt = activeIndex === 0 ? imageAlt : `${name} product image ${activeIndex + 1}`
  const hasMultiple = images.length > 1

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) setLightboxOpen(false)
  }

  return (
    <div>
      <div className="relative">
        <div
          className="absolute -left-4 -top-4 hidden h-20 w-20 border-l-2 border-t-2 border-gold sm:block"
          aria-hidden="true"
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-slate-200 bg-white shadow-[0_28px_60px_-30px_rgba(11,22,40,0.35)]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={activeImage}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Open larger image of ${name}`}
                className="group relative block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold-muted"
              >
                <img
                  src={activeImage}
                  alt={activeAlt}
                  fetchPriority="high"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                  className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-navy/85 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                  aria-hidden="true"
                >
                  <ZoomIn size={13} />
                  Zoom
                </span>
                {illustrativeImage && (
                  <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-white/90 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-steel shadow-sm">
                    Illustrative render
                  </span>
                )}
              </button>
            </m.div>
          </AnimatePresence>

          {hasMultiple && (
            <>
              <span
                className="pointer-events-none absolute left-3 top-3 z-10 rounded-sm bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white"
                aria-hidden="true"
              >
                {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={showPrev}
                aria-label={`Show previous image of ${name}`}
                className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy shadow-md transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted motion-reduce:transition-none"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={`Show next image of ${name}`}
                className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy shadow-md transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted motion-reduce:transition-none"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      {hasMultiple && (
        <div
          className="mt-4 grid grid-cols-4 gap-3"
          role="group"
          aria-label={`${name} image gallery`}
        >
          {images.map((src, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${name}`}
                aria-pressed={isActive}
                className={`relative aspect-[4/3] overflow-hidden rounded-sm border-2 bg-white transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted motion-reduce:transition-none ${
                  isActive
                    ? 'border-gold'
                    : 'border-transparent ring-1 ring-slate-200 hover:border-gold/60'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            )
          })}
        </div>
      )}

      <p className="mt-6 text-xs text-slate-500">
        {illustrativeImage
          ? 'Illustrative render only. Not a photograph of a Khizar Forge and Fittings product. Select the image to open the larger viewer.'
          : 'Product image shown for illustration. Select the image to open the larger viewer.'}
      </p>

      <AnimatePresence>
        {lightboxOpen && (
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${name} image viewer`}
            className="fixed inset-0 z-[100] flex flex-col bg-ink/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleBackdropClick}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <p className="text-sm font-semibold text-white">
                {name}
                {illustrativeImage && (
                  <span className="ml-3 text-xs font-medium text-white/70">Illustrative render</span>
                )}
                <span className="ml-3 text-xs font-medium text-white/70" aria-live="polite">
                  {activeIndex + 1} / {images.length}
                </span>
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-2 sm:px-16"
              onClick={handleBackdropClick}
            >
              <m.img
                key={activeImage}
                src={activeImage}
                alt={activeAlt}
                className="max-h-[68vh] max-w-full rounded-sm object-contain shadow-2xl sm:max-h-[72vh]"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={`Show previous image of ${name}`}
                    className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:left-5 motion-reduce:transition-none"
                  >
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={`Show next image of ${name}`}
                    className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-5 motion-reduce:transition-none"
                  >
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {hasMultiple && (
              <div
                className="flex items-center justify-center gap-2 overflow-x-auto px-4 pb-5 pt-2"
                role="group"
                aria-label={`${name} lightbox thumbnails`}
              >
                {images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show image ${index + 1} of ${name}`}
                    aria-pressed={index === activeIndex}
                    className={`relative aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-sm border-2 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-20 motion-reduce:transition-none ${
                      index === activeIndex ? 'border-gold' : 'border-white/20 hover:border-white/60'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
