import PageHero from '../PageHero.jsx'
import { aboutHero } from '../../data/aboutData.js'

export default function AboutHero() {
  return <PageHero {...aboutHero} currentPage="About Us" plainDescription />
}
