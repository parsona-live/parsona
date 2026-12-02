import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://www.parsona.live'
const IS_PRODUCTION_SITE =
  SITE_URL === 'https://www.parsona.live' || SITE_URL === 'https://parsona.live'

const DISALLOW_PRIVATE_PATHS = [
  '/api/',
  '/admin/',
  '/dashboard/',
  '/inbox/',
  '/contacts/',
  '/pipelines/',
  '/broadcasts/',
  '/automations/',
  '/flows/',
  '/business/',
  '/agents/',
  '/notifications/',
  '/settings/',
  '/join/',
  '/auth/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
]

const ALLOW_PUBLIC_PATHS = [
  '/',
  '/features',
  '/channels',
  '/pricing',
  '/about',
  '/faq',
  '/privacy',
  '/terms',
  '/data-policy',
  '/llms.txt',
]

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION_SITE) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    }
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: ALLOW_PUBLIC_PATHS,
        disallow: DISALLOW_PRIVATE_PATHS,
      },
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'PerplexityBot',
          'Applebot-Extended',
        ],
        allow: ALLOW_PUBLIC_PATHS,
        disallow: DISALLOW_PRIVATE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
