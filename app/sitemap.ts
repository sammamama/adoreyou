import type { MetadataRoute } from 'next';
import { OCCASIONS } from '@/lib/occasions';
import { RECIPIENTS } from '@/lib/recipients';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// /create, /song, /gift and /my-songs are deliberately absent — they are
// noindex. The indexable surface is the landing pages under /songs plus the
// static marketing pages.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1 },
    {
      url: `${baseUrl}/songs`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/gift-ideas`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...OCCASIONS.map((occasion) => ({
      url: `${baseUrl}/songs/${occasion.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...RECIPIENTS.map((recipient) => ({
      url: `${baseUrl}/songs/for/${recipient.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/how-it-works`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
