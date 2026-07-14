import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/siteUrl';

// Generated once at build time for the static export.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteUrl).href,
    host: siteUrl.origin,
  };
}
