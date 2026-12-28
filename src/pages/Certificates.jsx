import { useState } from 'react'
import PageLayout from '../components/PageLayout.jsx'
import CertificatesHero from '../components/certificates/CertificatesHero.jsx'
import CertificatesList from '../components/certificates/CertificatesList.jsx'
import CertificateViewer from '../components/certificates/CertificateViewer.jsx'

export default function Certificates() {
  const [activeCertificate, setActiveCertificate] = useState(null)

  return (
    <PageLayout>
      <CertificatesHero />
      <CertificatesList onView={setActiveCertificate} />
      <CertificateViewer
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </PageLayout>
  )
}
