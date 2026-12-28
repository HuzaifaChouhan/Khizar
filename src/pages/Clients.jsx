import PageLayout from '../components/PageLayout.jsx'
import ClientsHero from '../components/clients/ClientsHero.jsx'
import ClientsIntro from '../components/clients/ClientsIntro.jsx'
import ClientSegments from '../components/clients/ClientSegments.jsx'
import ManufacturingDivision from '../components/clients/ManufacturingDivision.jsx'
import TradingDivision from '../components/clients/TradingDivision.jsx'
import QualityCompliance from '../components/clients/QualityCompliance.jsx'
import ClientDifferentiators from '../components/clients/ClientDifferentiators.jsx'
import ClientLogoShowcase from '../components/clients/ClientLogoShowcase.jsx'
import ClientsCTA from '../components/clients/ClientsCTA.jsx'

export default function Clients() {
  return (
    <PageLayout>
      <ClientsHero />
      <ClientsIntro />
      <ClientSegments />
      <ManufacturingDivision />
      <TradingDivision />
      <QualityCompliance />
      <ClientDifferentiators />
      <ClientLogoShowcase />
      <ClientsCTA />
    </PageLayout>
  )
}
