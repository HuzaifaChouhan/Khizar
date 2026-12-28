import PageHero from '../PageHero.jsx'
import { blogHero } from '../../data/blogData.js'

export default function BlogHero() {
  return <PageHero {...blogHero} currentPage="Blog" plainDescription />
}
