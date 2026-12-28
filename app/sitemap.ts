import type { MetadataRoute } from 'next'
import { BANK_DECKS } from '@/lib/bank'

const SITE_URL = 'https://kartwketab.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const decks = BANK_DECKS.flatMap((d) => [
    { url: `${SITE_URL}/quiz/${d.slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${SITE_URL}/bank/flashcards/${d.slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 },
  ])
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/quiz`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/bank/flashcards`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...decks,
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ]
}
