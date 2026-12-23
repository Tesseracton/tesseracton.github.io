import Link from 'next/link';
import { InsightGuide } from '../../../components/InsightGuide';
import { StructuredData } from '../../../components/StructuredData';
import { canonicalUrl, pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata('glossary');
const url = canonicalUrl('glossary');
const title = 'AI infrastructure glossary';
const terms = [
  ['asset-inventory', 'Asset inventory', 'A record of the equipment in a fleet. For a GPU server, it might list accelerator models, serial numbers and installed firmware versions.'],
  ['baseline', 'Baseline', 'An approved configuration used for comparison. Different server models may need different baselines.'],
  ['drift', 'Configuration drift', 'A difference between the observed configuration and its baseline. A planned upgrade can cause drift until the baseline is updated.'],
  ['execution-policy', 'Execution policy', 'Rules that specify which workloads may run, on which machines and under whose authority.'],
  ['firmware', 'Firmware', 'Software that controls a hardware component. A GPU and its host server can have separate firmware versions.'],
  ['gpu', 'Graphics processing unit (GPU)', 'A processor that performs many calculations in parallel. AI teams use GPUs to train models and run inference.'],
  ['assurance', 'Infrastructure assurance', 'The practice of evaluating evidence against requirements to determine how much confidence to place in a system.'],
  ['measurement', 'Measurement', 'A recorded value representing part of a system’s state, such as a digest of the firmware loaded during startup.'],
  ['pcr', 'Platform configuration register (PCR)', 'A register in a trusted platform module that can accumulate measurements. Its value depends on the inputs and their order.'],
  ['attestation', 'Remote attestation', 'A process in which a verifier evaluates evidence from another system against a policy. A result applies to the properties and time covered by that evidence.'],
  ['tpm', 'Trusted platform module (TPM)', 'A security component that can protect keys and sign a report of selected platform register values.'],
  ['workload', 'Workload', 'A job or service running on compute resources, such as a model training run or an inference endpoint.'],
];

export default function Page() {
  const glossary = {
    '@type': 'DefinedTermSet', '@id': url, name: title,
    hasDefinedTerm: terms.map(([id, name, description]) => ({
      '@type': 'DefinedTerm', '@id': url + '#' + id, name, description, inDefinedTermSet: url,
    })),
  };
  return <>
    <StructuredData page="glossary" entities={[glossary]} />
    <InsightGuide title={title} intro="From GPU inventory to remote attestation, these terms describe how operators track a fleet and check whether a machine is ready for a workload.">
      <dl className="grid md:grid-cols-2 gap-8">
        {terms.map(([id, name, description]) => (
          <div key={id} id={id} className="scroll-mt-32 border-t border-line pt-5 space-y-2">
            <dt className="type-card">{name}</dt>
            <dd className="text-secondary">{description}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-6 text-accent">
        <Link href="/insights/infrastructure-assurance">Compare assurance, monitoring and audits ↗</Link>
        <Link href="/products">Explore the product portfolio ↗</Link>
        <a href="https://www.rfc-editor.org/rfc/rfc9334.html">IETF remote attestation terminology ↗</a>
      </div>
    </InsightGuide>
  </>;
}
