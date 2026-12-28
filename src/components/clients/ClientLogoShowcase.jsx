import { Building2 } from 'lucide-react'
import ClientGrid from './ClientGrid.jsx'
import EmptyState from '../EmptyState.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { clients, clientsLogos } from '../../data/clientsData.js'

export default function ClientLogoShowcase() {
  return (
    <section className="border-y border-slate-200 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={clientsLogos.eyebrow}
          title={clientsLogos.title}
        />

        <Reveal delay={0.12}>
          {clients.length > 0 ? (
            <div className="mt-12 lg:mt-16">
              <ClientGrid clients={clients} />
            </div>
          ) : (
            <div className="mx-auto mt-12 max-w-3xl lg:mt-16">
              <EmptyState
                icon={Building2}
                title={clientsLogos.emptyState.title}
                description={clientsLogos.emptyState.description}
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
