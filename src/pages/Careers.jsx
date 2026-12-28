import { useCallback, useState } from 'react'
import PageLayout from '../components/PageLayout.jsx'
import CareersHero from '../components/careers/CareersHero.jsx'
import CareersIntro from '../components/careers/CareersIntro.jsx'
import CareerBenefits from '../components/careers/CareerBenefits.jsx'
import CareerOpenings from '../components/careers/CareerOpenings.jsx'
import JobDetailsModal from '../components/careers/JobDetailsModal.jsx'
import CareersCTA from '../components/careers/CareersCTA.jsx'

export default function Careers() {
  const [activeJob, setActiveJob] = useState(null)
  const closeJob = useCallback(() => setActiveJob(null), [])

  return (
    <PageLayout>
      <CareersHero />
      <CareersIntro />
      <CareerBenefits />
      <CareerOpenings onView={setActiveJob} />
      <JobDetailsModal job={activeJob} onClose={closeJob} />
      <CareersCTA />
    </PageLayout>
  )
}
