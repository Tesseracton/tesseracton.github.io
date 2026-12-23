import Link from 'next/link';
import { InsightGuide } from '../../../components/InsightGuide';
import { StructuredData } from '../../../components/StructuredData';
import { canonicalUrl, pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata('comparison');
const title = 'Infrastructure assurance, monitoring and traditional audits';
const intro = 'A GPU server restarts after a firmware update. Before the next training run, the operator needs to know what changed, whether the server meets policy and how to document the decision.';
const approaches = [
  {
    name: 'Infrastructure assurance', question: 'Does this server meet the policy for this job?',
    timing: 'At startup, before a workload runs or when evidence expires.',
    example: 'A verifier checks fresh attestation evidence against the approved baseline and records the result.',
    limit: 'If the evidence covers only host firmware, the result says nothing about the GPU firmware.',
  },
  {
    name: 'Monitoring', question: 'What changed across the fleet?',
    timing: 'As events arrive or on a polling schedule.',
    example: 'An inventory scan reports the new firmware version. A drift alert identifies other servers running a different version.',
    limit: 'The version change alone cannot tell the operator whether someone approved it.',
  },
  {
    name: 'Traditional audits', question: 'Did the team follow its change process?',
    timing: 'During a scheduled review or a targeted investigation.',
    example: 'An auditor compares change tickets, approval records and deployment logs for a sample of servers.',
    limit: 'The review covers the evidence and period examined. A later update can change the state of a server.',
  },
];

export default function Page() {
  const url = canonicalUrl('comparison');
  const comparison = {
    '@type': 'WebPage', url, name: title, description: intro,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: approaches.map(({ name }, i) => ({ '@type': 'ListItem', position: i + 1, name })),
    },
  };
  return <>
    <StructuredData page="comparison" entities={[comparison]} />
    <InsightGuide title={title} intro={intro}>
      <div className="grid lg:grid-cols-3 gap-6">
        {approaches.map(item => (
          <section key={item.name} className="glass-card p-6 space-y-5">
            <h2 className="type-card">{item.name}</h2>
            <p>{item.question}</p>
            <dl className="space-y-4 text-secondary">
              {[['When', item.timing], ['Evidence', item.example], ['Limit', item.limit]].map(([label, value]) => (
                <div key={label}><dt className="eyebrow mb-2">{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <section className="space-y-4">
        <h2 className="type-section">Before the next training run</h2>
        <p className="text-secondary">Use monitoring to identify the affected servers. Check the approved change record before updating the <Link className="text-accent" href="/insights/glossary#baseline">baseline</Link>. If the new version is approved, verify that the evidence covers the changed component. Retain the decision and the approval together for the next audit.</p>
        <p className="text-secondary">For fleet visibility, see the <Link className="text-accent" href="/infrastructure-intelligence">AI Infrastructure Intelligence Platform</Link> specification. For hardware attestation, explore <Link className="text-accent" href="/tag">Tesseracton Assurance Grid (TAG)</Link>.</p>
      </section>
      <div className="flex flex-wrap gap-6 text-accent">
        <a href="https://csrc.nist.gov/pubs/sp/800/137/final">NIST guidance on continuous monitoring ↗</a>
        <a href="https://csrc.nist.gov/pubs/sp/800/53/a/r5/final">NIST guidance on control assessments ↗</a>
      </div>
    </InsightGuide>
  </>;
}
