import { Metadata } from 'next'
import { sanityClient } from '@/lib/sanity'
import PolicyPage from '@/components/PolicyPage'
import { format } from "date-fns";

export const metadata: Metadata = {
  title: 'Terms of Use | Alterera',
  description: 'Read our terms of use to understand the rules and guidelines for using our services.',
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
    <section>
      <div className="md:px-28 px-6 pt-36 pb-16 text-white">
        <div className="flex flex-col justify-between gap-10 md:gap-48">
          <p className="text-white/80 font-medium">Legal</p>
          <div className="flex justify-between flex-col md:flex-row gap-10">
            <div className="flex flex-col gap-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl md:text-end">
                {termsData.title}
              </h1>
              <p className="text-gray-400 text-sm md:text-base">
                Last updated: {format(new Date(termsData.lastUpdated), "MMMM d, yyyy")}
              </p>
            </div>
          </div>
        </div>
      </div>
    <main>
      <PolicyPage
        content={termsData.content}
      />
    </main>
    </section>
  )
} 