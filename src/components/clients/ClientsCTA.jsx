import CTA from '../CTA.jsx'
import { clientsCta } from '../../data/clientsData.js'

export default function ClientsCTA() {
  return (
    <CTA id="clients-cta" title={clientsCta.title} subtitle={clientsCta.description} />
  )
}
