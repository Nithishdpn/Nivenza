import type { LeadRecord } from "@/lib/validation/contact";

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

export async function checkIpAbuseLimit(
  _ip: string
): Promise<RateCheckResult> {
  return {
    limited: false,
    limit: 0,
    remaining: 0,
    retryAfterSeconds: 0,
    resetUnixSeconds: 0,
  };
}

export async function consumeFormSubmissionQuota(
  _inquiryType: LeadRecord["inquiryType"],
  _ip: string
): Promise<RateCheckResult> {
  return {
    limited: false,
    limit: 0,
    remaining: 0,
    retryAfterSeconds: 0,
    resetUnixSeconds: 0,
  };
}

export async function acquireSubmissionLocks(
  _ip: string,
  _idempotencyKey: string,
  _lead: LeadRecord
): Promise<LockHandle> {
  return { acquired: true, keys: [] };
}

export async function releaseSubmissionLocks(
  _handle: LockHandle
): Promise<void> {
  // No-op: rate limiting and duplicate locks disabled
}
