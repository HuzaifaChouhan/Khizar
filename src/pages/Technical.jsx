import PageLayout from '../components/PageLayout.jsx'
import TechnicalHero from '../components/technical/TechnicalHero.jsx'
import TechnicalIntro from '../components/technical/TechnicalIntro.jsx'
import TechnicalCategories from '../components/technical/TechnicalCategories.jsx'
import TechnicalDocumentation from '../components/technical/TechnicalDocumentation.jsx'
import TechnicalCTA from '../components/technical/TechnicalCTA.jsx'

export default function Technical() {
  return (
    <PageLayout>
      <TechnicalHero />
      <TechnicalIntro />
      <TechnicalCategories />
      <TechnicalDocumentation />
      <TechnicalCTA />
    </PageLayout>
  )
}
