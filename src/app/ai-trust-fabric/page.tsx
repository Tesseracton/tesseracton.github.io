import { StructuredData } from '../../components/StructuredData';
import { pageMetadata } from '../../lib/seo';
import { ProductPreview } from '../../components/ProductPreview';

export const metadata = pageMetadata('ai-trust-fabric');

export default function Page() {
  return <>
    <StructuredData page="ai-trust-fabric" />
    <ProductPreview id="ai-trust-fabric" />
  </>;
}
