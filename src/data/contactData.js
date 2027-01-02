import heroImage from '../assets/images/decor/contact-hero.jpg'
import { addresses } from './addresses.js'

// Company details come from official KHIZAR FORGE AND FITTINGS information.

export const contactHero = {
  title: 'Contact Us',
  description:
    'Get in touch with Khizar Forge and Fittings for product enquiries and quotations.',
  image: heroImage,
  imageAlt: 'Stacked piping components on pallets at a factory loading area at dusk',
}

export const contactInfo = {
  eyebrow: 'Contact Information',
  title: 'Get in Touch',
  description:
    'Reach our team by phone or email, or visit our office or factory.',
  cards: [
    ...addresses.map((address) => ({
      id: address.id,
      title: `${address.label} Address`,
      value: address.lines,
    })),
    { id: 'phone', title: 'Phone Number', value: '+91 9763603638' },
    {
      id: 'email',
      title: 'Email Address',
      value: ['sales@khizarfittings.com', 'qc@khizarfittings.com', 'sabir@khizarfittings.com'],
    },
  ],
}

export const contactEnquiry = {
  eyebrow: 'Enquiry',
  title: 'Send Us an Enquiry',
  description: 'Share your product requirements with us.',
}

export const contactLocation = {
  eyebrow: 'Location',
  title: 'Find Our Locations',
}

export const contactCta = {
  title: 'Looking for Product Pricing?',
  description: 'Request a quote for our official piping products.',
}
