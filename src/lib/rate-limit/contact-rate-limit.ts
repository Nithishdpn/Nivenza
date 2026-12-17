import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import type { LeadRecord } from "@/lib/validation/contact";

export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
export const RATE_LIMIT_WINDOW_LABEL = "10 m" as const;
export const MAX_SUBMISSIONS_PER_FORM = 5;
export const MAX_ABUSE_REQUESTS_PER_IP = 50;
export const DEDUP_TTL_SECONDS = 60; // 60s duplicate-payload guard
export const IDEMPOTENCY_TTL_SECONDS = 10 * 60; // 10 min idempotency key TTL
const MAX_TRACKED_KEYS = 1000;
const REDIS_REQUEST_TIMEOUT_MS = 3000;

export class RateLimitBackendError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RateLimitBackendError";
  }
}

export interface RateCheckResult {
  limited: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
  resetUnixSeconds: number;
}

export interface LockHandle {
  acquired: boolean;
  keys: string[];
}

export function buildRateLimitHeaders(
  result: RateCheckResult
): Record<string, string> {
  return {
    "Retry-After": String(result.retryAfterSeconds),
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(result.resetUnixSeconds),
  };
}

function getSubmissionFingerprintHash(lead: LeadRecord): string {
  const canonical = [
    lead.inquiryType,
    lead.email.trim().toLowerCase(),
    lead.position.trim().toLowerCase(),
    lead.message.trim().slice(0, 200).toLowerCase(),
  ].join("|");
  return createHash("sha256").update(canonical).digest("hex");
}

function buildLockKeys(
  ip: string,
  idempotencyKey: string,
  lead: LeadRecord
): { idemKey: string | null; fingerprintKey: string } {
  const ipHash = createHash("sha256").update(ip).digest("hex").slice(0, 24);
  const idemKey = idempotencyKey
    ? `pjn:contact:idem:${lead.inquiryType}:${ipHash}:${createHash("sha256").update(idempotencyKey).digest("hex").slice(0, 32)}`
    : null;
  const fingerprintKey = `pjn:contact:dedup:${ipHash}:${getSubmissionFingerprintHash(lead)}`;
  return { idemKey, fingerprintKey };
}

// --- Upstash Redis Client & Limiters (cached per env config) ---

interface UpstashClients {
  configKey: string;
  redis: Redis;
  abuseLimiter: Ratelimit;
  submissionLimiter: Ratelimit;
}

let cachedClients: UpstashClients | null = null;
let warnedDevFallback = false;

function getRedisCredentials(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.KV_REST_API_URL?.trim() ||
    "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.KV_REST_API_TOKEN?.trim() ||
    "";

  if (!url || !token) return null;
  return { url, token };
}

function getUpstashClients(): UpstashClients | null {
  const creds = getRedisCredentials();
  if (!creds) {
    if (process.env.NODE_ENV === "production") {
      throw new RateLimitBackendError(
        "Distributed rate-limiter Redis credentials are not configured."
      );
    }
    if (!warnedDevFallback) {
      warnedDevFallback = true;
      console.warn(
        "[contact-rate-limit] UPSTASH_REDIS_REST_URL/TOKEN not set; using local in-memory fallback in non-production mode."
      );
    }
    return null;
  }

  const configKey = `${creds.url}:${creds.token.length}`;
  if (cachedClients && cachedClients.configKey === configKey) {
    return cachedClients;
  }

  const redis = new Redis({
    url: creds.url,
    token: creds.token,
    retry: {
      retries: 1,
      backoff: (retryCount) => Math.min(200, retryCount * 100),
    },
    signal: () => AbortSignal.timeout(REDIS_REQUEST_TIMEOUT_MS),
  });

  const abuseLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(
      MAX_ABUSE_REQUESTS_PER_IP,
      RATE_LIMIT_WINDOW_LABEL
    ),
    prefix: "pjn:contact:abuse",
    ephemeralCache: false,
    // Set timeout to 0 so network failures throw instead of silently allowing via timeout bypass
    timeout: 0,
  });

  const submissionLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(
      MAX_SUBMISSIONS_PER_FORM,
      RATE_LIMIT_WINDOW_LABEL
    ),
    prefix: "pjn:contact:submit",
    ephemeralCache: false,
    timeout: 0,
  });

  cachedClients = {
    configKey,
    redis,
    abuseLimiter,
    submissionLimiter,
  };
  return cachedClients;
}

function toRateCheckResult(res: {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
  reason?: string;
}): RateCheckResult {
  if (res.reason === "timeout") {
    throw new RateLimitBackendError("Redis rate-limit request timed out.");
  }
  const now = Date.now();
  const retryAfterSeconds = Math.max(1, Math.ceil((res.reset - now) / 1000));
  return {
    limited: !res.success,
    limit: res.limit,
    remaining: Math.max(0, res.remaining),
    retryAfterSeconds: res.success ? 0 : retryAfterSeconds,
    resetUnixSeconds: Math.ceil(res.reset / 1000),
  };
}

// --- Local Development In-Memory Fallback (never used in production or when Redis is configured) ---

const memAbuseLog = new Map<string, number[]>();
const memSubmissionLog = new Map<string, number[]>();
const memLocks = new Map<string, number>();

function pruneTimestampMap(
  map: Map<string, number[]>,
  windowMs: number,
  now: number
) {
  if (map.size <= 500) return;
  for (const [key, times] of map.entries()) {
    const fresh = times.filter((t) => now - t < windowMs);
    if (fresh.length === 0) map.delete(key);
    else map.set(key, fresh);
  }
  while (map.size > MAX_TRACKED_KEYS) {
    const oldestKey = map.keys().next().value;
    if (!oldestKey) break;
    map.delete(oldestKey);
  }
}

