import type { MetadataRoute } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// The assistant and AI-search crawlers we explicitly want here. `*` already
// allows them, but several of these (Google-Extended, Applebot-Extended) are
// opt-out tokens that publishers commonly block, so naming them with an
// explicit allow states the intent rather than leaving it to a default —
// and keeps the intent visible if the `*` rule is ever tightened.
const AI_CRAWLERS = [
  'GPTBot', // OpenAI training + ChatGPT browsing corpus
  'OAI-SearchBot', // ChatGPT search index
  'ChatGPT-User', // fetches a page when a user asks about it
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended', // Gemini + AI Overviews grounding
  'Applebot',
  'Applebot-Extended',
  'meta-externalagent',
  'Meta-ExternalFetcher',
  'Amazonbot',
  'Bytespider',
  'cohere-ai',
  'YouBot',
  'DuckAssistBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    // Only /api/ is robots-blocked. Private pages (/gift, /song, /create,
    // /my-songs) use meta noindex instead — a robots block would stop
    // crawlers from ever seeing the noindex, and would break gift link
    // previews (Meta's preview crawler respects robots.txt).
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/api/'],
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
