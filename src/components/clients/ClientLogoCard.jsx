/**
 * Client logo card. Shows the logo at its natural aspect ratio without
 * stretching, with the client name below when one is provided.
 */
export default function ClientLogoCard({ client }) {
  return (
    <article className="group relative flex h-full flex-col items-center overflow-hidden rounded-sm border border-slate-200 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_20px_40px_-22px_rgba(11,22,40,0.35)] sm:p-6">
      <span
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="flex min-h-[84px] w-full flex-1 items-center justify-center">
        <img
          src={client.logo}
          alt={client.logoAlt || `${client.name} logo`}
          loading="lazy"
          className="max-h-16 w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {client.name && (
        <h3 className="mt-4 font-display text-sm font-bold leading-snug text-navy sm:text-base">
          {client.name}
        </h3>
      )}
      {client.category && (
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
          {client.category}
        </p>
      )}
    </article>
  )
}
