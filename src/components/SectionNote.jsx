import { Info } from 'lucide-react'

const THEMES = {
  dark: 'text-white/60',
  light: 'text-slate-500',
}

/**
 * Small note below section content. Used on dark and light sections.
 */
export default function SectionNote({ children, theme = 'dark' }) {
  return (
    <p
      className={`mt-6 flex items-start gap-2 text-xs leading-relaxed ${
        THEMES[theme] ?? THEMES.dark
      }`}
    >
      <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  )
}
