import type { Metadata } from 'next'

export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://www.parsona.live'
export const DEFAULT_OG_IMAGE = '/images/landing/corosol/corosol1.png'

const IS_PRODUCTION_SITE =
  SITE_URL === 'https://www.parsona.live' || SITE_URL === 'https://parsona.live'

interface PublicMetadataInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  useAbsoluteTitle?: boolean
}

/**
 * Builds consistent SEO/OG/Twitter/robots metadata for public marketing
 * and documentation pages so Google Search can index them and surface sitelinks.
 */
export function buildPublicMetadata({
  title,
  description,
  path,
  keywords,
  useAbsoluteTitle = false,
}: PublicMetadataInput): Metadata {
  const fullUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    robots: IS_PRODUCTION_SITE
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        }
      : {
          index: false,
          follow: false,
        },
    openGraph: {
      type: 'website',
      url: fullUrl,
      siteName: 'Parsona',
      title,
      description,
      locale: 'en_IN',
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: 'Parsona omnichannel inbox, CRM, and automation platform',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  }
}
