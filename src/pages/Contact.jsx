import PageLayout from '../components/PageLayout.jsx'
import ContactHero from '../components/contact/ContactHero.jsx'
import ContactInformation from '../components/contact/ContactInformation.jsx'
import ContactEnquiryForm from '../components/contact/ContactEnquiryForm.jsx'
import ContactLocation from '../components/contact/ContactLocation.jsx'
import ContactCTA from '../components/contact/ContactCTA.jsx'

export default function Contact() {
  return (
    <PageLayout>
      <ContactHero />
      <ContactInformation />
      <ContactEnquiryForm />
      <ContactLocation />
      <ContactCTA />
    </PageLayout>
  )
}
