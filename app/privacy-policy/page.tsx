import { Metadata } from 'next'
import { sanityClient } from '@/lib/sanity'
import PolicyPage from '@/components/PolicyPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | Alterera Networks',
  description: 'Learn how we collect, use, and protect your personal information in our privacy policy.',
  openGraph: {
    title: 'Privacy Policy | Alterera Networks',
    description: 'Learn how we collect, use, and protect your personal information.',
    url: 'https://alterera.net/privacy-policy',
    siteName: 'Alterera Networks',
    type: 'website',
  },
  alternates: { canonical: 'https://alterera.net/privacy-policy' },
}

async function getPrivacyData() {
  const query = `*[_type == "policy" && type == "privacy"][0]{
    title,
    content,
    lastUpdated,
    metaDescription
  }`
  
  const data = await sanityClient.fetch(query)
  return data
}

export default async function PrivacyPage() {
  const privacyData = await getPrivacyData()
  return (
    <PolicyPage
      path="/privacy-policy"
      title={privacyData?.title}
      lastUpdated={privacyData?.lastUpdated}
      content={privacyData?.content}
    />
  );
} 