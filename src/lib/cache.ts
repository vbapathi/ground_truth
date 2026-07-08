import type { CacheEntry, CachedAgentResponse } from "@/lib/types";

const DEFAULT_TTL_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ENTRIES = 50;

/**
 * Simple LRU cache with per-entry TTL.
 * Max 50 entries. Evicts oldest entry when full.
 */
export class ResponseCache<T> {
  private store = new Map<string, CacheEntry<T>>();

  /**
   * Retrieve a cached value. Returns undefined if the key is missing or expired.
   */
  get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) {
      return undefined;
    }

    if (Date.now() > entry.expires_at) {
      this.store.delete(key);
      return undefined;
    }

    // Move to end of Map iteration order (most recently accessed)
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value;
  }

  /**
   * Store a value with an optional TTL (defaults to 15 minutes).
   * Evicts the oldest entry when the cache exceeds MAX_ENTRIES.
   */
  set(key: string, value: T, ttlMs: number = DEFAULT_TTL_MS): void {
    // If key already exists, delete it first so insertion goes to end
    if (this.store.has(key)) {
      this.store.delete(key);
    }

    // Evict oldest entry if at capacity
    if (this.store.size >= MAX_ENTRIES) {
      const oldestKey = this.store.keys().next().value as string;
      this.store.delete(oldestKey);
    }

    this.store.set(key, {
      value,
      expires_at: Date.now() + ttlMs,
    });
  }

  /**
   * Check whether a non-expired entry exists for the key.
   */
  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  /**
   * Return all keys that have not expired.
   */
  keys(): string[] {
    const result: string[] = [];
    const now = Date.now();
    const expired: string[] = [];

    this.store.forEach((entry, key) => {
      if (now <= entry.expires_at) {
        result.push(key);
      } else {
        expired.push(key);
      }
    });

    for (const key of expired) {
      this.store.delete(key);
    }

    return result;
  }
}

/** Singleton cache instance for preset responses. */
export const presetCache = new ResponseCache<CachedAgentResponse>();
