import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientBackground } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Lead, Subheading } from '@/components/text'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Radiant raises $100M Series A from Tailwind Ventures',
  description: 'Placeholder article route until the full blog migration is completed.',
}

export default function BlogArticlePlaceholder() {
  return (
    <main className="overflow-hidden">
      <GradientBackground />
      <Container>
        <Navbar />
      </Container>
      <Container className="mt-16 mb-32 max-w-4xl">
        <Subheading>Featured announcement</Subheading>
        <Heading as="h1" className="mt-2">
          Radiant raises $100M Series A from Tailwind Ventures
        </Heading>
        <Lead className="mt-6 max-w-3xl">
          This article route is available so the homepage banner works during
          Phase 2. The complete blog and article content are still scheduled for
          a later migration phase.
        </Lead>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/blog">Back to blog</Button>
          <Button href="/company" variant="outline">About the company</Button>
        </div>
      </Container>
      <Footer />
    </main>
  )
}