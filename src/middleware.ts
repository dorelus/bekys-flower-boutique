import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/navigation';

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for
  // - API routes (/api/...)
  // - Next.js internals (_next, static files, etc.)
  // - favicon and other static files
  matcher: [
    // Enable a redirect to a matching locale at the root
    '/',
    // Set a cookie to remember the previous locale for
    // all requests that have a locale prefix
    '/(ro|en)/:path*',
    // Enable redirects that add missing locales
    // (e.g. `/shop` -> `/ro/shop`)
    '/((?!api|_next|_vercel|.*\\..*).*)',
  ],
};
