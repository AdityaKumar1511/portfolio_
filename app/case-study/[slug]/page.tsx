import { notFound, permanentRedirect } from 'next/navigation'
import { caseStudies } from '@/data/caseStudiesData'

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }))
}

export default async function CaseStudyRedirect({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!caseStudies[slug]) {
    notFound()
  }
  permanentRedirect(`/projects/${slug}`)
}
