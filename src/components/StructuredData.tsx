import { companyDescription } from '../data/company';
import { products } from '../data/products';
import { canonicalUrl, pageDetails } from '../lib/seo';
import type { NavigationTab } from '../types';

export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }} />;
}

export function StructuredData({ page, entities = [] }: { page: NavigationTab; entities?: object[] }) {
  const home = canonicalUrl('home');
  const url = canonicalUrl(page);
  const product = products.find(entry => entry.id === page);
  const organization = {
    '@type': 'Organization',
    '@id': home + '#organization',
    name: 'Tesseracton',
    url: home,
    description: companyDescription,
  };
  const trail = [
    { name: 'Home', item: home },
    ...(page === 'comparison' || page === 'glossary' ? [{ name: 'Insights', item: canonicalUrl('insights') }] : []),
    ...(product ? [{ name: 'Products', item: canonicalUrl('products') }] : []),
    { name: product?.name ?? pageDetails[page].title, item: url },
  ];
  const graph: object[] = [organization];
  if (page !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((entry, index) => ({
        '@type': 'ListItem', position: index + 1, ...entry,
      })),
    });
  }
  if (product) {
    graph.push({
      '@type': 'Product',
      '@id': url + '#product',
      url,
      name: product.name,
      description: product.description,
      brand: { '@id': organization['@id'] },
    });
  }
  if (page === 'company') graph.push({ '@type': 'AboutPage', url, mainEntity: { '@id': organization['@id'] } });
  return <JsonLd graph={[...graph, ...entities]} />;
}
