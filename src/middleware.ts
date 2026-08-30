import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Rate Limiting + Origin/CSRF Protection Middleware
 *
 * - In-memory sliding window rate limiter (per IP)
 * - Origin verification for API routes (CSRF protection)
 * - Request size awareness
 */

// ─── Rate Limiter (In-Memory) ────────────────────────────────────────

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

// Cleanup stale entries every 5 minutes to prevent memory leaks
const CLEANUP_INTERVAL = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanupStaleEntries() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;
  lastCleanup = now;

  for (const [key, entry] of rateLimitStore) {
    if (now > entry.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}

function isRateLimited(
  key: string,
  maxRequests: number,
  windowMs: number
): { limited: boolean; remaining: number; resetIn: number } {
  cleanupStaleEntries();

  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetTime) {
    // New window
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return { limited: false, remaining: maxRequests - 1, resetIn: windowMs };
  }

  entry.count += 1;

  if (entry.count > maxRequests) {
    return { limited: true, remaining: 0, resetIn: entry.resetTime - now };
  }

  return { limited: false, remaining: maxRequests - entry.count, resetIn: entry.resetTime - now };
}

// ─── Configuration ───────────────────────────────────────────────────

const RATE_LIMITS = {
  api: { maxRequests: 30, windowMs: 60 * 1000 },       // 30 req/min for API
  page: { maxRequests: 300, windowMs: 60 * 1000 },     // 300 req/min for pages (dev needs many requests)
} as const;

// Allowed origins for API requests
const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:3001',
  'https://theredassociates.com',
  'https://www.theredassociates.com',
];

// Check if origin is from local network (192.168.x.x, 10.x.x.x, 172.16-31.x.x)
function isLocalNetworkOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    const host = url.hostname;
    return (
      host.startsWith('192.168.') ||
      host.startsWith('10.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    );
  } catch {
    return false;
  }
}

// ─── Middleware ──────────────────────────────────────────────────────

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request.headers.get('x-real-ip')
    || 'unknown';

  // ── Rate Limiting ──────────────────────────────────────────────────
  const isApiRoute = pathname.startsWith('/api/');
  const config = isApiRoute ? RATE_LIMITS.api : RATE_LIMITS.page;
  const rateLimitKey = `${ip}:${isApiRoute ? 'api' : 'page'}`;

  const { limited, remaining, resetIn } = isRateLimited(
    rateLimitKey,
    config.maxRequests,
    config.windowMs
  );

  if (limited) {
    return new NextResponse(
      JSON.stringify({
        error: 'Too many requests. Please try again later.',
        retryAfter: Math.ceil(resetIn / 1000),
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(Math.ceil(resetIn / 1000)),
          'X-RateLimit-Limit': String(config.maxRequests),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(Math.ceil(resetIn / 1000)),
        },
      }
    );
  }

  // ── Origin / CSRF Check for API POST/PUT/DELETE ────────────────────
  if (isApiRoute && ['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method)) {
    const origin = request.headers.get('origin');
    const referer = request.headers.get('referer');

    // Allow requests with no origin (server-to-server, curl for dev)
    // But block requests from unauthorized origins
    if (origin) {
      const isAllowed = ALLOWED_ORIGINS.some(allowed => origin.startsWith(allowed)) || isLocalNetworkOrigin(origin);
      if (!isAllowed) {
        return new NextResponse(
          JSON.stringify({ error: 'Forbidden: unauthorized origin.' }),
          {
            status: 403,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      }
    } else if (referer) {
      // Fallback: check referer if no origin header
      const isAllowed = ALLOWED_ORIGINS.some(allowed => referer.startsWith(allowed)) || isLocalNetworkOrigin(referer);
      if (!isAllowed) {
        return new NextResponse(
          JSON.stringify({ error: 'Forbidden: unauthorized referer.' }),
          {
            status: 403,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      }
    }
  }

  // ── Continue with rate limit headers ───────────────────────────────
  const response = NextResponse.next();
  response.headers.set('X-RateLimit-Limit', String(config.maxRequests));
  response.headers.set('X-RateLimit-Remaining', String(remaining));
  response.headers.set('X-RateLimit-Reset', String(Math.ceil(resetIn / 1000)));

  return response;
}

// ─── Matcher: Apply to API routes and pages (skip static assets) ─────
export const config = {
  matcher: [
    '/api/:path*',
    '/((?!_next|favicon.ico|images|logo|.*\\.png$|.*\\.jpg$|.*\\.svg$|.*\\.ico$|.*\\.js$|.*\\.css$|.*\\.woff2?$).*)',
  ],
};
