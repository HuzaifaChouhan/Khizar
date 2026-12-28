import PageLayout from '../components/PageLayout.jsx'
import RFQHero from '../components/rfq/RFQHero.jsx'
import RFQForm from '../components/rfq/RFQForm.jsx'

export default function RequestQuote() {
  return (
    <PageLayout>
      <RFQHero />
      <RFQForm />
    </PageLayout>
  )
}
