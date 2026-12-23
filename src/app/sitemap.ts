export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { routes } from '../lib/routes';
import { canonicalUrl } from '../lib/seo';
import { articleUrl, publishedArticles } from '../data/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...(Object.keys(routes) as Array<keyof typeof routes>).map(page => ({ url: canonicalUrl(page) })),
    ...publishedArticles.map(({ slug }) => ({ url: articleUrl(slug) })),
  ];
}
