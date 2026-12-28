import PageLayout from '../components/PageLayout.jsx'
import SpecialHero from '../components/special/SpecialHero.jsx'
import SpecialIntro from '../components/special/SpecialIntro.jsx'
import SpecialShowcase from '../components/special/SpecialShowcase.jsx'
import SpecialInformation from '../components/special/SpecialInformation.jsx'
import SpecialDetails from '../components/special/SpecialDetails.jsx'
import SpecialCTA from '../components/special/SpecialCTA.jsx'

export default function Special() {
  return (
    <PageLayout>
      <SpecialHero />
      <SpecialIntro />
      <SpecialShowcase />
      <SpecialInformation />
      <SpecialDetails />
      <SpecialCTA />
    </PageLayout>
  )
}
