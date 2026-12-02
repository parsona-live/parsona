const META_CDN_HOSTS = ['cdninstagram.com', 'fbcdn.net'];

/**
 * Returns true if `url` points to a Meta/Instagram CDN host (`cdninstagram.com`
 * or `fbcdn.net`) whose signed `oe` hex expiration timestamp is already in the past.
 */
export function isMetaCdnUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return META_CDN_HOSTS.some(
      (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`),
    );
  } catch {
    return false;
  }
}

export function isExpiredMetaCdnUrl(url?: string | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    const isMeta = META_CDN_HOSTS.some(
      (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`),
    );
    if (!isMeta) return false;

    const oe = parsed.searchParams.get('oe');
    if (!oe) return false;

    const expiresAtSec = Number.parseInt(oe, 16);
    if (!Number.isFinite(expiresAtSec)) return false;

    return expiresAtSec * 1000 <= Date.now();
  } catch {
    return false;
  }
}

/**
 * Returns `undefined` when an avatar URL is missing or is an already-expired
 * Meta/Instagram CDN URL so UI components render their fallback immediately
 * instead of issuing a doomed 403 request.
 */
export function getSafeAvatarUrl(url?: string | null): string | undefined {
  if (!url || isExpiredMetaCdnUrl(url)) return undefined;
  return url;
}
