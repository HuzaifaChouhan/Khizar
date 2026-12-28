import PageHero from '../PageHero.jsx'
import { technicalHero } from '../../data/technicalData.js'

export default function TechnicalHero() {
  return <PageHero {...technicalHero} currentPage="Technical" plainDescription />
}
