import PlaceholderText from '../PlaceholderText.jsx'
import Reveal from '../Reveal.jsx'
import { articlesIntro } from '../../data/articlesData.js'

export default function ArticlesIntro() {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x flex flex-col items-center text-center">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
            <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
            {articlesIntro.eyebrow}
            <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-4 max-w-3xl">
            <PlaceholderText size="heading" className="px-3 py-2">
              {articlesIntro.title}
            </PlaceholderText>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl">
            <PlaceholderText size="lg">{articlesIntro.description}</PlaceholderText>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
