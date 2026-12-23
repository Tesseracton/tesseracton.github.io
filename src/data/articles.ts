import { complianceAudits } from './compliance-audits';
import { gpuAttestation } from './gpu-attestation';
import { gpuExportControls } from './gpu-export-controls';
import { gpuPassport } from './gpu-passport';
import { sovereignAi } from './sovereign-ai';
import type { InsightArticleProps } from '../components/InsightArticle';
import { canonicalUrl } from '../lib/seo';
import { routes } from '../lib/routes';

export type PublishedArticle = InsightArticleProps & {
  category: string;
  readingMinutes: number;
};

// Import approved articles here. Each entry supplies the template body as children,
// the summary as intro, and a YYYY-MM-DD publication date. Keep drafts out of this list.
export const publishedArticles: PublishedArticle[] = [
  complianceAudits, gpuPassport, sovereignAi, gpuAttestation, gpuExportControls,
];

const paths = new Set(Object.values(routes));
for (const { slug, readingMinutes } of publishedArticles) {
  const path = routes.insights + '/' + slug;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || paths.has(path)) {
    throw new Error('Invalid or duplicate Insights path: ' + path);
  }
  if (!Number.isInteger(readingMinutes) || readingMinutes < 1) throw new Error('Invalid reading time: ' + slug);
  paths.add(path);
}

export function articleUrl(slug: string) {
  return new URL(slug + '/', canonicalUrl('insights')).href;
}
