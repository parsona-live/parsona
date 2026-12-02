'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Link2, Loader2, Search, Check, X, Users } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { createClient } from '@/lib/supabase/client';
import { ChannelIcon } from '@/components/channels/channel-badge';
import { getSafeAvatarUrl } from '@/lib/meta/avatar-url';
import type { ChannelType, Contact } from '@/types';

interface MergedCandidate {
  id: string;
  name: string;
  avatar_url?: string;
  channels: ChannelType[];
  subtitle: string;
}

const isGenericName = (name?: string | null) =>
  !name || name === 'Instagram User' || name === 'Facebook User';

const detectChannels = (c: Partial<Contact>): ChannelType[] => {
  const chs: ChannelType[] = [];
  if (c.phone && c.phone.trim() !== '') chs.push('whatsapp');
  if (c.ig_user_id || c.ig_username) chs.push('instagram');
  if (c.fb_page_scoped_id || c.fb_name) chs.push('facebook');
  return chs.length > 0 ? chs : ['whatsapp'];
};

interface LinkContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  primaryContact: Contact;
  onLinked?: () => void;
}

export function LinkContactDialog({
  open,
  onOpenChange,
  primaryContact,
  onLinked,
}: LinkContactDialogProps) {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [linking, setLinking] = useState(false);
  const [contacts, setContacts] = useState<MergedCandidate[]>([]);
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setSearch('');
      setContacts([]);
      setSelectedContactId(null);
      return;
    }

    const fetchCandidates = async () => {
      setLoading(true);
      try {
        const supabase = createClient();
        const primaryRootId = primaryContact.linked_contact_id || primaryContact.id;
        let query = supabase
          .from('contacts')
          .select('id, linked_contact_id, name, phone, email, ig_username, ig_user_id, fb_name, fb_page_scoped_id, avatar_url')
          .neq('id', primaryContact.id)
          .neq('id', primaryRootId)
          .limit(30);

        if (search.trim()) {
          const q = search.trim();
          query = query.or(`name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,ig_username.ilike.%${q}%,fb_name.ilike.%${q}%`);
        }

        const { data } = await query;
        const rows = (data || []) as Contact[];

        const candidateRootIds = Array.from(
          new Set(
            rows
              .map((r) => r.linked_contact_id || r.id)
              .filter((id) => id !== primaryRootId),
          ),
        ).slice(0, 20);

        if (candidateRootIds.length === 0) {
          setContacts([]);
          return;
        }

        const { data: clusterData } = await supabase
          .from('contacts')
          .select('id, linked_contact_id, name, phone, email, ig_username, ig_user_id, fb_name, fb_page_scoped_id, avatar_url')
          .or(`id.in.(${candidateRootIds.join(',')}),linked_contact_id.in.(${candidateRootIds.join(',')})`);

        const clusterRows = (clusterData || rows) as Contact[];
        const byRoot = new Map<string, Contact[]>();
        for (const row of clusterRows) {
          const rootId = row.linked_contact_id || row.id;
          if (rootId === primaryRootId) continue;
          const list = byRoot.get(rootId) || [];
          list.push(row);
          byRoot.set(rootId, list);
        }

        const merged: MergedCandidate[] = candidateRootIds
          .map((rootId): MergedCandidate | null => {
            const group = byRoot.get(rootId);
            if (!group || group.length === 0) return null;

            const root = group.find((g) => g.id === rootId) || group[0];
            const bestName =
              group.find((g) => !isGenericName(g.name))?.name ||
              root.name ||
              group.find((g) => g.ig_username)?.ig_username ||
              group.find((g) => g.fb_name)?.fb_name ||
              group.find((g) => g.phone)?.phone ||
              'Unknown';

            const avatar = group
              .map((g) => getSafeAvatarUrl(g.avatar_url))
              .find((u): u is string => Boolean(u));

            const channelSet = new Set<ChannelType>();
            for (const g of group) {
              for (const ch of detectChannels(g)) channelSet.add(ch);
            }

            const details = Array.from(
              new Set(
                group
                  .flatMap((g) => [
                    g.phone?.trim() || null,
                    g.ig_username ? `@${g.ig_username.replace(/^@/, '')}` : null,
                    g.fb_name || null,
                    g.email || null,
                  ])
                  .filter((v): v is string => Boolean(v)),
              ),
            );

            return {
              id: rootId,
              name: bestName,
              avatar_url: avatar,
              channels: Array.from(channelSet),
              subtitle: details.join(' · '),
            };
          })
          .filter((item): item is MergedCandidate => item !== null);

        setContacts(merged);
      } catch {
        toast.error('Failed to search candidate contacts');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchCandidates, 200);
    return () => clearTimeout(timer);
  }, [open, search, primaryContact.id, primaryContact.linked_contact_id]);

  const handleLink = async () => {
    if (!selectedContactId) return;

    setLinking(true);
    try {
      const res = await fetch(`/api/contacts/${primaryContact.id}/link`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetContactId: selectedContactId }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to link contacts');
      }

      toast.success('Contacts linked! Both profiles and chats are preserved with shared AI context.');
      onOpenChange(false);
      onLinked?.();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      toast.error(msg);
    } finally {
      setLinking(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full sm:max-w-[460px] gap-4 overflow-hidden">
        <DialogHeader className="min-w-0 space-y-2">
          <DialogTitle className="flex items-center gap-2.5 text-base">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Link2 className="h-4 w-4" />
            </span>
            <span className="truncate">Connect Channels & Link Contact</span>
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed break-words">
            Link another channel or profile to{' '}
            <strong className="font-semibold text-foreground">
              {primaryContact.name || primaryContact.phone || 'this contact'}
            </strong>
            . Both conversations stay active in your inbox with shared AI and agent context.
          </DialogDescription>
        </DialogHeader>

        <div className="min-w-0 space-y-3">
          <div className="relative min-w-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, phone, email, or handle..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full pl-9 pr-8 text-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="min-w-0 max-h-72 overflow-y-auto overflow-x-hidden space-y-1.5 rounded-xl border border-border bg-muted/20 p-2">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-8 text-xs text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Searching contacts...
              </div>
            ) : contacts.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-1.5 py-8 text-center">
                <Users className="h-5 w-5 text-muted-foreground/60" />
                <p className="text-xs font-medium text-muted-foreground">
                  No matching contacts found.
                </p>
              </div>
            ) : (
              contacts.map((c) => {
                const isSelected = selectedContactId === c.id;
                const initials = c.name?.replace(/^@/, '').charAt(0).toUpperCase() || '?';

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedContactId(c.id)}
                    className={`flex w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                        : 'border-border/60 bg-background hover:border-border hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex flex-1 items-center gap-3 min-w-0">
                      <Avatar className="h-9 w-9 shrink-0 ring-1 ring-border">
                        {c.avatar_url && <AvatarImage src={c.avatar_url} alt={c.name} />}
                        <AvatarFallback className="bg-muted text-xs font-semibold text-muted-foreground">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0 space-y-0.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {c.name || 'Unknown'}
                          </p>
                          <div className="flex items-center gap-1 shrink-0 rounded-full bg-muted/70 px-1.5 py-0.5">
                            {c.channels.map((ch) => (
                              <ChannelIcon key={ch} channel={ch} size="xs" />
                            ))}
                          </div>
                        </div>
                        {c.subtitle && (
                          <p className="truncate text-xs text-muted-foreground">
                            {c.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <DialogFooter className="gap-2 pt-1">
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)} disabled={linking}>
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleLink}
            disabled={!selectedContactId || linking}
            className="gap-2"
          >
            {linking && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Link Channels
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

