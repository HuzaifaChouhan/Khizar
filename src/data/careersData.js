import heroImage from '../assets/images/decor/careers-hero.jpg'
import introImage from '../assets/images/decor/careers-intro.jpg'

// Company content on this page comes from official KHIZAR FORGE AND FITTINGS
// information. Do not add claims that the company has not confirmed.

export const careersHero = {
  label: 'Manufactured With Precision. Delivered With Trust.',
  title: 'CAREERS AT KHIZAR',
  description:
    'Be part of an industrial environment focused on precision-engineered piping components, manufacturing quality, and dependable supply solutions.',
  image: heroImage,
  imageAlt: 'Engineers in safety helmets walking through a metal fabrication workshop',
}

export const careersIntro = {
  eyebrow: 'Careers',
  title: 'Build Your Future in Industrial Engineering',
  paragraphs: [
    'Khizar Forge and Fittings is an IBR-approved manufacturer and trusted supplier of high-precision piping components, based in Vasai, Mumbai, India.',
    'Our work spans in-house manufacturing under IBR and a Premium Trading Division supplying a wide range of industrial piping components, materials, valves, and boiler accessories.',
  ],
  image: introImage,
  imageAlt: 'Machinist teaching a trainee to operate a metal lathe',
}

export const careerBenefits = {
  eyebrow: 'Why Khizar',
  title: 'WORK WITH PRECISION. GROW WITH PURPOSE.',
  subtitle:
    'Our business brings together in-house manufacturing, IBR quality standards and a complete industrial supply range.',
  items: [
    {
      id: 'manufacturing-excellence',
      icon: 'manufacturing',
      title: 'Manufacturing Excellence',
      description:
        'In-house manufacturing under Indian Boiler Regulations (IBR), with full quality control across production.',
    },
    {
      id: 'quality-compliance',
      icon: 'compliance',
      title: 'Quality & Compliance',
      description:
        'Quality, safety and compliance are mandatory in IBR work. Products are manufactured, tested and certified as per IBR norms.',
    },
    {
      id: 'industrial-engineering',
      icon: 'engineering',
      title: 'Industrial Engineering',
      description:
        'Work involves high-precision piping components, including buttweld fittings, socket weld fittings, threaded fittings and flanges.',
    },
    {
      id: 'complete-industrial-solutions',
      icon: 'solutions',
      title: 'Complete Industrial Solutions',
      description:
        'The business combines in-house manufacturing with a Premium Trading Division supplying materials, valves and boiler accessories.',
    },
  ],
}

export const careerOpenings = {
  eyebrow: 'Opportunities',
  title: 'CURRENT OPENINGS',
  subtitle: 'Explore available opportunities and discover roles within our industrial business.',
  emptyState: {
    title: 'NO CURRENT OPENINGS',
    description:
      'There are no listed vacancies at the moment. Please check back later for future opportunities.',
  },
}

// Add official vacancies here. Each entry needs: id, slug, title, department,
// location, employmentType, experience, description, responsibilities,
// qualifications and skills. Set applyUrl only when an approved application
// destination is supplied. Leave it empty to disable the Apply Now button.
// Example:
// {
//   id: 'job-1',
//   slug: '[job-slug]',
//   title: '[Job Title]',
//   department: '[Department]',
//   location: '[Location]',
//   employmentType: '[Employment Type]',
//   experience: '[Experience Requirement]',
//   description: '[Job Description]',
//   responsibilities: ['[Responsibility]'],
//   qualifications: ['[Qualification]'],
//   skills: ['[Skill]'],
//   applyUrl: '',
// }
export const jobOpenings = []

export const careersCta = {
  title: 'Interested in Connecting With Us?',
  description: 'Reach out to our team for further information.',
}
