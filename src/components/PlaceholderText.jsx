const THEMES = {
  light: 'border-gold-muted/70 bg-gold/10 text-steel',
  dark: 'border-gold/40 bg-gold/10 text-white/85',
}

const SIZES = {
  body: 'text-sm leading-relaxed sm:text-[15px]',
  lg: 'text-base leading-relaxed sm:text-lg',
  title: 'font-display text-lg font-bold leading-snug sm:text-xl',
  heading: 'font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl',
}

/**
 * Shows editable placeholder content from a data file.
 * The dashed border and square brackets mark the text as not final.
 */
export default function PlaceholderText({
  children,
  theme = 'light',
  size = 'body',
  className = '',
}) {
  return (
    <span
      className={`inline-block max-w-full rounded-sm border border-dashed px-3 py-1.5 align-top italic ${THEMES[theme]} ${SIZES[size]} ${className}`}
    >
      {children}
    </span>
  )
}
