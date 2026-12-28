import { Cog, Factory, Layers, ShieldCheck } from 'lucide-react'

const ICONS = {
  manufacturing: Factory,
  compliance: ShieldCheck,
  engineering: Cog,
  solutions: Layers,
}

export default function CareerBenefitCard({ item, index }) {
  const Icon = ICONS[item.icon] ?? Factory

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-6">
      <span
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold-muted/70 bg-mist text-navy transition-colors duration-500 group-hover:border-gold group-hover:bg-gold"
        >
          <Icon size={21} strokeWidth={1.75} />
        </span>
        <span
          aria-hidden="true"
          className="text-[11px] font-semibold tracking-[0.22em] text-gold-muted"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
        {item.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {item.description}
      </p>

      <span
        className="mt-6 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
        aria-hidden="true"
      />
    </article>
  )
}
