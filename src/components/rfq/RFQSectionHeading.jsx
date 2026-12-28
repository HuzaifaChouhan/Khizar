export default function RFQSectionHeading({ label, title, children }) {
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
