import { Factory, FileCheck, Layers, ShieldCheck, Truck, Users } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

// Official company claims only.
const FEATURES = [
  {
    title: 'IBR Certified Manufacturing',
    description: 'Approved for boiler and pressure applications.',
    icon: ShieldCheck,
  },
  {
    title: 'In-House Production',
    description: 'Better quality and better price.',
    icon: Factory,
  },
  {
    title: 'Complete Range',
    description: 'Manufacturing and supply in one place.',
    icon: Layers,
  },
  {
    title: 'TC / MTC With Every Dispatch',
    description: 'Test Certificates and Material Test Certificates with every dispatch.',
    icon: FileCheck,
  },
  {
    title: 'Export-Grade Packing',
    description: 'Export-grade packing and on-time delivery.',
    icon: Truck,
  },
  {
    title: 'Trusted By Industry',
    description: 'Trusted by boiler manufacturers, EPC and industrial buyers.',
    icon: Users,
  },
]

export default function WhyChooseUs() {
  return (
    <section id="quality" className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            theme="dark"
            align="left"
            eyebrow="Why Khizar"
            title="Why Khizar Is Different"
          />
          <Reveal delay={0.16} className="max-w-md">
            <p className="text-base leading-relaxed text-muted">
              From a single fitting to a full boiler package, Khizar Forge and Fittings delivers
              quality you can install with confidence.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon

            return (
              <Reveal key={feature.title} delay={index * 0.08}>
                <div className="group border-t border-white/10 pt-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                    <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
