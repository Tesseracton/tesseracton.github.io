import { StructuredData } from '../components/StructuredData';
import { pageMetadata } from '../lib/seo';
import PageContent from './page-content';

export const metadata = pageMetadata('home');

export default function Page() {
  return <>
    <StructuredData page="home" />
    <PageContent />
  </>;
}
