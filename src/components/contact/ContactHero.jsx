import PageHero from '../PageHero.jsx'
import { contactHero } from '../../data/contactData.js'

export default function ContactHero() {
  return <PageHero {...contactHero} currentPage="Contact Us" plainDescription />
}
