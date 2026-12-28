import PageHero from '../PageHero.jsx'
import { articlesHero } from '../../data/articlesData.js'

export default function ArticlesHero() {
  return <PageHero {...articlesHero} currentPage="Articles" />
}
