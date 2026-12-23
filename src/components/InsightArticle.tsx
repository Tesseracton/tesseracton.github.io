import { articleUrl } from '../data/articles';
import React, { type ReactNode } from 'react';
import Link from 'next/link.js';
import { products } from '../data/products';
import { canonicalUrl, siteUrl } from '../lib/seo';
import { InsightGuide } from './InsightGuide';
import { JsonLd } from './StructuredData';

export interface InsightArticleProps {
  slug: string;
  title: string;
  intro: string;
  author: { name: string; type: 'Person' | 'Organization' };
  datePublished: string;
  references: { title: string; href?: string; emphasis?: string; source?: string }[];
  numberedReferences?: boolean;
  documentLayout?: boolean;
  faqHeading?: string;
  faqs: { question: string; answer: string }[];
  relatedProducts: (typeof products)[number]['id'][];
  children: ReactNode;
}

export function InsightArticle({
  slug, title, intro, author, datePublished, references, faqs, relatedProducts, children, documentLayout,
  numberedReferences = !documentLayout,
  faqHeading = documentLayout ? 'FAQs' : 'Frequently asked questions',
}: InsightArticleProps) {
  const insights = canonicalUrl('insights');
  const url = articleUrl(slug);
  const related = products.filter(product => relatedProducts.includes(product.id));
  const ReferenceList = numberedReferences ? 'ol' : 'ul';
  const article = {
    '@type': 'Article', url, headline: title, description: intro, datePublished,
    author: { '@type': author.type, name: author.name },
    publisher: { '@type': 'Organization', name: 'Tesseracton', url: siteUrl.href },
    citation: references.map(ref => ref.href ?? ref.title),
    mentions: related.map(product => ({ '@id': canonicalUrl(product.id) + '#product' })),
    hasPart: faqs.map(({ question, answer }) => ({
      '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', canonicalUrl('home')], ['Insights', insights], [title, url]]
      .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
  return <article>
    <JsonLd graph={[article, breadcrumbs, article.publisher]} />
    <InsightGuide title={title} intro={documentLayout ? '' : intro}>
      <p className="text-secondary">By {author.name} · <time dateTime={datePublished}>
        {new Date(datePublished).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })}
      </time></p>
      <div className="max-w-3xl space-y-6 leading-relaxed text-secondary" data-article-body>
        {children}
        {documentLayout && faqs.length > 0 && <>
          <h2 className="type-section pt-4 text-ink">{faqHeading}</h2>
          {faqs.map(({ question, answer }) => <div key={question} className="space-y-2">
            <h3 className="font-semibold text-ink">{question}</h3>
            <p>{answer}</p>
          </div>)}
        </>}
      </div>
      {references.length > 0 && <section className="space-y-4">
        <h2 className={documentLayout ? 'type-section' : 'type-card'}>References</h2>
        <ReferenceList className={`pl-5 max-w-3xl space-y-3 text-secondary ${numberedReferences ? 'list-decimal' : 'list-disc'}`}>{references.map(ref => {
          const [before, after] = ref.emphasis ? ref.title.split(ref.emphasis) : [ref.title];
          return <li key={ref.title}>{ref.href
            ? <a className="text-accent" href={ref.href}>{ref.title}</a>
            : <>{ref.source && before.startsWith(ref.source)
              ? <><strong className="text-ink">{ref.source}</strong>{before.slice(ref.source.length)}</>
              : before}{ref.emphasis && <em>{ref.emphasis}</em>}{after}</>}</li>;
        })}</ReferenceList>
      </section>}
      {!documentLayout && faqs.length > 0 && <section className="space-y-4">
        <h2 className="type-card">{faqHeading}</h2>
        {faqs.map(({ question, answer }) => <details key={question} className="border-t border-line pt-4">
          <summary className="cursor-pointer">{question}</summary>
          <p className="mt-3 text-secondary">{answer}</p>
        </details>)}
      </section>}
      {related.length > 0 && <section className="space-y-4">
        <h2 className="type-card">Related products</h2>
        {related.map(product => <Link key={product.id} href={product.href} className="block text-accent">{product.name}</Link>)}
      </section>}
    </InsightGuide>
  </article>;
}
