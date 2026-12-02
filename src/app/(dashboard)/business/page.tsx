'use client'

import { useEffect, useState } from 'react'
import {
  Building2,
  BookOpen,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BusinessProfileForm } from '@/components/business/business-profile-form'
import { AiKnowledgeCard } from '@/components/settings/ai-knowledge'
import { PageHeader } from '@/components/layout/page-header'
import { useAuth } from '@/hooks/use-auth'
import { canEditSettings } from '@/lib/auth/roles'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function BusinessProfilePage() {
  const { accountId, accountRole } = useAuth()
  const canEdit = accountRole ? canEditSettings(accountRole) : false
  const [hasEmbeddingsKey, setHasEmbeddingsKey] = useState(false)

  useEffect(() => {
    async function checkAi() {
      try {
        const res = await fetch('/api/ai/config')
        const data = await res.json()
        if (data?.has_embeddings_key) {
          setHasEmbeddingsKey(true)
        }
      } catch {
        // silent
      }
    }
    checkAi()
  }, [])

  return (
    <div className="space-y-3.5 sm:space-y-5">
      <PageHeader
        eyebrow="Workspace · Business"
        title="Business Profile & Knowledge"
        description="Manage your business identity, appointment booking links, working hours, and knowledge documentation for Flows and AI."
      />

      {/* Tabs */}
      <Tabs defaultValue="profile" className="space-y-3.5 sm:space-y-5">
        <TabsList className="h-auto flex-wrap sm:h-9 sm:flex-nowrap rounded-[6px] border border-border bg-card p-0.5 shadow-2xs">
          <TabsTrigger value="profile" className="flex items-center gap-1.5 rounded-[4px] px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-medium">
            <Building2 className="h-3.5 w-3.5" />
            Company Details
          </TabsTrigger>
          <TabsTrigger value="docs" className="flex items-center gap-1.5 rounded-[4px] px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-medium">
            <BookOpen className="h-3.5 w-3.5" />
            Knowledge Docs & FAQs
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Profile Form */}
        <TabsContent value="profile" className="space-y-4">
          <BusinessProfileForm />
        </TabsContent>

        {/* Tab 2: Knowledge Docs (RAG) */}
        <TabsContent value="docs" className="space-y-4">
         
              <AiKnowledgeCard
                accountId={accountId}
                canEdit={canEdit}
                hasEmbeddingsKey={hasEmbeddingsKey}
              />
           
        </TabsContent>
      </Tabs>
    </div>
  )
}

