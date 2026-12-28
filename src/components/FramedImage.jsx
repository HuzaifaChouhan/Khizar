/**
 * Industrial image with the gold corner frame, optional overlay label and
 * an illustrative-image note. Used on the About and Industries pages.
 */
export default function FramedImage({
  src,
  alt,
  label,
  note = 'Industrial image shown for illustration.',
  cornerClassName = 'h-20 w-20',
  shadowClassName = 'shadow-[0_28px_60px_-24px_rgba(11,22,40,0.45)]',
}) {
  return (
    <>
      <div className="relative">
        <div
          className={`absolute -left-4 -top-4 hidden border-l-2 border-t-2 border-gold sm:block ${cornerClassName}`}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-5 -right-5 hidden h-full w-full border border-gold-muted/70 sm:block"
          aria-hidden="true"
        />
        <figure
          className={`relative overflow-hidden rounded-sm bg-navy ${shadowClassName}`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
          />
          {label && (
            <figcaption className="absolute bottom-4 left-4">
              <span className="inline-block rounded-sm border border-dashed border-gold/60 bg-ink/80 px-3 py-1.5 text-xs italic text-gold backdrop-blur-sm">
                {label}
              </span>
            </figcaption>
          )}
        </figure>
      </div>
      {note && <p className="mt-9 text-xs text-slate-500">{note}</p>}
    </>
  )
}
