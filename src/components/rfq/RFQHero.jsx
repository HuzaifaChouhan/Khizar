import PageHero from '../PageHero.jsx'
import { rfqHero } from '../../data/rfqData.js'

export default function RFQHero() {
  return (
    <PageHero
      title={rfqHero.title}
      description={rfqHero.description}
      image={rfqHero.image}
      imageAlt={rfqHero.imageAlt}
      currentPage="Request a Quote"
      plainDescription
    />
  )
}
