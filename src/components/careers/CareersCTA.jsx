import CTA from '../CTA.jsx'
import { careersCta } from '../../data/careersData.js'

export default function CareersCTA() {
  return (
    <CTA
      id="careers-cta"
      title={careersCta.title}
      subtitle={careersCta.description}
      quoteTo="/contact"
      ctaLabel="Contact Us"
    />
  )
}
