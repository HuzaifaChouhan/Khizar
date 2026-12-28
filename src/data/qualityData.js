import heroImage from '../assets/images/decor/quality-hero.jpg'
import philosophyImage from '../assets/images/decor/quality-philosophy.jpg'
import inspectionImage from '../assets/images/decor/quality-inspection.jpg'
import precisionComponentsImage from '../assets/images/decor/quality-gallery-precision.jpg'
import engineeringImage from '../assets/images/decor/quality-gallery-inspection.jpg'
import manufacturingImage from '../assets/images/decor/quality-gallery-manufacturing.jpg'
import equipmentImage from '../assets/images/decor/quality-gallery-equipment.jpg'

// Confirmed company information only. Do not add unverified certifications,
// standards, testing methods, equipment or internal procedures.

export const qualityHero = {
  title: 'Quality Assurance',
  description:
    'Every IBR product is manufactured, tested and certified as per IBR norms, ensuring complete reliability for boiler, pressure and high-temperature applications.',
  image: heroImage,
  imageAlt: 'Quality inspector measuring a stainless steel flange with a digital caliper',
}

export const qualityPhilosophy = {
  eyebrow: 'Quality Philosophy',
  title: 'Committed to Quality',
  content:
    'At Khizar Forge and Fittings, quality, safety, and compliance are fundamental to our manufacturing approach. As an IBR-approved manufacturer and supplier of high-precision piping components, we recognize the importance of meeting applicable requirements for boiler, pressure, and industrial applications. Our commitment is reflected in our focus on precision manufacturing, product consistency, material documentation, and applicable inspection requirements.',
  tagline: 'Manufactured With Precision. Delivered With Trust.',
  image: philosophyImage,
  imageAlt: 'Quality engineer measuring machined stainless steel components with a micrometer',
  blocks: [
    {
      id: 'quality-commitment',
      title: 'Quality Commitment',
      description:
        'Quality remains central to our approach to manufacturing and supplying industrial piping components. We emphasize applicable requirements, product conformity, and relevant documentation for industrial applications.',
    },
    {
      id: 'precision',
      title: 'Precision',
      description:
        'Precision is important in the manufacture of piping components and fittings. Attention to dimensions, product specifications, and application requirements helps support accurate product selection and fitment.',
    },
    {
      id: 'consistency',
      title: 'Consistency',
      description:
        'Consistency in product specifications, manufacturing requirements, and documentation is important for dependable industrial supply. We focus on maintaining alignment with applicable product requirements.',
    },
    {
      id: 'reliability',
      title: 'Reliability',
      description:
        'Reliable industrial components depend on suitable materials, appropriate specifications, and required inspection and documentation. We support industrial buyers with products intended for their stated application requirements.',
    },
  ],
}

export const qualityProcess = {
  eyebrow: 'Quality Control',
  title: 'Quality Control Process',
  subtitle:
    'We focus on consistent quality at every stage, from material selection to final finishing.',
  items: [
    {
      id: 'quality-stage-1',
      title: 'Material & Specification Review',
      description:
        'Review the applicable product requirements, material specifications, dimensions, and intended application before proceeding with product-related activities.',
    },
    {
      id: 'quality-stage-2',
      title: 'Manufacturing & Workmanship',
      description:
        'Manufacturing activities should be aligned with the applicable product specifications and required workmanship criteria.',
    },
    {
      id: 'quality-stage-3',
      title: 'Dimensional Verification',
      description:
        'Dimensions and relevant product features may be checked against the applicable drawing, specification, or purchase requirement.',
    },
    {
      id: 'quality-stage-4',
      title: 'Inspection & Documentation',
      description:
        'Applicable inspection requirements and supporting documentation are reviewed according to the product category and customer requirements.',
    },
    {
      id: 'quality-stage-5',
      title: 'Final Product Review',
      description:
        'Before dispatch, applicable product requirements, identification, documentation, and delivery-related checks should be reviewed as required.',
    },
  ],
  note: 'Process descriptions are general quality-related stages and should not be interpreted as confirmed company-specific procedures.',
}

