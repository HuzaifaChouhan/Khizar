/**
 * Shared empty state panel for sections without local content yet.
 * tone="dark" is for use on dark backgrounds, tone="light" for light ones.
 */
export default function EmptyState({
  icon: Icon,
  title,
  description,
  tone = 'light',
  className = '',
}) {
  const isDark = tone === 'dark'

  return (
    <div
      className={`relative overflow-hidden rounded-sm border px-6 py-14 text-center sm:py-16 ${
        isDark ? 'border-white/10 bg-navy' : 'border-slate-200 bg-white'
      } ${className}`}
    >
      <span
        className="absolute inset-x-0 top-0 h-[3px] bg-gold"
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full border ${
          isDark
            ? 'border-gold/40 bg-gold/10 text-gold'
            : 'border-gold-muted/60 bg-mist text-navy'
        }`}
      >
        {Icon && <Icon size={26} strokeWidth={1.75} />}
      </span>
      <h3
        className={`mt-5 font-display text-xl font-bold leading-snug sm:text-2xl ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h3>
      {description && (
        <p
          className={`mx-auto mt-3 max-w-md text-sm leading-relaxed ${
            isDark ? 'text-white/70' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
