import ClientLogoCard from './ClientLogoCard.jsx'
import Reveal from '../Reveal.jsx'

/**
 * Responsive logo grid: 2 columns on mobile, 3 on tablet, 4 to 6 on desktop.
 */
export default function ClientGrid({ clients = [] }) {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:max-w-none xl:grid-cols-6">
      {clients.map((client, index) => (
        <Reveal key={client.id} delay={index * 0.05} className="h-full">
          <ClientLogoCard client={client} />
        </Reveal>
      ))}
    </div>
  )
}
