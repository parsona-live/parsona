import type { SupabaseClient } from "@supabase/supabase-js";
import type { Conversation, Contact, Tag } from "@/types";
import { getSafeAvatarUrl } from "@/lib/meta/avatar-url";

/**
 * Conversation select that embeds the contact plus its tags, so the Inbox
 * can filter conversations by contact tag without a second round-trip.
 * `contact_tags(tags(*))` returns the join rows; {@link normalizeConversation}
 * flattens them onto `contact.tags`.
 */
export const CONVERSATION_SELECT =
  "*, contact:contacts(*, contact_tags(tags(*)))";

/** Raw shape returned by {@link CONVERSATION_SELECT} before flattening. */
type RawContact = Contact & { contact_tags?: { tags: Tag | null }[] };
type RawConversation = Omit<Conversation, "contact"> & {
  contact?: RawContact | null;
};

/**
 * Flatten the embedded `contact_tags(tags(*))` join into `contact.tags`.
 * Safe to call on rows fetched with {@link CONVERSATION_SELECT}; a row with
 * no contact (e.g. a freshly-inserted conversation) passes through untouched.
 */
export function normalizeConversation(raw: RawConversation): Conversation {
  const rawContact = raw.contact;
  if (!rawContact) return raw as Conversation;

  const { contact_tags, ...contact } = rawContact;
  return {
    ...raw,
    contact: {
      ...contact,
      tags: (contact_tags ?? [])
        .map((ct) => ct.tags)
        .filter((t): t is Tag => t != null),
    },
  };
}

export function normalizeConversations(
  rows: RawConversation[],
): Conversation[] {
  return rows.map(normalizeConversation);
}

export interface ContactFilters {
  /** Tag ids; a conversation matches if its contact has ANY of them (OR). */
  tagIds: string[];
  /** Exact company match, or null for no company filter. */
  company: string | null;
}

/**
 * Whether a conversation passes the contact-based Inbox filters (issue #272).
 * Empty `tagIds` and null `company` are no-ops, so the default (no filters)
 * always matches. Tags use OR logic, consistent with Broadcast audiences.
 */
export function matchesContactFilters(
  conversation: Conversation,
  { tagIds, company }: ContactFilters,
): boolean {
  if (tagIds.length > 0) {
    const contactTagIds = conversation.contact?.tags ?? [];
    if (!contactTagIds.some((t) => tagIds.includes(t.id))) return false;
  }

  if (company !== null && conversation.contact?.company?.trim() !== company) {
    return false;
  }

  return true;
}

/**
 * For conversations whose contact has no valid avatar (missing or expired Meta
 * CDN URL), resolves a valid `avatar_url` from any linked/merged contact in the
 * same cluster (`linked_contact_id` or root contact) so the conversation list
 * and message thread header share the merged contact's image.
 */
export async function enrichMergedContactAvatars(
  supabase: SupabaseClient,
  conversations: Conversation[],
): Promise<Conversation[]> {
  const needsAvatar = conversations.some(
    (c) => c.contact && !getSafeAvatarUrl(c.contact.avatar_url),
  );
  if (!needsAvatar) return conversations;

  const rootIds = Array.from(
    new Set(
      conversations
        .map((c) => c.contact?.linked_contact_id || c.contact?.id)
        .filter((id): id is string => Boolean(id)),
    ),
  );
  if (rootIds.length === 0) return conversations;

  const { data: clusterRows, error } = await supabase
    .from("contacts")
    .select("id, linked_contact_id, avatar_url")
    .or(
      `id.in.(${rootIds.join(",")}),linked_contact_id.in.(${rootIds.join(",")})`,
    );

  if (error || !clusterRows?.length) return conversations;

  const avatarByRootId = new Map<string, string>();
  for (const row of clusterRows as Array<{
    id: string;
    linked_contact_id: string | null;
    avatar_url: string | null;
  }>) {
    const safe = getSafeAvatarUrl(row.avatar_url);
    if (!safe) continue;
    const rootId = row.linked_contact_id || row.id;
    // Prefer the root contact's own avatar if present; otherwise take the first valid child avatar.
    if (!row.linked_contact_id || !avatarByRootId.has(rootId)) {
      avatarByRootId.set(rootId, safe);
    }
  }

  if (avatarByRootId.size === 0) return conversations;

  return conversations.map((conv) => {
    if (!conv.contact) return conv;
    if (getSafeAvatarUrl(conv.contact.avatar_url)) return conv;
    const rootId = conv.contact.linked_contact_id || conv.contact.id;
    const sharedAvatar = avatarByRootId.get(rootId);
    if (!sharedAvatar) return conv;
    return {
      ...conv,
      contact: {
        ...conv.contact,
        avatar_url: sharedAvatar,
      },
    };
  });
}
