import InsightsIndex, { metadata as indexMetadata } from '../InsightsIndex';
import { notFound } from 'next/navigation.js';
import { InsightArticle } from '../../../components/InsightArticle';
import { articleUrl, publishedArticles } from '../../../data/articles';
import { contentMetadata } from '../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  // The index always supplies a real export even before the first article.
  return [{ slug: [] }, ...publishedArticles.map(({ slug }) => ({ slug: [slug] }))];
}

type Props = { params: Promise<{ slug?: string[] }> };

async function getArticle({ params }: Props) {
  const { slug } = await params;
  if (!slug?.length) return null;
  if (slug.length !== 1) notFound();
  return publishedArticles.find(entry => entry.slug === slug[0]) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const article = await getArticle(props);
  if (!article) return indexMetadata;
  const { slug, title, intro, category, datePublished, author } = article;
  const metadata = contentMetadata(title, intro, [category], articleUrl(slug));
  return {
    ...metadata,
    authors: [{ name: author.name }],
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: datePublished, section: category },
  };
}

export default async function Page(props: Props) {
  const article = await getArticle(props);
  return article ? <InsightArticle {...article} /> : <InsightsIndex />;
}
