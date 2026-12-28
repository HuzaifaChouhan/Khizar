import heroImage from '../assets/images/decor/articles-hero.jpg'
import featuredImage from '../assets/images/products/precision-cnc-components.jpg'
import articleImage1 from '../assets/images/products/lap-joint-flanges.jpg'
import articleImage2 from '../assets/images/products/instrumentation-fittings.jpg'
import articleImage3 from '../assets/images/products/industrial-fasteners.jpg'
import articleImage4 from '../assets/images/products/needle-valves.jpg'
import articleImage5 from '../assets/images/products/expansion-joints.jpg'
import articleImage6 from '../assets/images/products/steam-separators.jpg'

// Text in square brackets is editable placeholder content.
// Replace it with confirmed company information before launch.

export const articlesHero = {
  label: 'Articles',
  title: '[Articles Page Heading]',
  description: '[Company-Approved Articles Introduction]',
  image: heroImage,
  imageAlt: 'Illustrative industrial image: welder welding a stainless steel pipe elbow with bright sparks',
}

export const articlesIntro = {
  eyebrow: 'Articles',
  title: '[Articles Introduction Heading]',
  description: '[Company-Approved Articles Introduction Text]',
}

export const featuredArticle = {
  id: 'article-featured',
  slug: 'featured-article',
  featured: true,
  category: '[Featured Article Category]',
  title: '[Featured Article Title]',
  description: '[Featured Article Description]',
  date: '[Publication Date]',
  author: '[Author Name]',
  image: featuredImage,
  imageAlt: 'Illustrative industrial image: precision machined stainless steel components',
  content: '[Article Content]',
}

export const articleCategories = ['[Category 01]', '[Category 02]', '[Category 03]']

export const articlesData = [
  {
    id: 'article-1',
    slug: 'article-placeholder-1',
    category: '[Category 01]',
    title: '[Article Title 01]',
    description: '[Article Description 01]',
    date: '[Publication Date]',
    author: '[Author Name]',
    image: articleImage1,
    imageAlt: 'Illustrative industrial image: stainless steel lap joint flanges',
    content: '[Article Content]',
  },
  {
    id: 'article-2',
    slug: 'article-placeholder-2',
    category: '[Category 02]',
    title: '[Article Title 02]',
    description: '[Article Description 02]',
    date: '[Publication Date]',
    author: '[Author Name]',
    image: articleImage2,
    imageAlt: 'Illustrative industrial image: stainless steel instrumentation fittings',
    content: '[Article Content]',
  },
  {
    id: 'article-3',
    slug: 'article-placeholder-3',
    category: '[Category 01]',
    title: '[Article Title 03]',
    description: '[Article Description 03]',
    date: '[Publication Date]',
    author: '[Author Name]',
    image: articleImage3,
    imageAlt: 'Illustrative industrial image: industrial fasteners and bolts',
    content: '[Article Content]',
  },
  {
    id: 'article-4',
    slug: 'article-placeholder-4',
    category: '[Category 03]',
    title: '[Article Title 04]',
    description: '[Article Description 04]',
    date: '[Publication Date]',
    author: '[Author Name]',
    image: articleImage4,
    imageAlt: 'Illustrative industrial image: stainless steel needle valves',
    content: '[Article Content]',
  },
  {
    id: 'article-5',
    slug: 'article-placeholder-5',
    category: '[Category 02]',
    title: '[Article Title 05]',
    description: '[Article Description 05]',
    date: '[Publication Date]',
    author: '[Author Name]',
    image: articleImage5,
    imageAlt: 'Illustrative industrial image: stainless steel expansion joints',
    content: '[Article Content]',
  },
  {
    id: 'article-6',
    slug: 'article-placeholder-6',
    category: '[Category 03]',
    title: '[Article Title 06]',
    description: '[Article Description 06]',
    date: '[Publication Date]',
    author: '[Author Name]',
    image: articleImage6,
    imageAlt: 'Illustrative industrial image: industrial steam separators',
    content: '[Article Content]',
  },
]

export const articlesCta = {
  eyebrow: 'Get in Touch',
  title: '[CTA Heading]',
  description: '[Company-Approved CTA Description]',
  buttonLabel: 'Contact Us',
  buttonTo: '/contact',
}

export function getArticleBySlug(slug) {
  if (slug === featuredArticle.slug) return featuredArticle
  return articlesData.find((article) => article.slug === slug)
}

export function getRelatedArticles(article, limit = 3) {
  const others = articlesData.filter((item) => item.slug !== article.slug)
  const sameCategory = others.filter((item) => item.category === article.category)
  const differentCategory = others.filter((item) => item.category !== article.category)
  return [...sameCategory, ...differentCategory].slice(0, limit)
}
