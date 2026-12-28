import oilGas from '../assets/images/industries/oil-gas.jpg'
import construction from '../assets/images/industries/construction.jpg'
import manufacturing from '../assets/images/industries/manufacturing.jpg'
import infrastructure from '../assets/images/industries/infrastructure.jpg'
import engineering from '../assets/images/industries/engineering.jpg'

export const industries = [
  {
    id: 'oil-gas',
    title: 'Oil & Gas',
    image: oilGas,
    imageAlt: 'Refinery towers and pipe racks lit at dusk',
    featured: true,
  },
  {
    id: 'construction',
    title: 'Construction',
    image: construction,
    imageAlt: 'Steel structural framework at a construction site',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    image: manufacturing,
    imageAlt: 'Modern factory floor with automated production machines',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    image: infrastructure,
    imageAlt: 'Large steel piping network at an industrial plant',
  },
  {
    id: 'engineering',
    title: 'Engineering',
    image: engineering,
    imageAlt: 'Engineer reviewing drawings beside industrial piping',
  },
]
