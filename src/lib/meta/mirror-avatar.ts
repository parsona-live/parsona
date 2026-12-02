import type { SupabaseClient } from '@supabase/supabase-js';
import { extensionForMime } from '@/lib/media/filename';
import { buildMediaPath } from '@/lib/storage/upload-media';
import { MIRROR_BUCKET, normalizeMimeType } from '@/lib/whatsapp/mirror-inbound-media';

const MAX_AVATAR_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Best-effort downloads a Meta/Instagram profile picture URL and stores it in
 * Supabase Storage (`chat-media/account-<id>/avatars/...`) so the contact's
 * `avatar_url` does not break when Meta's signed CDN URL expires.
 *
 * Returns the durable public URL, or `null` if download/upload fails.
 */
export async function mirrorMetaAvatar(
  db: SupabaseClient,
  accountId: string,
  channel: string,
  senderId: string,
  profilePicUrl: string,
): Promise<string | null> {
  if (!profilePicUrl) return null;

  try {
    const res = await fetch(profilePicUrl, {
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return null;
    }

    const contentType = normalizeMimeType(res.headers.get('content-type')) ?? 'image/jpeg';
    if (!contentType.startsWith('image/')) {
      return null;
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.byteLength === 0 || buffer.byteLength > MAX_AVATAR_BYTES) {
      return null;
    }

    const ext = extensionForMime(contentType) || 'jpg';
    const safeSenderId = senderId.replace(/[^a-zA-Z0-9_-]/g, '_');
    const path = buildMediaPath(accountId, `${channel}-${safeSenderId}.${ext}`, null, 'avatars');

    const { error } = await db.storage.from(MIRROR_BUCKET).upload(path, buffer, {
      contentType,
      cacheControl: '86400',
      upsert: true,
    });
    if (error) {
      return null;
    }

    const {
      data: { publicUrl },
    } = db.storage.from(MIRROR_BUCKET).getPublicUrl(path);
    return publicUrl || null;
  } catch {
    return null;
  }
}
