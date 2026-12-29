import { Suspense } from 'react'
import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import GitHub from '@/components/GitHub'
import CP from '@/components/CP'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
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
      <Projects />
      <Experience />
      <Suspense
        fallback={
          <section
            id="github"
            data-streaming-section="github"
            aria-hidden="true"
            style={{ minHeight: '100vh' }}
          />
        }
      >
        <GitHubSection />
      </Suspense>
      <Suspense
        fallback={
          <section
            id="leetcode"
            data-streaming-section="cp"
            aria-hidden="true"
            style={{ minHeight: '100vh' }}
          />
        }
      >
        <CPSection />
      </Suspense>
      <Contact />
    </main>
  )
}
