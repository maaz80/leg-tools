import { TOOLS } from '@/lib/tools'
import { BLOGS } from '@/lib/blogs'

export default async function sitemap() {
  const baseUrl = 'https://legtools.com'

  // 1. Static Pages
  const staticPaths = [
    '',
    '/about',
    '/contact',
    '/disclaimer',
    '/faq',
    '/guide',
    '/privacy-policy',
    '/terms',
    '/blog',
  ]

  const staticUrls = staticPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1.0 : 0.8,
  }))

  // 2. Tool Pages
  const toolUrls = TOOLS.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  // 3. Blog Pages
  const blogUrls = BLOGS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticUrls, ...toolUrls, ...blogUrls]
}
