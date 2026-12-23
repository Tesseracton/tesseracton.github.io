import type { ReactNode } from 'react';
import { StructuredData } from '../../components/StructuredData';
import { ArticleCard } from '../../components/ArticleCard';
import { publishedArticles } from '../../data/articles';
import Link from 'next/link.js';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('insights');

const references = [
  {
    label: 'Regulatory update \u00b7 19 Nov 2026',
    title: 'Addressing Remote Access to Advanced Semiconductors',
    description: 'BIS interim final rule addressing certain remote compute access arrangements and advanced semiconductor diversion risks.',
    action: 'Read the Federal Register',
    href: 'https://www.govinfo.gov/app/details/FR-2026-11-19/2026-23529',
  },
  {
    label: 'Enforcement \u00b7 01 Oct 2026',
    title: '$300 million alleged server diversion case',
    description: 'The US Department of Justice announced charges concerning export-controlled GPU servers allegedly diverted to China.',
    action: 'Read the DOJ release',
    href: 'https://www.justice.gov/usao-cdca/pr/san-gabriel-man-arrested-federal-charges-alleging-he-smuggled-china-more-300-million',
  },
  {
    label: 'Legislative proposal',
    title: 'The Chip Security Act',
    description: 'Proposed legislation targeting chip security mechanisms and diversion verification. A proposal, not an enacted mandate.',
    action: 'View the bill',
    href: 'https://www.congress.gov/bill/119th-congress/house-bill/3447',
  },
  {
    label: 'Industry guidance \u00b7 May 2025',
    title: 'BIS counter-diversion guidance',
    description: 'Due diligence and red flags for advanced computing integrated circuits and systems.',
    action: 'Read BIS guidance',
    href: 'https://www.bis.gov/media/documents/si-counter-diversion-industry-guidance-may-13-2025.pdf',
  },
];

const guides = [
  {
    href: '/insights/glossary',
    title: 'AI infrastructure glossary',
    summary: 'Look up terms used in GPU inventory, configuration management and remote attestation.',
    action: 'Browse glossary',
  },
  {
    href: '/insights/infrastructure-assurance',
    title: 'Assurance, monitoring and traditional audits',
    summary: 'Follow a GPU firmware update to see what each approach can tell an operator before the next training run.',
    action: 'Read comparison',
  },
];

function InsightSection({ id, title, children, note }: {
  id: string;
  title: string;
  children: ReactNode;
  note?: string;
}) {
  return <section aria-labelledby={id} className="border-t border-line pt-8 sm:pt-10">
    <h2 id={id} className="type-section">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 empty:mt-0">
      {children}
    </div>
    {note && <p className="text-sm text-secondary mt-6">{note}</p>}
  </section>;
}

export default function InsightsIndex() {
  return <>
    <StructuredData page="insights" />
    <div className="product-masthead">
      <div className="page-container product-masthead-inner">
        <span>Insights</span>
        <Link href="/contact" className="control">Contact Sales</Link>
      </div>
    </div>
    <div className="page-container product-hero space-y-12 lg:space-y-16">
      <h1 className="type-display">AI Infrastructure Insights</h1>
      <InsightSection id="research" title="Research & Articles">
        {publishedArticles.map(article => <ArticleCard key={article.slug} article={article} />)}
      </InsightSection>
      <InsightSection
        id="regulatory"
        title="Regulatory Intelligence"
        note="Research snapshot: 26 November 2026. Regulatory obligations depend on the items, transaction, destination, end user, end use and applicable authorisations."
      >
        {references.map(reference => (
          <article key={reference.href} className="glass-card p-6 flex flex-col gap-4">
            <span className="eyebrow">{reference.label}</span>
            <h3 className="type-card">{reference.title}</h3>
            <p className="text-secondary">{reference.description}</p>
            <a href={reference.href} className="text-accent text-sm font-medium inline-flex items-center gap-1 mt-auto">
              {reference.action}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        ))}
      </InsightSection>
      <InsightSection id="guides" title="Infrastructure Guides">
        {guides.map(guide => (
          <Link key={guide.href} href={guide.href} className="glass-card glass-card-hover p-6 flex flex-col gap-4">
            <h3 className="type-card">{guide.title}</h3>
            <p className="text-secondary">{guide.summary}</p>
            <span className="text-accent text-sm font-medium inline-flex items-center gap-1 mt-auto">
              {guide.action}<ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </InsightSection>
    </div>
  </>;
}
