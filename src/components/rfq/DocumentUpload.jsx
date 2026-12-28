import { useRef, useState } from 'react'
import { AlertCircle, FileText, Upload, X } from 'lucide-react'
import SectionNote from '../SectionNote.jsx'
import RFQSectionHeading from './RFQSectionHeading.jsx'
import { rfqUpload } from '../../data/rfqData.js'
import {
  formatFileSize,
  getAllowedExtensionsLabel,
  getFileExtension,
} from './rfqValidation.js'

const ACCEPT_VALUE = rfqUpload.allowedExtensions.map((extension) => `.${extension}`).join(',')
const ALLOWED_LABEL = getAllowedExtensionsLabel(rfqUpload.allowedExtensions)

const getFileType = (fileName) => getFileExtension(fileName).toUpperCase() || 'FILE'

export default function DocumentUpload({ files, error, onAddFiles, onRemoveFile }) {
  const fileInputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragging(false)
    }
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(event.dataTransfer.files ?? [])
    if (droppedFiles.length > 0) onAddFiles(droppedFiles)
  }

  const handleFileInputChange = (event) => {
    const selectedFiles = Array.from(event.target.files ?? [])
    if (selectedFiles.length > 0) onAddFiles(selectedFiles)
    event.target.value = ''
  }

  return (
    <div>
      <RFQSectionHeading label="Step 4" title="Upload Technical Drawings">
        <p className="text-sm leading-relaxed text-steel">{rfqUpload.description}</p>
      </RFQSectionHeading>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`mt-6 flex flex-col items-center justify-center rounded-sm border-2 border-dashed px-5 py-8 text-center transition-colors duration-300 sm:px-8 sm:py-10 ${
          isDragging ? 'border-gold bg-gold/10' : 'border-gold-muted/50 bg-mist'
        }`}
      >
        <span
          className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold-muted/40 bg-white text-gold-muted"
          aria-hidden="true"
        >
          <Upload size={22} strokeWidth={1.75} />
        </span>
        <p className="mt-4 font-display text-base font-bold text-navy sm:text-lg">
          {isDragging ? 'Drop files to add them' : 'Drag and drop files here'}
        </p>
        <p className="mt-1.5 text-sm text-slate-500">or</p>
        <button
          id="rfq-upload-button"
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'rfq-upload-error rfq-upload-hint' : 'rfq-upload-hint'}
          className="btn btn-dark mt-3"
        >
          Browse Files
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={ACCEPT_VALUE}
          onChange={handleFileInputChange}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        />
        <p id="rfq-upload-hint" className="mt-4 text-xs leading-relaxed text-slate-500">
          Accepted: {ALLOWED_LABEL}. Maximum {rfqUpload.maxFileSizeMb} MB per file.
        </p>
      </div>

      {error && (
        <p
          id="rfq-upload-error"
          role="alert"
          className="mt-3 flex items-start gap-1.5 text-sm leading-snug text-red-600"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="mt-5 space-y-3" aria-label="Selected files">
          {files.map((entry) => (
            <li
              key={entry.id}
              className={`flex flex-col gap-3 rounded-sm border bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                entry.error ? 'border-red-300' : 'border-slate-200'
              }`}
            >
              <div className="flex min-w-0 items-start gap-3">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/10 text-gold-muted"
                  aria-hidden="true"
                >
                  <FileText size={17} strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold text-navy">
                    {entry.file.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {getFileType(entry.file.name)} · {formatFileSize(entry.file.size)}
                  </p>
                  {entry.error && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs leading-snug text-red-600"
                    >
                      <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                      {entry.error}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRemoveFile(entry.id)}
                aria-label={`Remove ${entry.file.name}`}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 self-start rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-steel transition-colors duration-300 hover:border-red-300 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted sm:min-h-0 sm:self-center"
              >
                <X size={14} aria-hidden="true" />
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <SectionNote theme="light">
        Files stay in your browser only. They are not uploaded to a server or saved permanently.
      </SectionNote>
    </div>
  )
}
