import heroImage from '../assets/images/decor/special-hero.jpg'
import introImage from '../assets/images/decor/special-intro.jpg'
import machineryImage from '../assets/images/decor/special-info.jpg'
import forgedFittingsImage from '../assets/images/decor/special-showcase-1.jpg'
import flangesImage from '../assets/images/decor/special-showcase-2.jpg'
import stainlessImage from '../assets/images/decor/special-showcase-3.jpg'

// Text in square brackets is editable placeholder content.
// Replace it with confirmed company information before launch.

export const specialHero = {
  label: 'Special',
  title: '[Special Section Title]',
  description: '[Company-Approved Special Section Introduction]',
  image: heroImage,
  imageAlt: 'Large custom forged stainless steel components under a workshop spotlight',
}

export const specialIntro = {
  eyebrow: 'Introduction',
  title: '[Special Section Introduction Heading]',
  content: '[Company-Approved Introduction]',
  image: introImage,
  imageAlt: 'Hot steel billet being forged under a press with sparks',
}

export const specialShowcase = {
  eyebrow: 'Showcase',
  title: 'Special Content Showcase',
  items: [
    {
      id: 'special-item-1',
      category: '[Category Label]',
      name: '[Special Item 01]',
      description: '[Editable Description]',
      image: forgedFittingsImage,
      imageAlt: 'Illustrative industrial image: custom forged stainless steel fittings on a dark steel table',
      cta: { label: 'Request a Quote', to: '/quote' },
    },
    {
      id: 'special-item-2',
      category: '[Category Label]',
      name: '[Special Item 02]',
      description: '[Editable Description]',
      image: flangesImage,
      imageAlt: 'Illustrative industrial image: large machined stainless steel flange ring on a workshop floor',
      cta: { label: 'Request a Quote', to: '/quote' },
    },
    {
      id: 'special-item-3',
      category: '[Category Label]',
      name: '[Special Item 03]',
      description: '[Editable Description]',
      image: stainlessImage,
      imageAlt: 'Illustrative industrial image: polished custom stainless steel components on a dark surface',
      cta: { label: 'Request a Quote', to: '/quote' },
    },
  ],
}

export const specialInformation = {
  eyebrow: 'Information',
  title: '[Special Information Heading]',
  description: '[Company-Approved Information]',
  image: machineryImage,
  imageAlt: 'Workshop rack holding custom fabricated stainless steel components',
  points: [
    '[Approved Information Point 01]',
    '[Approved Information Point 02]',
    '[Approved Information Point 03]',
  ],
}

export const specialDetails = {
  eyebrow: 'Details',
  title: 'Special Details',
  items: [
    {
      id: 'special-detail-1',
      category: '[Special Category]',
      name: '[Special Item 01]',
      description: '[Editable Description]',
      additionalInformation: '[Additional Information]',
      relatedInformation: '[Related Information]',
    },
    {
      id: 'special-detail-2',
      category: '[Special Category]',
      name: '[Special Item 02]',
      description: '[Editable Description]',
      additionalInformation: '[Additional Information]',
      relatedInformation: '[Related Information]',
    },
  ],
}

export const specialCta = {
  eyebrow: 'Get in Touch',
  title: '[CTA Heading]',
  description: '[Company-Approved CTA Description]',
  buttonLabel: 'Contact Us',
  buttonTo: '/contact',
}