export const inspectionTesting = {
  eyebrow: 'Quality Checks',
  title: 'Inspection & Testing',
  image: inspectionImage,
  imageAlt: 'Quality inspector checking a stainless steel flange with a height gauge in a metrology lab',
  fields: [
    {
      id: 'inspection-procedures',
      title: 'Inspection Procedures',
      description:
        'Inspection requirements are determined by the applicable product specifications, purchase requirements, and relevant compliance obligations. Inspection activities should be performed as applicable to the product.',
    },
    {
      id: 'testing-methods',
      title: 'Testing Methods',
      description:
        'Testing requirements vary according to product type, material, specifications, and intended application. Applicable testing must be conducted in accordance with the relevant requirements.',
    },
    {
      id: 'dimensional-verification',
      title: 'Dimensional Verification',
      description:
        'Dimensional verification involves checking relevant product dimensions against the applicable drawings, specifications, or purchase requirements.',
    },
    {
      id: 'material-verification',
      title: 'Material Verification',
      description:
        'Material verification involves reviewing relevant material identification and supporting material documentation where required. Material Test Certificates (MTC) are provided as applicable.',
    },
    {
      id: 'final-inspection',
      title: 'Final Inspection',
      description:
        'Final inspection requirements may include applicable product conformity checks, documentation review, identification, and dispatch-related requirements.',
    },
  ],
  note: 'Inspection and testing requirements depend on the applicable product specification, order requirements, and compliance obligations.',
}

export const qualityDocumentation = {
  eyebrow: 'Documentation',
  title: 'Quality Documentation & Compliance',
  content:
    'Khizar Forge and Fittings operates as an IBR-approved manufacturer and supplier of piping components. Applicable documentation and inspection requirements depend on the product category, order specifications, and relevant compliance requirements.',
  items: [
    {
      id: 'documentation-ibr',
      icon: 'ibr',
      title: 'IBR Test Certificates',
      description:
        'IBR Test Certificates are provided for applicable IBR items in accordance with the relevant requirements.',
    },
    {
      id: 'documentation-mtc',
      icon: 'material',
      title: 'Material Test Certificates (MTC)',
      description:
        'Material Test Certificates support material documentation for applicable products and are supplied as required.',
    },
    {
      id: 'documentation-third-party-inspection',
      icon: 'inspection',
      title: 'Third-Party Inspection',
      description:
        'Third-Party Inspection is available or arranged as required by the applicable order and inspection requirements.',
    },
  ],
  note: 'Documentation and inspection are provided as applicable to the product category, order specifications, and compliance requirements.',
  cta: {
    label: 'Contact Us for Documentation Requirements',
    to: '/contact',
  },
  secondaryCta: {
    label: 'View Certificates & Registrations',
    to: '/certificates',
  },
}

export const qualityRequirements = {
  eyebrow: 'Additional Information',
  title: 'Quality & Product Requirements',
  content:
    'Industrial piping components must be selected and supplied according to their intended application, material requirements, operating conditions, and applicable specifications.',
  items: [
    {
      id: 'requirement-specifications',
      icon: 'specifications',
      title: 'Product Specifications',
      description:
        'Product requirements may include dimensions, material specifications, product type, and applicable standards. These requirements should be established according to the intended application.',
    },
    {
      id: 'requirement-material-documentation',
      icon: 'documentation',
      title: 'Material Documentation',
      description:
        'Relevant material documentation, including Material Test Certificates, supports material traceability and documentation requirements where applicable.',
    },
    {
      id: 'requirement-compliance',
      icon: 'compliance',
      title: 'Compliance Requirements',
      description:
        'Compliance requirements depend on the product category, application, and applicable regulations. IBR-related requirements apply to relevant IBR products.',
    },
    {
      id: 'requirement-customer-inspection',
      icon: 'inspection',
      title: 'Customer Inspection Requirements',
      description:
        'Inspection and documentation requirements may vary according to customer specifications, order requirements, and applicable third-party inspection arrangements.',
    },
  ],
}

export const qualityGallery = {
  eyebrow: 'Quality Assurance Gallery',
  title: 'Quality in Focus',
  items: [
    {
      id: 'gallery-precision-components',
      title: 'Precision Components',
      image: precisionComponentsImage,
      imageAlt: 'Close-up of precision machined stainless steel components and fasteners',
    },
    {
      id: 'gallery-quality-inspection',
      title: 'Quality Inspection',
      image: engineeringImage,
      imageAlt: 'Engineer inspecting stainless steel pipe fittings with a caliper',
    },
    {
      id: 'gallery-manufacturing-process',
      title: 'Manufacturing Process',
      image: manufacturingImage,
      imageAlt: 'Production floor of a pipe fittings factory with forging and machining machines',
    },
    {
      id: 'gallery-industrial-equipment',
      title: 'Industrial Equipment',
      image: equipmentImage,
      imageAlt: 'Close-up of a benchtop machine working on a polished steel sample',
    },
  ],
  note: 'Images are representative industrial visuals. They do not show confirmed company facilities, equipment or employees.',
}

export const qualityCta = {
  eyebrow: 'Get in Touch',
  title: 'Need Quality Documentation for Your Requirements?',
  description:
    'Contact Khizar Forge and Fittings to discuss applicable product specifications, IBR-related documentation, Material Test Certificates, and inspection requirements.',
  actions: [
    { label: 'Request a Quote', to: '/quote', style: 'gold' },
    { label: 'Contact Us', to: '/contact', style: 'outline' },
  ],
}
