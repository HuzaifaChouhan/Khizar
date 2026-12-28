import heroImage from '../assets/images/decor/technical-hero.jpg'
import introImage from '../assets/images/decor/technical-intro.jpg'

// Confirmed company information only. Do not add unverified specifications,
// standards, documents or engineering data.

export const technicalHero = {
  label: 'Technical',
  title: 'Technical Information',
  description:
    'Explore technical information for piping components, fittings, flanges, and related industrial products from Khizar Forge and Fittings.',
  image: heroImage,
  imageAlt:
    'Illustrative industrial image: piping component blueprints, flange and caliper on a steel workbench',
}

export const technicalIntro = {
  eyebrow: 'Overview',
  title: 'Technical Guidance for Piping Components',
  description:
    'Technical requirements vary by product type, material, dimensions, and intended application. Use the product categories below to find the relevant range, and contact our team to discuss specifications, documentation, and inspection requirements for your order.',
  image: introImage,
  imageAlt:
    'Illustrative industrial image: engineer reviewing technical drawings beside industrial steel pipes',
}

export const technicalCategories = [
  {
    id: 'technical-category-buttweld',
    name: 'Buttweld Fittings',
    description:
      'Elbows, tees, reducers, caps, bends, and stub ends manufactured in-house under IBR for welded pipe connections.',
    to: '/products/category/buttweld-fittings',
  },
  {
    id: 'technical-category-socket-threaded',
    name: 'Socket Weld & Threaded Fittings',
    description:
      'Socket weld and threaded fittings, including elbows, tees, couplings, unions, caps, plugs, nipples, and bushings.',
    to: '/products/category/socket-weld-fittings',
  },
  {
    id: 'technical-category-flanges',
    name: 'Forged & Plate Flanges',
    description:
      'Forged flanges and plate flanges for bolted pipe connections, including slip on, weld neck, blind, socket weld, and threaded types.',
    to: '/products/category/forged-flanges',
  },
  {
    id: 'technical-category-trading',
    name: 'Plates, Bars, Pipes, Tubes & Valves',
    description:
      'Plates, round bars, pipes, tubes, valves, and boiler parts and accessories supplied through our Premium Trading Division.',
    to: '/products/category/pipes-tubes',
  },
]

export const technicalDocumentation = {
  eyebrow: 'Documentation',
  title: 'Technical Documentation',
  description:
    'Documentation and inspection requirements depend on the product category, order specifications, and applicable compliance requirements.',
  items: [
    {
      id: 'technical-doc-specifications',
      title: 'Product Specifications',
      description:
        'Product requirements may include dimensions, material specifications, product type, and applicable standards. Confirm these details for your intended application before ordering.',
    },
    {
      id: 'technical-doc-mtc',
      title: 'Material Documentation',
      description:
        'Material Test Certificates (MTC) support material documentation for applicable products and are supplied as required.',
    },
    {
      id: 'technical-doc-ibr',
      title: 'IBR Test Certificates',
      description:
        'IBR Test Certificates are provided for applicable IBR items in accordance with the relevant requirements.',
    },
    {
      id: 'technical-doc-tpi',
      title: 'Third-Party Inspection',
      description:
        'Third-Party Inspection is available or arranged as required by the applicable order and inspection requirements.',
    },
  ],
  link: { label: 'View Quality Documentation & Compliance', to: '/quality' },
}

export const technicalCta = {
  eyebrow: 'Get in Touch',
  title: 'Need Technical Information for Your Requirement?',
  description:
    'Contact Khizar Forge and Fittings to discuss product specifications, documentation, and inspection requirements for your order.',
  buttonLabel: 'Contact Us',
  buttonTo: '/contact',
}
