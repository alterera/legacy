import { sanityClient } from '@/lib/sanity'

const baseUrl = 'https://alterera.net'

async function getProducts() {
  const query = `*[_type == "product"]{
    slug
  }`
  return await sanityClient.fetch(query)
}

async function getServices() {
  const query = `*[_type == "service"]{
    slug
  }`
  return await sanityClient.fetch(query)
}

async function getPortfolios() {
  const query = `*[_type == "portfolio"]{
    slug
  }`
  return await sanityClient.fetch(query)
}

export default async function sitemap(): Promise<{
  url: string
  lastModified: Date
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority: number
}[]> {
  const [products, services, portfolios] = await Promise.all([
    getProducts(),
    getServices(),
    getPortfolios(),
  ])

  const routes = [
    '',
    '/about',
    '/services',
    '/portfolio',
    '/products',
    '/contact',
    '/terms-of-use',
    '/privacy-policy',
    '/refund-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const productRoutes = products.map((product: { slug: { current: string } }) => ({
    url: `${baseUrl}/products/${product.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const serviceRoutes = services.map((service: { slug: { current: string } }) => ({
    url: `${baseUrl}/services/${service.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  const portfolioRoutes = portfolios.map((portfolio: { slug: { current: string } }) => ({
    url: `${baseUrl}/portfolio/${portfolio.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...routes, ...productRoutes, ...serviceRoutes, ...portfolioRoutes]
} 