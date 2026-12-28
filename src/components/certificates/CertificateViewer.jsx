import { useEffect, useRef } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Download, X } from 'lucide-react'

/**
 * Certificate viewer dialog. Shows an image or PDF preview when a real file
 * exists. It closes on Escape, backdrop click or the close button.
 */
export default function CertificateViewer({ certificate, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!certificate) return

    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [certificate, onClose])

  const isImage = Boolean(certificate?.image)
  const isPdf = Boolean(certificate?.file) && !isImage
  const canDownload = Boolean(certificate?.downloadAvailable && certificate?.file)

  return (
    <AnimatePresence>
      {certificate && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
          <m.button
            type="button"
            aria-label="Close certificate viewer"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate viewer: ${certificate.title}`}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-white/10 bg-white shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-navy px-5 py-4 text-white sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Certificate Viewer
                </p>
                <p className="mt-1 truncate font-display text-base font-bold sm:text-lg">
                  {certificate.title}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 text-white transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex min-h-[240px] flex-1 items-center justify-center overflow-y-auto bg-mist p-4 sm:p-6">
              {isImage ? (
                <img
                  src={certificate.image}
                  alt={certificate.imageAlt}
                  className="mx-auto max-h-[66vh] w-auto max-w-full rounded-sm bg-white object-contain shadow-[0_18px_40px_-24px_rgba(11,22,40,0.45)]"
                />
              ) : isPdf ? (
                <iframe
                  src={certificate.file}
                  title={`Certificate preview: ${certificate.title}`}
                  className="h-[62vh] w-full rounded-sm border border-slate-200 bg-white"
                />
              ) : (
                <p className="px-4 py-10 text-center text-sm text-steel">
                  No certificate file is attached yet.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              {!canDownload && (
                <p className="text-xs leading-relaxed text-slate-500">
                  {certificate.downloadNote || 'Download is not available for this certificate.'}
                </p>
              )}
              {canDownload && (
                <a
                  href={certificate.file}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold sm:ml-auto"
                >
                  Download Certificate
                  <Download size={17} aria-hidden="true" />
                </a>
              )}
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
