import { StructuredData } from '../../components/StructuredData';
import { pageMetadata } from '../../lib/seo';
import PageContent from './page-content';

export const metadata = pageMetadata('services');

export default function Page() {
  return <>
    <StructuredData page="services" />
    <PageContent />
  </>;
}
