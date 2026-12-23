import type { PublishedArticle } from './articles';

export const gpuPassport: PublishedArticle = {
  slug: 'what-is-gpu-passport',
  title: "What is GPU Passport?",
  intro: 'What a GPU Passport records and how hardware attestation, location evidence and supply chain records help operators verify GPU identity.',
  category: 'Hardware assurance',
  author: { name: 'Tesseracton', type: 'Organization' },
  datePublished: '2026-12-23',
  readingMinutes: 6,
  relatedProducts: [],
  documentLayout: true,
  numberedReferences: true,
  faqHeading: "Frequently Asked Questions (FAQs)",
  faqs: [
    {
      question: "How does a GPU Passport differ from a Software Bill of Materials (SBOM)?",
      answer: "While an SBOM tracks software code and library dependencies, a GPU Passport integrates Hardware Bills of Materials (HBOMs) with cryptographic Roots of Trust and physical location evidence to verify physical chip authenticity, firmware integrity, and precise geographical deployment.",
    },
    {
      question: "How does a GPU Passport prevent hardware diversion?",
      answer: "A GPU Passport uses continuous distance-bounding challenges executed by fixed witness nodes alongside signed runtime attestation reports. This cryptographic protocol actively detects if hardware has been physically moved or if non-working dummy servers have been substituted during operation.",
    },
    {
      question: "Does continuous location attestation impair AI inference performance?",
      answer: "No. Hardware attestation and progress markers execute within low-overhead confidential computing enclaves in milliseconds. The protocol maintains full model throughput while generating verifiable location coverage proofs for independent auditing.",
    },
    {
      question: "What role do immutable ledgers play in GPU Passport tracking?",
      answer: "Immutable digital record ledgers store signed attestation receipts, location observations, and lifecycle events across manufacturers, distributors, and cloud operators, providing a tamper-proof audit trail for regulatory compliance.",
    },
  ],
  references: [
    {
      title: "Brito, E. and Zilberman, N. (2026)  Witnessing AI Execution: Location Assurance for Datacentre Workloads . arXiv:2612.33292.",
      emphasis: "Witnessing AI Execution: Location Assurance for Datacentre Workloads",
    },
    {
      title: "Department of Homeland Security (DHS) Science & Technology (2026)  Chip Traceability and Microelectronic Security in Supply Chains . NIST Presentation.",
      emphasis: "Chip Traceability and Microelectronic Security in Supply Chains",
    },
    {
      title: "National Institute of Standards and Technology (NIST) (2011)  Information Security Continuous Monitoring (ISCM) for Federal Information Systems and Organizations . NIST Special Publication 800-137.",
      emphasis: "Information Security Continuous Monitoring (ISCM) for Federal Information Systems and Organizations",
    },
    {
      title: "Trusted Computing Group (TCG) (2026)  TCG Platform Certificate Profile Specification Version 2.1 .",
      emphasis: "TCG Platform Certificate Profile Specification Version 2.1",
    },
    {
      title: "TechTarget (2026)  AI's hidden attack surface: The silicon nobody is auditing . Published 30 November 2026.",
      emphasis: "AI's hidden attack surface: The silicon nobody is auditing",
    },
    {
      title: "TechRadar (2026)  Nvidia will halt GPU sales to regional cloud providers in national security push . Published 10 December 2026.",
      emphasis: "Nvidia will halt GPU sales to regional cloud providers in national security push",
    },
  ],
  children: <>
    <h2 className="type-section pt-4 text-ink">Executive Summary</h2>
    <p>{"A GPU Passport is an immutable, cryptographically verifiable provenance credential and continuous location-assurance framework designed to secure advanced artificial intelligence hardware. By integrating unique physical device identification, on-device Root-of-Trust attestation, and real-time physical location observations, the GPU Passport binds a specific accelerator to a tamper-proof digital record ledger. This technology bridges a critical gap in enterprise AI security—extending governance beyond application software down to the underlying silicon. It enables cloud providers and enterprise tenants to continuously prove where AI workloads execute, preventing equipment diversion, counterfeit hardware integration, and unauthorized model execution across global data centres."}</p>
    <h2 className="type-section pt-4 text-ink">Background and Problem</h2>
    <p>{"The rapid expansion of artificial intelligence infrastructure has exposed a severe vulnerability: physical silicon hardware is rarely audited. While global security spending focuses heavily on application-layer defenses such as prompt injection and data poisoning filters, the underlying hardware operates on implicit trust. High component costs and supply chain constraints have pushed buyers toward unverified secondary markets and distributors, resulting in counterfeit chips, recycled hardware, and illicit hardware diversion into unauthorized regions."}</p>
    <p>{"In major supply chain fraud investigations, illicit operators have deployed non-working \"dummy\" server replicas bearing swapped serial number labels to deceive physical inspectors during routine audits. Furthermore, point-in-time physical inspections cannot guarantee workload location continuity; an operator can retain inspected hardware in an approved hall while returning inference results computed elsewhere. At the silicon layer, vulnerabilities like GPU memory disturbance bit-flips (such as GPUHammer) can collapse model accuracy from 80% to 0.1% or corrupt page tables to gain root access. Without verifiable hardware provenance, chain-of-custody tracking, and continuous location monitoring, software-level security controls remain fundamentally incomplete, leaving enterprise organizations vulnerable to physical infrastructure manipulation, severe governance failures, and regulatory non-compliance."}</p>
    <h2 className="type-section pt-4 text-ink">Technical or Regulatory Analysis</h2>
    <p>{"The GPU Passport architecture operates by linking physical hardware identity, remote attestation, and continuous location verification into a unified cryptographic record. At its foundation, an on-device Root of Trust—such as a Trusted Platform Module (TPM) or confidential computing enclave (e.g., AMD SEV-SNP or NVIDIA confidential mode)—generates signed hardware attestations. These attestations reference unique device identifiers (UIDs) and Hardware Bills of Materials (HBOMs) formatted according to TCG Platform Certificate Profiles. To ensure physical containment, fixed witness nodes execute ultra-wideband (UWB) distance-bounding challenges against server-mounted responders, establishing verified spatial bounds during computation. Tools such as NVIDIA Fleet Intelligence collect host-agent runtime measurements signed with on-device certificates, ensuring that specific, registered processors execute assigned tasks throughout the entire execution session."}</p>
    <p>{"From a regulatory perspective, GPU Passports align directly with emerging mandates requiring continuous asset monitoring, supply chain transparency, and geopolitical containment. Under NIST SP 800-137 (Information Security Continuous Monitoring), federal information systems must maintain real-time visibility into organizational assets, threat awareness, and security risk controls. Legislative frameworks like the proposed US Chip Security Act and Bureau of Industry and Security (BIS) anti-diversion guidelines advocate for continuous location verification and comprehensive component traceability. Internationally, regulatory frameworks such as Article 30 of the EU Digital Operational Resilience Act (DORA) require financial entities to enforce strict contractual boundaries on data processing geographies and grant third-party audit rights."}</p>
    <p>{"By combining remote attestation compliant with the IETF RFC 9334 RATS architecture with immutable digital record ledgers, GPU Passports provide a standardized, machine-readable format for independent auditors and enterprise risk assessors. This comprehensive framework enables verifiers to evaluate signed attestation evidence against accepted appraisal policies, establish verifiable histories of hardware deployment across international jurisdictions, and enforce continuous, automated regulatory compliance across complex multi-tenant cloud environments."}</p>
    <h2 className="type-section pt-4 text-ink">Tesseracton's Perspective</h2>
    <p>{"From Tesseracton's perspective as an AI infrastructure security provider, the GPU Passport represents a necessary evolution from passive compliance to proactive, cryptographically enforceable hardware governance. Tesseracton emphasizes that relying on vendor assurances or periodic manual audits leaves organizations exposed to significant legal, financial, and operational risks. By adopting a standardized GPU Passport framework, enterprise data centres can establish an automated trust anchor that spans the entire hardware lifecycle—from semiconductor fabrication and system integration to operational deployment and secure decommissioning."}</p>
    <p>{"Tesseracton highlights three primary operational benefits of GPU Passport integration: zero-trust hardware attestation, continuous workload location coverage, and automated compliance scoring. By anchoring physical location observations to immutable distributed ledgers, Tesseracton enables real-time verification of multi-tenant GPU isolation and physical workload confinement. This capability mitigates multi-billion-dollar counterfeit risks, ensures compliance with national security sourcing directives, and qualifies infrastructure operators for cyber-insurance eligibility. Furthermore, Tesseracton advocates for industry-wide adoption of open component class registries and standardized unique identifiers to ensure seamless interoperability across heterogeneous hardware platforms. Ultimately, Tesseracton views the GPU Passport not as an administrative burden, but as a crucial enabler of commercial trust, allowing AI cloud tenants to verify that their sensitive models execute strictly on authentic, authorized, and physically secured hardware."}</p>
    <h2 className="type-section pt-4 text-ink">Conclusion</h2>
    <p>{"Securing artificial intelligence requires extending verification down to the physical silicon on which models execute. The GPU Passport model establishes a continuous, cryptographically backed trust architecture that unites hardware identity, physical location witnessing, and workload attestation. By eliminating reliance on unverified hardware supply chains and manual site inspections, GPU Passports protect against chip diversion, counterfeiting, and unauthorized execution. As regulatory mandates tighten and hardware-level attack surfaces expand, adopting standardized digital passports for GPUs will become an indispensable requirement for enterprise risk management, cloud sovereignty, national security assurance, and global AI infrastructure resilience across global markets."}</p>
  </>,
};