function pruneExpiryMap(map: Map<string, number>, now: number) {
  if (map.size <= 500) return;
  for (const [key, expiresAt] of map.entries()) {
    if (expiresAt <= now) map.delete(key);
  }
  while (map.size > MAX_TRACKED_KEYS) {
    const oldestKey = map.keys().next().value;
    if (!oldestKey) break;
    map.delete(oldestKey);
  }
}

function evalMemorySlidingWindow(
  map: Map<string, number[]>,
  key: string,
  maxRequests: number
): RateCheckResult {
  const now = Date.now();
  pruneTimestampMap(map, RATE_LIMIT_WINDOW_MS, now);

  const timestamps = (map.get(key) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= maxRequests) {
    map.set(key, timestamps);
    const oldest = timestamps[0] ?? now;
    const resetMs = oldest + RATE_LIMIT_WINDOW_MS;
    return {
      limited: true,
      limit: maxRequests,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((resetMs - now) / 1000)),
      resetUnixSeconds: Math.ceil(resetMs / 1000),
    };
  }

  timestamps.push(now);
  map.set(key, timestamps);
  const oldest = timestamps[0] ?? now;
  return {
    limited: false,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - timestamps.length),
    retryAfterSeconds: 0,
    resetUnixSeconds: Math.ceil((oldest + RATE_LIMIT_WINDOW_MS) / 1000),
  };
}

// --- Public Distributed Rate-Limiting & Lock API ---

export async function checkIpAbuseLimit(ip: string): Promise<RateCheckResult> {
  const clients = getUpstashClients();
  if (!clients) {
    return evalMemorySlidingWindow(
      memAbuseLog,
      ip,
      MAX_ABUSE_REQUESTS_PER_IP
    );
  }

  try {
    const res = await clients.abuseLimiter.limit(ip);
    return toRateCheckResult(res);
  } catch (err) {
    if (err instanceof RateLimitBackendError) throw err;
    throw new RateLimitBackendError(
      err instanceof Error ? `${err.name}: ${err.message}` : "Redis error"
    );
  }
}

export async function consumeFormSubmissionQuota(
  inquiryType: LeadRecord["inquiryType"],
  ip: string
): Promise<RateCheckResult> {
  const key = `${inquiryType}:${ip}`;
  const clients = getUpstashClients();
  if (!clients) {
    return evalMemorySlidingWindow(
      memSubmissionLog,
      key,
      MAX_SUBMISSIONS_PER_FORM
    );
  }

  try {
    const res = await clients.submissionLimiter.limit(key);
    return toRateCheckResult(res);
  } catch (err) {
    if (err instanceof RateLimitBackendError) throw err;
    throw new RateLimitBackendError(
      err instanceof Error ? `${err.name}: ${err.message}` : "Redis error"
    );
  }
}

export async function acquireSubmissionLocks(
  ip: string,
  idempotencyKey: string,
  lead: LeadRecord
): Promise<LockHandle> {
  const { idemKey, fingerprintKey } = buildLockKeys(ip, idempotencyKey, lead);
  const clients = getUpstashClients();

  if (!clients) {
    const now = Date.now();
    pruneExpiryMap(memLocks, now);
    if (idemKey) {
      const exp = memLocks.get(idemKey);
      if (exp && exp > now) return { acquired: false, keys: [] };
    }
    const fpExp = memLocks.get(fingerprintKey);
    if (fpExp && fpExp > now) return { acquired: false, keys: [] };

    const acquiredKeys: string[] = [];
    if (idemKey) {
      memLocks.set(idemKey, now + IDEMPOTENCY_TTL_SECONDS * 1000);
      acquiredKeys.push(idemKey);
    }
    memLocks.set(fingerprintKey, now + DEDUP_TTL_SECONDS * 1000);
    acquiredKeys.push(fingerprintKey);
    return { acquired: true, keys: acquiredKeys };
  }

  const acquiredKeys: string[] = [];
  try {
    if (idemKey) {
      const idemRes = await clients.redis.set(idemKey, "1", {
        nx: true,
        ex: IDEMPOTENCY_TTL_SECONDS,
      });
      if (idemRes !== "OK") {
        return { acquired: false, keys: [] };
      }
      acquiredKeys.push(idemKey);
    }

    const fpRes = await clients.redis.set(fingerprintKey, "1", {
      nx: true,
      ex: DEDUP_TTL_SECONDS,
    });
    if (fpRes !== "OK") {
      if (acquiredKeys.length > 0) {
        await clients.redis.del(...acquiredKeys);
      }
      return { acquired: false, keys: [] };
    }
    acquiredKeys.push(fingerprintKey);

    return { acquired: true, keys: acquiredKeys };
  } catch (err) {
    if (acquiredKeys.length > 0) {
      await clients.redis.del(...acquiredKeys).catch(() => {});
    }
    throw new RateLimitBackendError(
      err instanceof Error ? `${err.name}: ${err.message}` : "Redis lock error"
    );
  }
}

export async function releaseSubmissionLocks(handle: LockHandle): Promise<void> {
  if (!handle.acquired || handle.keys.length === 0) return;

  const clients = getUpstashClients();
  if (!clients) {
    for (const key of handle.keys) {
      memLocks.delete(key);
    }
    return;
  }

  try {
    await clients.redis.del(...handle.keys);
  } catch (err) {
    console.warn(
      "Failed to release Redis submission lock:",
      err instanceof Error ? err.name : "Unknown error"
    );
  }
}
