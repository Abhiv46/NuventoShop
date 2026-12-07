/**
 * Wishlist + recently viewed — localStorage only, no login, no server.
 * Nothing here is a claim: counts come from the visitor's own device,
 * and price-drop alerts (future) will only ever fire on a real re-check.
 */
const WISHLIST_KEY = 'nuvento-wishlist';
const RECENT_KEY = 'nuvento-recently-viewed';
const MAX_RECENT = 10;

function readIds(key: string): string[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeIds(key: string, ids: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* storage full or unavailable — wishlist simply doesn't persist */
  }
}

export function getWishlist(): string[] {
  return readIds(WISHLIST_KEY);
}

export function isWishlisted(id: string): boolean {
  return getWishlist().includes(id);
}

/** Toggle one product. Returns true if it is now saved. */
export function toggleWishlist(id: string): boolean {
  const ids = getWishlist();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  writeIds(WISHLIST_KEY, next);
  window.dispatchEvent(new Event('nuvento-wishlist'));
  return next.includes(id);
}

export function clearWishlist() {
  writeIds(WISHLIST_KEY, []);
  window.dispatchEvent(new Event('nuvento-wishlist'));
}

export function getRecentlyViewed(): string[] {
  return readIds(RECENT_KEY);
}

export function addRecentlyViewed(id: string) {
  const ids = [id, ...readIds(RECENT_KEY).filter((x) => x !== id)].slice(0, MAX_RECENT);
  writeIds(RECENT_KEY, ids);
  window.dispatchEvent(new Event('nuvento-recent'));
}

export function clearRecentlyViewed() {
  writeIds(RECENT_KEY, []);
  window.dispatchEvent(new Event('nuvento-recent'));
}
