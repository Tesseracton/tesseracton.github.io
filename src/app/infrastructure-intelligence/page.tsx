import { StructuredData } from '../../components/StructuredData';
import { pageMetadata } from '../../lib/seo';
import { ProductPreview } from '../../components/ProductPreview';

export const metadata = pageMetadata('infrastructure-intelligence');

export default function Page() {
  return <>
    <StructuredData page="infrastructure-intelligence" />
    <ProductPreview id="infrastructure-intelligence" />
  </>;
}
