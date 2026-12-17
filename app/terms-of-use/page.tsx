import { Metadata } from 'next'
import { sanityClient } from '@/lib/sanity'
import PolicyPage from '@/components/PolicyPage'

export const metadata: Metadata = {
  title: 'Terms of Use | Alterera Networks',
  description: 'Read our terms of use to understand the rules and guidelines for using our services.',
  openGraph: {
    title: 'Terms of Use | Alterera Networks',
    description: 'Read our terms of use to understand the rules and guidelines for using our services.',
    url: 'https://alterera.net/terms-of-use',
    siteName: 'Alterera Networks',
    type: 'website',
  },
  alternates: { canonical: 'https://alterera.net/terms-of-use' },
}

async function getTermsData() {
  const query = `*[_type == "policy" && type == "terms"][0]{
    title,
    content,
    lastUpdated
  }`
  
  const data = await sanityClient.fetch(query)
  return data
}

export default async function TermsPage() {
  const termsData = await getTermsData()
  return (
    <PolicyPage
      path="/terms-of-use"
      title={termsData?.title}
      lastUpdated={termsData?.lastUpdated}
      content={termsData?.content}
    />
  );
} 