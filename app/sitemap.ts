import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    {
      url: 'https://www.dinarimob.dz',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://www.dinarimob.dz/track',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]
}
