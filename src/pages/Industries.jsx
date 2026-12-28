import PageLayout from '../components/PageLayout.jsx'
import IndustriesHero from '../components/industries/IndustriesHero.jsx'
import IndustriesIntro from '../components/industries/IndustriesIntro.jsx'
import IndustriesGrid from '../components/industries/IndustriesGrid.jsx'
import IndustrySectors from '../components/industries/IndustrySectors.jsx'
import Applications from '../components/industries/Applications.jsx'
import IndustrySolutions from '../components/industries/IndustrySolutions.jsx'
import AdditionalIndustryInfo from '../components/industries/AdditionalIndustryInfo.jsx'
import IndustriesCTA from '../components/industries/IndustriesCTA.jsx'

export default function Industries() {
  return (
    <PageLayout>
      <IndustriesHero />
      <IndustriesIntro />
      <IndustriesGrid />
      <IndustrySectors />
      <Applications />
      <IndustrySolutions />
      <AdditionalIndustryInfo />
      <IndustriesCTA />
    </PageLayout>
  )
}
