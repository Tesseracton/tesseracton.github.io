import Link from 'next/link.js';
import { ArrowUpRight } from 'lucide-react';
import type { PublishedArticle } from '../data/articles';
import { routes } from '../lib/routes';

export function ArticleCard({ article }: { article: PublishedArticle }) {
  const { slug, title, intro, category, author, datePublished, readingMinutes } = article;
  return <article className="glass-card p-6 flex flex-col gap-4">
    <span className="eyebrow">{category}</span>
    <h3 className="type-card">
      <Link className="hover:text-accent" href={routes.insights + '/' + slug + '/'}>
        {title} <ArrowUpRight className="inline" size={16} aria-hidden="true" />
      </Link>
    </h3>
    <p className="text-secondary">{intro}</p>
    <p className="text-sm text-secondary mt-auto">
      By {author.name} · <time dateTime={datePublished}>
        {new Date(datePublished).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })}
      </time> · {readingMinutes} min read
    </p>
  </article>;
}
