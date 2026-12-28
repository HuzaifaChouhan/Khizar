import PageHero from '../PageHero.jsx'
import { clientsHero } from '../../data/clientsData.js'

export default function ClientsHero() {
  return <PageHero {...clientsHero} currentPage="Clients" plainDescription />
}
