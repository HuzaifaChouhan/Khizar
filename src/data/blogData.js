import heroImage from '../assets/images/decor/blog-hero.jpg'

// No blog posts are published yet. Add confirmed company posts here only.

export const blogHero = {
  label: 'Blog',
  title: 'Blog',
  description:
    'Updates and information about piping components and industrial supply from Khizar Forge and Fittings.',
  image: heroImage,
  imageAlt:
    'Illustrative industrial image: modern factory floor with machining equipment and piping components',
}

export const blogEmptyState = {
  title: 'No Blog Posts Published Yet',
  description:
    'Articles on piping components, materials, and industrial supply are being prepared. In the meantime, explore our products, industries, and quality pages.',
  links: [
    { label: 'Explore Products', to: '/products' },
    { label: 'Industries Served', to: '/industries' },
    { label: 'Quality Documentation', to: '/quality' },
  ],
}
