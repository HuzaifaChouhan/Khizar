import Reveal from './Reveal.jsx'

/**
 * Shared section heading with an eyebrow label, title and optional subtitle.
 * theme="dark" is for use on dark backgrounds, theme="light" for light ones.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) {
  const isDark = theme === 'dark'
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'}>
      {eyebrow && (
        <Reveal>
          <p
            className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] sm:text-xs ${
              isCenter ? 'justify-center' : ''
            } ${isDark ? 'text-gold' : 'text-steel'}`}
          >
            <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
            {eyebrow}
            {isCenter && <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />}
          </p>
        </Reveal>
      )}

      <Reveal delay={0.08}>
        <h2
          className={`mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            isDark ? 'text-white' : 'text-navy'
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={0.16}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              isDark ? 'text-muted' : 'text-steel/80'
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
