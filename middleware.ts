import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // Security headers
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set('X-XSS-Protection', '1; mode=block');

  // Content Security Policy - allow eval/blob in development for React dev tools
  const isDev = process.env.NODE_ENV !== 'production';

  const defaultSrc = "default-src 'self'";
  const imgSrc = "img-src 'self' data: https:";
  const scriptSrc = isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net"
    : "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net";
  const styleSrc = "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com";
  const fontSrc = "font-src 'self' https://fonts.gstatic.com";

  // In development, avoid sending a CSP header so React/Turbopack can use eval().
 const connectSrc =
  "connect-src 'self' https://*.supabase.co https://*.supabase.in https://generativelanguage.googleapis.com https://api.stripe.com";

if (!isDev) {
  const csp = [
    defaultSrc,
    imgSrc,
    scriptSrc,
    styleSrc,
    fontSrc,
    connectSrc,
  ].join("; ");

  res.headers.set("Content-Security-Policy", csp);
}

  return res;
}

export const config = {
  matcher: '/:path*',
};
