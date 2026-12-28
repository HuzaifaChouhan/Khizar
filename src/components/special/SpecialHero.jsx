import PageHero from '../PageHero.jsx'
import { specialHero } from '../../data/specialData.js'

export default function SpecialHero() {
  return <PageHero {...specialHero} currentPage="Special" />
}
