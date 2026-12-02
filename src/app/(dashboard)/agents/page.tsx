'use client';

import { useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { Settings2, BarChart3 } from 'lucide-react';
import { PageHeader } from '@/components/layout/page-header';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { AiPlayground } from '@/components/agents/ai-playground';
import { AiUsageCard } from '@/components/agents/ai-usage';
import { AiConfig } from '@/components/settings/ai-config';
import { BotCrewBanner } from '@/components/inbox/ai-typing-indicator';
import { useAuth } from '@/hooks/use-auth';
import { canEditSettings } from '@/lib/auth/roles';
import { AgentsPageSkeleton } from '@/components/skeletons/page-skeletons';

type Tab = 'setup' | 'usage';

export default function AgentsPage() {
  const t = useTranslations('Agents');
  const { accountRole } = useAuth();
  const canViewUsage = accountRole ? canEditSettings(accountRole) : false;
  const [tab, setTab] = useState<Tab>('setup');
  const decided = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!decided) {
    return <AgentsPageSkeleton />;
  }

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Workspace · AI Agents"
        title={t('title')}
        description={t('description')}
      />

      <BotCrewBanner />

      <Tabs
        value={tab}
        onValueChange={(v) => setTab(v as Tab)}
        className="space-y-5"
      >
        <TabsList className="h-9 rounded-[6px] border border-border bg-card p-0.5 shadow-2xs">
          <TabsTrigger value="setup" className="rounded-[4px] px-3 text-xs font-medium">
            <Settings2 className="mr-1.5 h-3.5 w-3.5" /> {t('tabSetup')}
          </TabsTrigger>
          {canViewUsage && (
            <TabsTrigger value="usage" className="rounded-[4px] px-3 text-xs font-medium">
              <BarChart3 className="mr-1.5 h-3.5 w-3.5" /> {t('tabUsage')}
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="setup">
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
            <div className="min-w-0">
              <AiConfig />
            </div>
            <div className="min-w-0 xl:sticky xl:top-4">
              <AiPlayground />
            </div>
          </div>
        </TabsContent>

        {canViewUsage && (
          <TabsContent value="usage">
            <AiUsageCard />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
