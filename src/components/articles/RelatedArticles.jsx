import ArticleCard from './ArticleCard.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { getRelatedArticles } from '../../data/articlesData.js'

export default function RelatedArticles({ article }) {
  const related = getRelatedArticles(article, 3)

  if (!related.length) return null

  return (
    <section className="bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Explore More" title="Related Articles" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <ArticleCard article={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
