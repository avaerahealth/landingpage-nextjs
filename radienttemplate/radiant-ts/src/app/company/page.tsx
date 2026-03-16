import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientBackground } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Lead, Subheading } from '@/components/text'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Company',
  description:
    'We’re on a mission to make preventive healthcare easier and more accessible for Medicare beneficiaries.',
}

function Header() {
  return (
    <Container className="mt-16">
      <Heading as="h1">Helping seniors stay healthy and independent</Heading>
      <Lead className="mt-6 max-w-3xl">
        We’re on a mission to make preventive healthcare easier and more
        accessible for Medicare beneficiaries by bringing Annual Wellness Visits
        directly to the communities where seniors live.
      </Lead>
      <section className="mt-16 grid grid-cols-1 lg:grid-cols-2 lg:gap-12">
        <div className="max-w-lg">
          <h2 className="text-2xl font-medium tracking-tight">Our Mission</h2>
          <p className="mt-6 text-sm/6 text-gray-600">
            At Avaera Health, we are dedicated to helping older adults stay
            healthier, longer through convenient preventive care. Our team
            partners with retirement communities, senior living facilities, and
            local organizations to provide Medicare Annual Wellness Visits at no
            cost to eligible patients.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            Preventive care is one of the most powerful tools for maintaining
            independence and quality of life. By identifying potential health
            risks early, reviewing medications, and helping patients create
            personalized prevention plans, we empower seniors to take an active
            role in their health.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            Our clinicians focus on delivering compassionate, patient-centered
            care that is respectful of each individual’s needs and
            circumstances. By bringing care directly into senior communities, we
            reduce barriers to healthcare and make it easier for people to
            receive the preventive services they deserve.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            We believe healthcare works best when it is accessible, proactive,
            and centered on the patient. Our goal is simple: help seniors live
            healthier lives through thoughtful preventive care.
          </p>
        </div>
        <div className="pt-20 lg:row-span-2 lg:-mr-16 xl:mr-auto">
          <div className="-mx-8 grid grid-cols-2 gap-4 sm:-mx-16 sm:grid-cols-4 lg:mx-0 lg:grid-cols-2 lg:gap-4 xl:gap-8">
            <div className="aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
              <img
                alt=""
                src="/company/1.jpg"
                className="block size-full object-cover"
              />
            </div>
            <div className="-mt-8 aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10 lg:-mt-32">
              <img
                alt=""
                src="/company/2.jpg"
                className="block size-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
              <img
                alt=""
                src="/company/3.jpg"
                className="block size-full object-cover"
              />
            </div>
            <div className="-mt-8 aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10 lg:-mt-32">
              <img
                alt=""
                src="/company/4.jpg"
                className="block size-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Container>
  )
}

function Person({
  name,
  description,
  img,
}: {
  name: string
  description: string
  img: string
}) {
  return (
    <li className="flex items-center gap-4">
      <img alt="" src={img} className="h-20 w-auto shrink-0 rounded-xl" />
      <div className="text-sm/6">
        <h3 className="font-medium">{name}</h3>
        <p className="text-gray-500">{description}</p>
      </div>
    </li>
  )
}

function Team() {
  return (
    <Container className="mt-32">
      <Subheading>Meet the team</Subheading>
      <Heading as="h3" className="mt-2">
        Founded by physicians who care deeply about preventive health
      </Heading>
      <Lead className="mt-6 max-w-3xl">
        Avaera was founded by two physicians who share a common belief:
        preventive care should be easy to access, especially for older adults.
      </Lead>
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="max-w-lg">
          <p className="text-sm/6 text-gray-600">
            Dr. Jill Berger and Dr. Delali Sessinou created the practice with a
            simple goal — to help Medicare patients stay healthier by making
            Annual Wellness Visits more convenient and accessible.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            During their years in clinical practice, they saw that many seniors
            were missing important preventive care simply because it was
            difficult to schedule appointments, travel to clinics, or navigate
            the healthcare system. Yet these visits can play a critical role in
            identifying health risks early, reviewing medications, and helping
            patients build a plan to maintain their independence and quality of
            life.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            That insight led them to a different approach: bring preventive care
            directly to where seniors live. By partnering with retirement
            communities and senior living centers, they make it easy for
            Medicare beneficiaries to receive their Annual Wellness Visit in a
            comfortable and familiar environment.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            Today, their focus remains the same — providing thoughtful,
            patient-centered care that helps seniors stay healthy, informed, and
            supported.
          </p>
        </div>
        <div className="max-lg:order-first max-lg:max-w-lg">
          <div className="aspect-3/2 overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
            <img
              alt=""
              src="/company/5.jpg"
              className="block size-full object-cover"
            />
          </div>
        </div>
      </div>
      <Subheading as="h3" className="mt-24">
        The team
      </Subheading>
      <hr className="mt-6 border-t border-gray-200" />
      <ul
        role="list"
        className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2"
      >
        <Person
          name="Dr. Jill Berger"
          description="Co-Founder"
          img="/company/JillBerger.jpeg"
        />
        <Person
          name="Dr. Delali Sessinou"
          description="Co-Founder"
          img="/company/DelaliSessinou.jpeg"
        />
      </ul>
    </Container>
  )
}


function Careers() {
  return (
    <Container className="my-32">
      <Subheading>Careers</Subheading>
      <Heading as="h3" className="mt-2">
        Join our fully remote team.
      </Heading>
      <Lead className="mt-6 max-w-3xl">
        Helping seniors stay healthy requires people who care deeply about the
        communities they serve. We are always looking for clinicians and team
        members who want to expand access to preventive care and make a lasting
        difference in the lives of older adults.
      </Lead>
      <p className="mt-6 max-w-3xl text-lg font-semibold">Be part of the mission</p>
      <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-[1fr_24rem]">
        <div className="lg:max-w-2xl">
          <Subheading as="h3">Open positions</Subheading>
          <div>
            <table className="w-full text-left">
              <colgroup>
                <col className="w-2/3" />
                <col className="w-1/3" />
                <col className="w-0" />
              </colgroup>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Location</th>
                  <th scope="col">Read more</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="colgroup" colSpan={3} className="px-0 pt-5 pb-0">
                    <div className="-mx-4 rounded-lg bg-gray-50 px-4 py-3 text-sm/6 font-semibold">
                      Medical
                    </div>
                  </th>
                </tr>
                <tr className="text-sm/6 font-normal">
                  <td className="px-0 py-4">MD, DO or NP</td>
                  <td className="px-0 py-4 text-gray-600">Remote</td>
                  <td className="px-0 py-4 text-right">
                    <Button variant="outline" href="#">
                      View listing
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default function Company() {
  return (
    <main className="overflow-hidden">
      <GradientBackground />
      <Container>
        <Navbar />
      </Container>
      <Header />
      <Team />
      <Careers />
      <Footer />
    </main>
  )
}
