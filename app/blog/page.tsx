import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientBackground } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Lead, Subheading } from '@/components/text'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Radiant blog content will be migrated in a later phase.',
}

export default function BlogIndex() {
  return (
    <main className="overflow-hidden">
      <GradientBackground />
      <Container>
        <Navbar />
      </Container>
      <Container className="mt-16 mb-32">
        <Subheading>Blog</Subheading>
        <Heading as="h1" className="mt-2">Blog migration coming next.</Heading>
        <Lead className="mt-6 max-w-3xl">
          The Phase 2 marketing routes are now in place. The full Radiant blog is
          planned for a later migration phase, so this placeholder keeps current
          navigation working in the meantime.
        </Lead>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/">Back to homepage</Button>
          <Button href="/pricing" variant="outline">View pricing</Button>
        </div>
      </Container>
      <Footer />
    </main>
  )
}