import { Briefcase } from 'lucide-react'
import JobCard from './JobCard.jsx'
import EmptyState from '../EmptyState.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { careerOpenings, jobOpenings } from '../../data/careersData.js'

export default function CareerOpenings({ onView }) {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={careerOpenings.eyebrow}
          title={careerOpenings.title}
          subtitle={careerOpenings.subtitle}
        />

        {jobOpenings.length > 0 ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {jobOpenings.map((job, index) => (
              <Reveal key={job.id} delay={index * 0.07} className="h-full">
                <JobCard job={job} onView={onView} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.12}>
            <div className="mx-auto mt-12 max-w-3xl lg:mt-16">
              <EmptyState
                icon={Briefcase}
                title={careerOpenings.emptyState.title}
                description={careerOpenings.emptyState.description}
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
