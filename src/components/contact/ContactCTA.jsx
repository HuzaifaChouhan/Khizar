import CTA from '../CTA.jsx'
import { contactCta } from '../../data/contactData.js'

export default function ContactCTA() {
  return <CTA id="contact-cta" title={contactCta.title} subtitle={contactCta.description} />
}
