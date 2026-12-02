'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  Building2,
  Calendar,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Save,
  Sparkles,
  Loader2,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { BusinessProfileData } from '@/app/api/business-profile/route'

export function BusinessProfileForm() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState<BusinessProfileData>({
    business_name: '',
    tagline: '',
    category: '',
    description: '',
    website_url: '',
    support_email: '',
    support_phone: '',
    operating_hours: '',
    address: '',
    booking_url: '',
    sync_to_ai: true,
  })

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('/api/business-profile')
        const data = await res.json()
        if (!cancelled && data.profile) {
          setProfile((prev) => ({ ...prev, ...data.profile }))
        }
      } catch {
        toast.error('Failed to load business profile')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/business-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Failed to save business profile')
        return
      }
      toast.success('Business profile updated successfully!')
    } catch {
      toast.error('Failed to save business profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Card className="p-6 space-y-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-10 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-lg" />
        </Card>
        <Card className="p-6 space-y-4">
          <Skeleton className="h-5 w-40" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-3.5 sm:space-y-4">
      {/* 1. Identity & Overview */}
      <Card className="py-3 sm:py-4 gap-3">
        <CardHeader className="px-3.5 sm:px-5 pb-0">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            <CardTitle className="text-sm sm:text-base">Company Identity</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Basic details about your business used across WhatsApp messages, CRM, and AI replies.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-3.5 sm:px-5 space-y-3">
          <div className="grid gap-2.5 sm:gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="business_name" className="text-xs">Business Name</Label>
              <Input
                id="business_name"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="e.g. Yash Automations"
                value={profile.business_name}
                onChange={(e) =>
                  setProfile({ ...profile, business_name: e.target.value })
                }
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="category" className="text-xs">Category / Industry</Label>
              <Input
                id="category"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="e.g. Healthcare, Consulting, Salon, Real Estate"
                value={profile.category}
                onChange={(e) =>
                  setProfile({ ...profile, category: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid gap-2.5 sm:gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="tagline" className="text-xs">Short Tagline</Label>
              <Input
                id="tagline"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="e.g. Smart WhatsApp Automation & CRM Solutions"
                value={profile.tagline}
                onChange={(e) =>
                  setProfile({ ...profile, tagline: e.target.value })
                }
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="website_url" className="flex items-center gap-1.5 text-xs">
                <Globe className="h-3.5 w-3.5 text-muted-foreground" /> Website URL
              </Label>
              <Input
                id="website_url"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="https://yourbusiness.com"
                value={profile.website_url}
                onChange={(e) =>
                  setProfile({ ...profile, website_url: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="description" className="text-xs">About Your Business / Key Offerings</Label>
            <Textarea
              id="description"
              rows={2}
              className="min-h-[60px] text-xs sm:text-sm"
              placeholder="Describe what services or products your company provides, specialties, and guarantees..."
              value={profile.description}
              onChange={(e) =>
                setProfile({ ...profile, description: e.target.value })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* 2. Appointments & Booking */}
      <Card className="py-3 sm:py-4 gap-3">
        <CardHeader className="px-3.5 sm:px-5 pb-0">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <CardTitle className="text-sm sm:text-base">Appointments & Scheduling</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Connect your appointment booking link. When customers ask to book or schedule, your WhatsApp Flows and AI will share this link.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-3.5 sm:px-5 space-y-2">
          <div className="space-y-1">
            <Label htmlFor="booking_url" className="text-xs">Online Booking Link (Cal.com / Calendly / Custom URL)</Label>
            <Input
              id="booking_url"
              className="h-8 sm:h-9 text-xs sm:text-sm"
              placeholder="https://cal.com/your-business or https://calendly.com/your-business"
              value={profile.booking_url}
              onChange={(e) =>
                setProfile({ ...profile, booking_url: e.target.value })
              }
            />
            <p className="text-[11px] text-muted-foreground">
              Tip: In WhatsApp Flows, you can send this directly via buttons or message templates.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 3. Contact & Hours */}
      <Card className="py-3 sm:py-4 gap-3">
        <CardHeader className="px-3.5 sm:px-5 pb-0">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <CardTitle className="text-sm sm:text-base">Operating Hours & Support Contact</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Help your AI and team accurately answer customer inquiries regarding availability and office location.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-3.5 sm:px-5 space-y-2.5 sm:space-y-3">
          <div className="grid gap-2.5 sm:gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="operating_hours" className="flex items-center gap-1.5 text-xs">
                <Clock className="h-3.5 w-3.5 text-muted-foreground" /> Working / Operating Hours
              </Label>
              <Input
                id="operating_hours"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="e.g. Mon - Sat: 9:00 AM - 7:00 PM IST"
                value={profile.operating_hours}
                onChange={(e) =>
                  setProfile({ ...profile, operating_hours: e.target.value })
                }
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="support_phone" className="flex items-center gap-1.5 text-xs">
                <Phone className="h-3.5 w-3.5 text-muted-foreground" /> Support Phone / WhatsApp
              </Label>
              <Input
                id="support_phone"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="+91 98765 43210"
                value={profile.support_phone}
                onChange={(e) =>
                  setProfile({ ...profile, support_phone: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid gap-2.5 sm:gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="support_email" className="flex items-center gap-1.5 text-xs">
                <Mail className="h-3.5 w-3.5 text-muted-foreground" /> Support Email
              </Label>
              <Input
                id="support_email"
                type="email"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="support@yourbusiness.com"
                value={profile.support_email}
                onChange={(e) =>
                  setProfile({ ...profile, support_email: e.target.value })
                }
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="address" className="flex items-center gap-1.5 text-xs">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" /> Office / Store Address
              </Label>
              <Input
                id="address"
                className="h-8 sm:h-9 text-xs sm:text-sm"
                placeholder="e.g. 102 Business Tower, MG Road, Mumbai"
                value={profile.address}
                onChange={(e) =>
                  setProfile({ ...profile, address: e.target.value })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 4. AI Sync */}
      <Card className="border-primary/20 bg-primary/5 py-3 sm:py-4">
        <CardContent className="px-3.5 sm:px-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <Label htmlFor="sync_ai" className="text-xs sm:text-sm font-semibold cursor-pointer">
                  Auto-Sync with AI Assistant
                </Label>
              </div>
              <p className="text-[11px] sm:text-xs text-muted-foreground">
                When enabled, your business name, operating hours, about summary, and appointment link are automatically injected into the AI system prompt so the bot accurately answers questions on WhatsApp.
              </p>
            </div>
            <Switch
              id="sync_ai"
              checked={profile.sync_to_ai}
              onCheckedChange={(checked) =>
                setProfile({ ...profile, sync_to_ai: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" size="sm" disabled={saving} className="h-8 sm:h-9 w-full sm:w-auto min-w-28 text-xs sm:text-sm">
          {saving ? (
            <>
              <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> Saving...
            </>
          ) : (
            <>
              <Save className="mr-1.5 h-3.5 w-3.5" /> Save Profile
            </>
          )}
        </Button>
      </div>
    </form>
  )
}

