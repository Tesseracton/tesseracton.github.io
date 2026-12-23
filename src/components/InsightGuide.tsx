import Link from 'next/link.js';
import type { ReactNode } from 'react';

export function InsightGuide({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return <>
    <div className="product-masthead">
      <div className="page-container product-masthead-inner">
        <Link href="/insights">← Insights</Link>
        <Link href="/contact" className="control">Contact Sales</Link>
      </div>
    </div>
    <div className="page-container product-hero">
      <div className="product-hero-copy">
        <h1 className="type-display">{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
      <div className="mt-12 space-y-10">{children}</div>
    </div>
  </>;
}
