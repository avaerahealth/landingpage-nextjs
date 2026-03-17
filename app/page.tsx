import { BentoCard } from '@/components/bento-card'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Gradient } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Subheading } from '@/components/text'
import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  description:
    'We partner with senior communities to provide on-site Medicare Annual Wellness Visits, helping residents stay healthier while making care easy and convenient.',
}

function WellnessImage({
  src,
  alt,
}: {
  src: string
  alt: string
}) {
  return (
    <div className="relative size-full bg-gray-100">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  )
}

function Hero() {
  return (
    <div className="relative">
      <Gradient className="absolute inset-2 bottom-0 rounded-4xl ring-1 ring-[#2F6F91]/10 ring-inset" />
      <Container className="relative">
        <Navbar />
        <div className="pt-16 pb-24 sm:pt-24 sm:pb-32 md:pt-32 md:pb-48">
          <h1 className="font-display text-6xl/[0.9] font-medium tracking-tight text-balance text-[#1F3342] sm:text-8xl/[0.8] md:text-9xl/[0.8]">
            Preventive healthcare for your residents
          </h1>
          <p className="mt-8 max-w-3xl text-xl/7 font-medium text-[#1F3342]/80 sm:text-2xl/8">
            We partner with senior communities to provide on-site Medicare
            Annual Wellness Visits, helping residents stay healthier while
            making care easy and convenient.
          </p>
          <div className="mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
            <Button href="mailto:tryavaera@gmail.com">Partner with us</Button>
          </div>
        </div>
      </Container>
    </div>
  )
}

function WellnessVisitSection() {
  return (
    <section className="bg-linear-to-b from-[#FBFCFD] to-[#F7F3EE] py-32">
      <Container>
        <Subheading>Medicare Annual Wellness Visits</Subheading>
        <Heading as="h2" className="max-w-3xl">
          What is a Medicare Annual Wellness Visit?
        </Heading>
        <p className="mt-6 max-w-3xl text-lg/8 text-gray-600">
          A Medicare Annual Wellness Visit is a preventive health check that
          helps patients and their doctors stay ahead of potential health
          concerns.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6">
          <BentoCard
            eyebrow="Overview"
            title="Preventive care designed to catch issues early"
            description="During the visit, our physicians take time to understand each patient’s health history, review risks, and build a plan that supports long-term wellness."
            graphic={
              <WellnessImage
                src="/home/annual-wellness/overview.jpg"
                alt="Medicare Annual Wellness Visit overview"
              />
            }
            className="lg:col-span-6"
          />
          <BentoCard
            eyebrow="During the visit"
            title="Review medical history and medications"
            description="We review diagnoses, prescriptions, and recent health changes so every visit starts with a clear picture of the patient’s current care needs."
            graphic={
              <WellnessImage
                src="/home/annual-wellness/medications_and_history.jpg"
                alt="Reviewing medical history and medications"
              />
            }
            className="lg:col-span-3"
          />
          <BentoCard
            eyebrow="During the visit"
            title="Assess health risks and preventive needs"
            description="Our physicians evaluate risk factors and recommended preventive services to help patients stay ahead of concerns before they become bigger problems."
            graphic={
              <WellnessImage
                src="/home/annual-wellness/risk-assessment.jpg"
                alt="Assessing health risks and preventive needs"
              />
            }
            className="lg:col-span-3"
          />
          <BentoCard
            eyebrow="During the visit"
            title="Create or update a personalized prevention plan"
            description="Each patient receives a plan tailored to their needs, making it easier to track next steps, screenings, and preventive priorities over time."
            graphic={
              <WellnessImage
                src="/home/annual-wellness/prevention-plan.jpg"
                alt="Creating a personalized prevention plan"
              />
            }
            className="lg:col-span-3"
          />
          <BentoCard
            eyebrow="During the visit"
            title="Provide guidance to support independence and quality of life"
            description="We offer practical guidance that helps older adults stay informed, maintain independence, and feel confident in their preventive care plan."
            graphic={
              <WellnessImage
                src="/home/annual-wellness/quality-of-life.jpg"
                alt="Supporting independence and quality of life"
              />
            }
            className="lg:col-span-3"
          />
          <div className="lg:col-span-6 lg:flex lg:justify-center">
            <BentoCard
              eyebrow="Coverage"
              title="Covered by Medicare and free for eligible patients"
              description="These visits are a no-cost preventive benefit for eligible Medicare patients, making it easier for communities to offer meaningful care access to residents."
              graphic={
                <WellnessImage
                  src="/home/annual-wellness/covered-by-medicare.jpg"
                  alt="Medicare coverage for eligible patients"
                />
              }
              className="w-full lg:max-w-[calc(50%-0.5rem)]"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}

function CommunityPartnershipSection() {
  return (
    <section className="bg-[#FBFCFD] py-32">
      <Container>
        <Subheading>Community partnerships</Subheading>
        <Heading as="h2" className="mt-2 max-w-4xl">
          Why communities partner with Avaera Health
        </Heading>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6">
          <BentoCard
            eyebrow="Convenient for residents"
            title="Care brought directly to the community"
            description="We bring care directly to the community, removing the need for transportation or outside appointments."
            graphic={
              <WellnessImage
                src="/home/community-partners/care-to-community.jpg"
                alt="Physician care brought directly into a senior community"
              />
            }
            className="lg:col-span-2"
          />
          <BentoCard
            eyebrow="Preventive care that matters"
            title="Support healthier, more independent residents"
            description="Early identification of health risks helps residents stay healthier and maintain independence."
            graphic={
              <WellnessImage
                src="/home/community-partners/healthier-residents.jpg"
                alt="Healthier senior residents supported through preventive care"
              />
            }
            className="lg:col-span-2"
          />
          <BentoCard
            eyebrow="Easy for communities"
            title="A simple, coordinated process"
            description="We coordinate scheduling, provide licensed physicians, and work directly with residents."
            graphic={
              <WellnessImage
                src="/home/community-partners/coordinate.jpg"
                alt="Coordinated on-site scheduling and physician coverage"
              />
            }
            className="lg:col-span-2"
          />
        </div>
      </Container>
    </section>
  )
}

function GetStartedSection() {
  return (
    <section className="mx-2 mt-2 rounded-4xl bg-[#1F3342] py-32">
      <Container>
        <Heading as="h2" dark className="max-w-4xl">
          Bring preventive care directly to your community
        </Heading>
        <p className="mt-6 max-w-3xl text-lg/8 text-[#EAF4FA]">
          Avaera Health provides on-site Medicare Annual Wellness Visits for
          senior living communities. We coordinate the visits, provide licensed
          physicians, and work directly with residents.
        </p>
        <p className="mt-6 max-w-3xl text-lg/8 text-[#EAF4FA]">
          All services are covered by Medicare and provided at no cost to the
          community or eligible residents.
        </p>
        <div className="mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
          <Button href="#">Start a partnership</Button>
        </div>
      </Container>
    </section>
  )
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <main>
        <WellnessVisitSection />
        <CommunityPartnershipSection />
        <GetStartedSection />
      </main>
      <Footer />
    </div>
  )
}
