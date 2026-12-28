import PageHero from '../PageHero.jsx'
import { careersHero } from '../../data/careersData.js'

export default function CareersHero() {
  return <PageHero {...careersHero} currentPage="Careers" plainDescription />
}
