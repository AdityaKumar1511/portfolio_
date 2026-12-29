import { Suspense } from 'react'
import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import GitHub from '@/components/GitHub'
import CP from '@/components/CP'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import SectionCurtain from '@/components/SectionCurtain'
import { getCPData } from '@/lib/cp'
import { getGithubData } from '@/lib/github'

export const revalidate = 3600

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

async function GitHubSection() {
  const githubData = await getGithubData()
  return <GitHub initialData={githubData} />
}

async function CPSection() {
  const cpData = await getCPData()
  return <CP initialData={cpData} />
}

export default function Page() {
  return (
    <main id="main-content">
      <Hero />
      <About />
      <SectionCurtain
        fromBg="linear-gradient(to right, #0d0d0c 0% 33.333%, #d84005 33.333% 66.666%, #0d0d0c 66.666% 100%)"
        fromBgMobile="#0d0d0c"
        toBg="var(--black)"
      />
      <Projects />
      <SectionCurtain fromBg="var(--black)" toBg="var(--aths-special)" flip />
      <Experience />
      <SectionCurtain fromBg="var(--aths-special)" toBg="var(--ming)" />
      <Suspense
        fallback={
          <section
            id="github"
            data-streaming-section="github"
            aria-hidden="true"
            style={{ minHeight: '100vh', background: 'var(--ming)' }}
          />
        }
      >
        <GitHubSection />
      </Suspense>
      <SectionCurtain fromBg="var(--ming)" toBg="var(--black)" flip />
      <Suspense
        fallback={
          <section
            id="leetcode"
            data-streaming-section="cp"
            aria-hidden="true"
            style={{ minHeight: '100vh', background: 'var(--black)' }}
          />
        }
      >
        <CPSection />
      </Suspense>
      <SectionCurtain fromBg="var(--black)" toBg="var(--aths-special)" />
      <Contact />
    </main>
  )
}
