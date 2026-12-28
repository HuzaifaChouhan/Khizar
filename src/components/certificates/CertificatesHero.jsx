import PageHero from '../PageHero.jsx'
import { certificatesHero } from '../../data/certificatesData.js'

export default function CertificatesHero() {
  return <PageHero {...certificatesHero} currentPage="Certificates" plainDescription />
}
