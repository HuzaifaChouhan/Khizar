import PageLayout from '../components/PageLayout.jsx'
import PageHero from '../components/PageHero.jsx'
import RFQForm from '../components/rfq/RFQForm.jsx'
import { rfqHero } from '../data/rfqData.js'

export default function RequestQuote() {
  return (
    <PageLayout>
      <PageHero
        title={rfqHero.title}
        description={rfqHero.description}
        image={rfqHero.image}
        imageAlt={rfqHero.imageAlt}
        currentPage="Request a Quote"
        plainDescription
      />
      <RFQForm />
    </PageLayout>
  )
}