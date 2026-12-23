export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'], allow: '/' },
      // Preserve access for all other crawlers, including training agents.
      { userAgent: '*', allow: '/' },
    ],
    sitemap: new URL('/sitemap.xml', siteUrl).href,
  };
}
