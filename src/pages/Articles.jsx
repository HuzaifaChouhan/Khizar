import { useMemo, useState } from 'react'
import PageLayout from '../components/PageLayout.jsx'
import ArticlesHero from '../components/articles/ArticlesHero.jsx'
import ArticlesIntro from '../components/articles/ArticlesIntro.jsx'
import FeaturedArticle from '../components/articles/FeaturedArticle.jsx'
import ArticlesGrid from '../components/articles/ArticlesGrid.jsx'
import ArticlesCTA from '../components/articles/ArticlesCTA.jsx'
import { articlesData } from '../data/articlesData.js'

const ALL_ARTICLES = 'All Articles'

export default function Articles() {
  const [activeCategory, setActiveCategory] = useState(ALL_ARTICLES)

  const visibleArticles = useMemo(() => {
    if (activeCategory === ALL_ARTICLES) return articlesData
    return articlesData.filter((article) => article.category === activeCategory)
  }, [activeCategory])

  return (
    <PageLayout>
      <ArticlesHero />
      <ArticlesIntro />
      <FeaturedArticle />
      <ArticlesGrid
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        visibleArticles={visibleArticles}
      />
      <ArticlesCTA />
    </PageLayout>
  )
}
