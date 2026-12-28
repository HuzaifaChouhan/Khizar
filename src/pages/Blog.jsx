import PageLayout from '../components/PageLayout.jsx'
import BlogHero from '../components/blog/BlogHero.jsx'
import BlogList from '../components/blog/BlogList.jsx'

export default function Blog() {
  return (
    <PageLayout>
      <BlogHero />
      <BlogList />
    </PageLayout>
  )
}
