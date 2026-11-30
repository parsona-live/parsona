'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Blocks,
  Bot,
  Building2,
  Contact,
  Database,
  GitBranch,
  Layers,
  LayoutDashboard,
  Megaphone,
  MessagesCircle,
  Moon,
  Search,
  Settings,
  Sun,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { SECTION_META, SETTINGS_SECTIONS } from '@/components/settings/settings-sections';
import { useTheme } from '@/hooks/use-theme';
import { cn } from '@/lib/utils';

interface SearchEntry {
  id: string;
  label: string;
  description: string;
  group: 'Pages' | 'Settings' | 'Actions';
  href?: string;
  action?: () => void;
  icon: LucideIcon;
  keywords?: string;
}

const PAGE_ENTRIES: SearchEntry[] = [
  { id: 'page-dashboard', label: 'Dashboard', description: 'Workspace overview, KPIs, and live reply queue', group: 'Pages', href: '/dashboard', icon: LayoutDashboard, keywords: 'overview home stats' },
  { id: 'page-inbox', label: 'Inbox', description: 'WhatsApp, Instagram, and Messenger conversations', group: 'Pages', href: '/inbox', icon: MessagesCircle, keywords: 'chat messages replies' },
  { id: 'page-contacts', label: 'Contacts', description: 'Manage contacts, segments, and imports', group: 'Pages', href: '/contacts', icon: Contact, keywords: 'customers leads audience' },
  { id: 'page-crm', label: 'CRM Collections', description: 'Custom databases, records, and tables', group: 'Pages', href: '/crm', icon: Database, keywords: 'tables records collections' },
  { id: 'page-integrations', label: 'Integrations', description: 'Connect external APIs, webhooks, and MCP tools', group: 'Pages', href: '/integrations', icon: Blocks, keywords: 'api webhooks apps' },
  { id: 'page-context', label: 'Context Hub', description: 'Customer memories, timelines, and linked identities', group: 'Pages', href: '/context', icon: Layers, keywords: 'memory timeline identity' },
  { id: 'page-pipelines', label: 'Pipelines', description: 'Track deals and sales stages', group: 'Pages', href: '/pipelines', icon: GitBranch, keywords: 'deals sales kanban' },
  { id: 'page-broadcasts', label: 'Broadcasts', description: 'Send and monitor template campaigns', group: 'Pages', href: '/broadcasts', icon: Megaphone, keywords: 'campaigns bulk templates' },
  { id: 'page-quick-replies', label: 'Quick Replies', description: 'Reusable text and interactive message snippets', group: 'Pages', href: '/quick-replies', icon: Zap, keywords: 'quick replies snippets shortcuts' },
  { id: 'page-flows', label: 'Flows', description: 'Visual multi-step workflow builder', group: 'Pages', href: '/flows', icon: Workflow, keywords: 'builder bot workflows' },
  { id: 'page-business', label: 'Business Profile', description: 'Business identity, booking links, and knowledge docs', group: 'Pages', href: '/business', icon: Building2, keywords: 'knowledge rag hours' },
  { id: 'page-agents', label: 'AI Agents', description: 'Configure AI replies, models, and playground', group: 'Pages', href: '/agents', icon: Bot, keywords: 'llm model prompt' },
];

export function CommandSearch({ className }: { className?: string }) {
  const router = useRouter();
  const { mode, toggleMode } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const settingsEntries: SearchEntry[] = SETTINGS_SECTIONS.map((id) => {
      const meta = SECTION_META[id];
      return {
        id: `setting-${id}`,
        label: `Settings · ${meta.label}`,
        description: `Open ${meta.label.toLowerCase()} settings`,
        group: 'Settings',
        href: id === 'overview' ? '/settings' : `/settings?tab=${id}`,
        icon: meta.icon ?? Settings,
        keywords: `${id} ${meta.label} settings preferences`,
      };
    });

    const actionEntries: SearchEntry[] = [
      {
        id: 'action-theme',
        label: mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        description: 'Toggle workspace light/dark appearance',
        group: 'Actions',
        action: toggleMode,
        icon: mode === 'dark' ? Sun : Moon,
        keywords: 'theme dark light mode appearance',
      },
    ];

    return [...PAGE_ENTRIES, ...settingsEntries, ...actionEntries];
  }, [mode, toggleMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 10);
    return allEntries.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.keywords?.toLowerCase().includes(q) ?? false),
    );
  }, [allEntries, query]);

  const clampedIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const handleSelect = (entry: SearchEntry) => {
    setOpen(false);
    setQuery('');
    inputRef.current?.blur();
    if (entry.action) {
      entry.action();
    } else if (entry.href) {
      router.push(entry.href);
    }
  };

  return (
    <div ref={containerRef} className={cn('relative w-full max-w-[380px]', className)}>
      <div className="flex h-8 w-full items-center gap-2 rounded-full border border-border bg-muted/40 px-3 text-xs transition-colors focus-within:border-foreground/40 focus-within:bg-background">
        <Search className="size-3.5 shrink-0 text-muted-foreground" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setOpen(true);
              setActiveIndex((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActiveIndex((i) => Math.max(i - 1, 0));
            } else if (e.key === 'Enter' && open && filtered[clampedIndex]) {
              e.preventDefault();
              handleSelect(filtered[clampedIndex]);
            }
          }}
          placeholder="Search pages, settings, or anything..."
          aria-label="Search workspace"
          className="w-full min-w-0 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <kbd className="hidden shrink-0 items-center rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
          Ctrl K
        </kbd>
      </div>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 w-full min-w-[300px] overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-lg">
          <div className="max-h-72 overflow-y-auto">
            {filtered.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                No matching pages or settings found.
              </p>
            ) : (
              <ul className="space-y-0.5">
                {filtered.map((item, index) => {
                  const Icon = item.icon;
                  const active = index === clampedIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          handleSelect(item);
                        }}
                        className={cn(
                          'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors',
                          active ? 'bg-muted text-foreground' : 'text-foreground/85 hover:bg-muted/60',
                        )}
                      >
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
                          <Icon className="size-3.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-medium text-foreground">
                            {item.label}
                          </span>
                          <span className="block truncate text-[11px] text-muted-foreground">
                            {item.description}
                          </span>
                        </span>
                        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {item.group}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
