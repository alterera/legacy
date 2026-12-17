import { NextResponse } from 'next/server'

export async function GET() {
  const baseUrl = 'https://alterera.net'

  const robotsTxt = `
# Allow all crawlers
User-agent: *
Allow: /

# Sitemaps
Sitemap: ${baseUrl}/sitemap.xml

# Disallow admin and API routes
Disallow: /api/
Disallow: /admin/
Disallow: /studio/
Disallow: /_next/
`

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
} 