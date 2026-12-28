import heroImage from '../assets/images/decor/certificates-hero.jpg'

// Verified certificate documents from KHIZAR FORGE AND FITTINGS.
// Only publish certificates that the company has supplied as official documents.
// Never add personal or bank details from the Udyam document to this file.

export const certificatesHero = {
  label: 'Certificates',
  title: 'Certifications & Registrations',
  description:
    'Explore the official certifications and registration documents of Khizar Forge and Fittings.',
  image: heroImage,
  imageAlt: 'Illustrative industrial image: inspection bench with a stainless steel flange and caliper',
}

export const certificatesList = {
  eyebrow: 'Official Documents',
  title: 'Certificates & Registrations',
  subtitle:
    'Verified certificates and registration documents provided by KHIZAR FORGE AND FITTINGS.',
  emptyTitle: 'Certificate information will be updated soon.',
  emptyMessage:
    'Verified certificate details and approved documents will appear here once the company provides them.',
  note: 'Only official company documents are shown. The Udyam preview shows the certificate page only. Personal and bank details are masked and the full Udyam PDF is not published.',
}

export const certificatesData = [
  {
    id: 'udyam-registration',
    category: 'Government Registration',
    title: 'Udyam Registration Certificate',
    organization: 'Government of India — Ministry of Micro, Small and Medium Enterprises',
    number: 'UDYAM-MH-17-0267346',
    standard: 'Udyam Registration — Micro Enterprise (Manufacturing)',
    issueDate: '10/12/2026',
    dateLabel: 'Registration Date',
    expiryDate: null,
    scope: null,
    image: '/certificates/udyam-registration.webp',
    imageAlt:
      'Udyam Registration Certificate for Khizar Forge and Fittings, Udyam Registration Number UDYAM-MH-17-0267346',
    file: null,
    previewAvailable: true,
    downloadAvailable: false,
    downloadNote:
      'Privacy-redacted preview only. The full Udyam PDF is not published because it contains personal and bank details.',
    additionalDetails: [
      { label: 'Enterprise Type', value: 'Micro Enterprise' },
      { label: 'Major Activity', value: 'Manufacturing' },
      { label: 'Classification Year', value: '2026-27' },
      { label: 'Date of Incorporation / Registration', value: '09/12/2026' },
      { label: 'Date of Commencement of Production / Business', value: '09/12/2026' },
      { label: 'NIC Codes', value: '24106, 25910, 25920' },
    ],
  },
  {
    id: 'iso-9001-2015',
    category: 'Quality Management System',
    title: 'ISO 9001:2015 Quality Management System Certificate',
    organization: 'VERITAS MANAGEMENT SYSTEM UK LTD.',
    number: '190VMSK083701',
    standard: 'ISO 9001:2015',
    issueDate: '15-DEC-2026',
    dateLabel: 'Issuance Date',
    initialRegistrationDate: '15-DEC-2026',
    expiryDate: '14-DEC-2029',
    firstSurveillanceDue: '14-DEC-2027',
    secondSurveillanceDue: '14-DEC-2028',
    scope:
      'MANUFACTURE AND SUPPLY OF STAINLESS STEEL, ALLOY STEEL AND CARBON STEEL FLANGES, RINGS, FITTINGS, FORGED COMPONENTS AND SYPHONS',
    image: '/certificates/iso-9001-2015.webp',
    imageAlt:
      'ISO 9001:2015 Quality Management System Certificate issued to Khizar Forge and Fittings by Veritas Management System UK Ltd., certificate number 190VMSK083701',
    file: '/certificates/iso-9001-2015-khizar-forge-and-fittings.pdf',
    previewAvailable: true,
    downloadAvailable: true,
    downloadNote: null,
    additionalDetails: [
      {
        label: 'Certification Body Address',
        value:
          '33- Summit House, Hanworth Road, Sunbury-on-Thames TW16 5DA, London, United Kingdom',
      },
      { label: 'Certification Body Email', value: 'info@iso-uk.co.uk' },
      { label: 'Certificate Verification', value: 'www.iso-uk.co.uk (clients list)' },
      {
        label: 'Validity Condition',
        value:
          'Valid subject to successful completion of the surveillance audit on or before the due date.',
      },
    ],
  },
]
