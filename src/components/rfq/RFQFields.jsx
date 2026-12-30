import { AlertCircle, ChevronDown } from 'lucide-react'

export function RFQSectionHeading({ label, title, children }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-steel">
        {label}
      </p>
      <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
        {title}
      </h3>
      <span className="mt-3 block h-0.5 w-10 bg-gold" aria-hidden="true" />
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}

export function RFQField({
  id,
  label,
  value,
  onChange,
  error,
  optional = false,
  type = 'text',
  inputMode,
  autoComplete,
  placeholder,
  options,
  selectPlaceholder = 'Select an option',
  multiline = false,
  rows,
  min,
  disabled = false,
}) {
  const controlClass = `w-full rounded-md border bg-white px-4 text-sm text-navy shadow-[0_1px_2px_rgba(11,22,40,0.04)] placeholder:text-slate-400 transition-colors duration-300 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-mist disabled:text-steel/70 ${
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
      : 'border-slate-200 focus:border-gold focus:ring-gold/30'
  } ${multiline ? 'min-h-[128px] resize-y py-3' : 'h-12'}`

  const commonProps = {
    id,
    name: id,
    value,
    onChange,
    disabled,
    required: !optional,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  }

  const isSelect = Array.isArray(options)

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy">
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

      {isSelect ? (
        <div className="relative mt-2">
          <select
            {...commonProps}
            className={`${controlClass} appearance-none pr-10`}
          >
            <option value="">{selectPlaceholder}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-steel"
          />
        </div>
      ) : multiline ? (
        <textarea
          {...commonProps}
          rows={rows ?? 4}
          placeholder={placeholder}
          className={`mt-2 ${controlClass}`}
        />
      ) : (
        <input
          {...commonProps}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          placeholder={placeholder}
          min={min}
          className={`mt-2 ${controlClass}`}
        />
      )}

      {error && (
        <p
          id={`${id}-error`}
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