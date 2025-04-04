import { Metadata } from 'next'
import { sanityClient } from '@/lib/sanity'
import PolicyPage from '@/components/PolicyPage'
import { format } from 'date-fns'

export const metadata: Metadata = {
  title: 'Privacy Policy | Alterera',
  description: 'Learn how we collect, use, and protect your personal information in our privacy policy.',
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
    <section>
      <div className="md:px-28 px-6 pt-36 pb-16 text-white">
        <div className="flex flex-col justify-between gap-10 md:gap-48">
          <p className="text-white/80 font-medium">Legal</p>
          <div className="flex justify-between flex-col md:flex-row gap-10">
            <div className="flex flex-col gap-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl md:text-end">
                {privacyData.title}
              </h1>
              <p className="text-gray-400 text-sm md:text-base">
                Last updated: {format(new Date(privacyData.lastUpdated), "MMMM d, yyyy")}
              </p>
            </div>
          </div>
        </div>
      </div>
    <main className=''>
      <PolicyPage
        content={privacyData.content}
      />
    </main>
    </section>
  )
} 