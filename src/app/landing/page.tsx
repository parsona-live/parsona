import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { LandingPageView } from '@/components/landing/landing-page'

export const metadata: Metadata = {
  title: 'Parsona | WhatsApp, Instagram and Facebook conversations, automated',
  description: 'Parsona brings WhatsApp, Instagram and Facebook into one team inbox with broadcasts, a built-in CRM, a flow builder and AI agents.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default async function LandingRoute() {
  let user = null
  try {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    user = data?.user ?? null
  } catch {
    user = null
  }

  return <LandingPageView user={user} />
}
