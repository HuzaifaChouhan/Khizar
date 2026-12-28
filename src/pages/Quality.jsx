import PageLayout from '../components/PageLayout.jsx'
import QualityHero from '../components/quality/QualityHero.jsx'
import QualityPhilosophy from '../components/quality/QualityPhilosophy.jsx'
import QualityProcess from '../components/quality/QualityProcess.jsx'
import InspectionTesting from '../components/quality/InspectionTesting.jsx'
import QualityDocumentation from '../components/quality/QualityDocumentation.jsx'
import QualityRequirements from '../components/quality/QualityRequirements.jsx'
import QualityGallery from '../components/quality/QualityGallery.jsx'
import QualityCTA from '../components/quality/QualityCTA.jsx'

export default function Quality() {
  return (
    <PageLayout>
      <QualityHero />
      <QualityPhilosophy />
      <QualityProcess />
      <InspectionTesting />
      <QualityDocumentation />
      <QualityRequirements />
      <QualityGallery />
      <QualityCTA />
    </PageLayout>
  )
}
