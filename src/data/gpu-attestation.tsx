import type { PublishedArticle } from './articles';

export const gpuAttestation: PublishedArticle = {
  slug: 'what-is-gpu-attestation',
  title: "What is GPU Attestation",
  intro: 'How GPU attestation uses hardware measurements, certificates and verification policies to establish trust in confidential AI workloads.',
  category: 'Hardware assurance',
  author: { name: 'Tesseracton', type: 'Organization' },
  datePublished: '2026-12-23',
  readingMinutes: 7,
  relatedProducts: [],
  documentLayout: true,
  numberedReferences: true,
  faqs: [
    {
      question: "What is the difference between GPU-only attestation and composite attestation?",
      answer: "GPU-only attestation verifies only the graphics hardware's firmware, VBIOS, and driver state. Composite attestation combines independent evidence from both the CPU Trusted Execution Environment (such as Intel TDX) and the GPU TEE into a single composite token. Composite attestation provides superior security because GPU confidential compute relies on the host CPU TEE to manage secure communication and memory encryption across PCIe channels.",
    },
    {
      question: "How does GPU attestation prevent replay attacks?",
      answer: "Attestation requests incorporate a cryptographically secure random nonce of at least 128 bits (32-byte hex) generated according to NIST SP800-90 standards. The remote verifier binds this nonce to the device certificate hash in memory with a 24-hour Time-To-Live (TTL), ensuring that duplicate requests or reused evidence payloads are immediately rejected.",
    },
    {
      question: "What are Reference Integrity Manifests (RIMs)?",
      answer: "Reference Integrity Manifests are vendor-signed XML documents provided by the NVIDIA RIM Service that contain \"golden measurements\" for valid driver versions and VBIOS binaries. Remote verifiers compare the 64 measurement records extracted from a device's attestation report against these golden values to verify that the GPU is running authentic, untampered firmware.",
    },
    {
      question: "Can GPU attestation operate in air-gapped or offline environments?",
      answer: "Yes. While cloud-based services like the NVIDIA Remote Attestation Service (NRAS) provide real-time verification, organizations can deploy local verifiers. Local verifiers perform evidence evaluation on-premises using cached RIM bundles and certificate chains, though administrators must manage periodic offline updates for revocation status and golden measurement manifests.",
    },
  ],
  references: [
    {
      title: "NVIDIA Corporation :  NVIDIA Hopper & Blackwell GPU Confidential Computing Architecture & Remote Attestation Specification . NVIDIA Developer & Technical Documentation.",
      source: "NVIDIA Corporation",
      emphasis: "NVIDIA Hopper & Blackwell GPU Confidential Computing Architecture & Remote Attestation Specification",
    },
    {
      title: "Intel Corporation :  GPU Remote Attestation With Intel® Trust Authority and Intel® TDX . Intel Trust Authority Documentation & Architectural Guides.",
      source: "Intel Corporation",
      emphasis: "GPU Remote Attestation With Intel® Trust Authority and Intel® TDX",
    },
    {
      title: "Confidential Containers (CoCo) Project :  Trustee Attestation Architecture: Key Broker Service (KBS), Attestation Service (AS), and Reference Value Provider Service (RVPS) . Open-Source Cloud Native Computing Foundation (CNCF) Technical Documentation.",
      source: "Confidential Containers (CoCo) Project",
      emphasis: "Trustee Attestation Architecture: Key Broker Service (KBS), Attestation Service (AS), and Reference Value Provider Service (RVPS)",
    },
    {
      title: "Academic Security Synthesis :  Demystifying NVIDIA GPU Confidential Computing: Security Analysis of Bootstrap, Hardware Roots of Trust, SPDM, and Device Attestation Flows .",
      source: "Academic Security Synthesis",
      emphasis: "Demystifying NVIDIA GPU Confidential Computing: Security Analysis of Bootstrap, Hardware Roots of Trust, SPDM, and Device Attestation Flows",
    },
    {
      title: "IETF RATS Working Group :  Remote Attestation Procedures (RATS) Architecture (RFC 9334) . Internet Engineering Task Force.",
      source: "IETF RATS Working Group",
      emphasis: "Remote Attestation Procedures (RATS) Architecture (RFC 9334)",
    },
  ],
  children: <>
    <h2 className="type-section pt-4 text-ink">Executive Summary</h2>
    <p>{"GPU attestation is the cryptographic process that verifies the authenticity, integrity, and security posture of a Graphics Processing Unit before deploying sensitive artificial intelligence workloads or releasing confidential data. Operating within hardware-isolated Trusted Execution Environments, GPU attestation ensures that device microcode, VBIOS, drivers, and security configurations remain untampered by untrusted host environments or cloud hypervisors. By validating silicon-burned hardware identities, measuring firmware components against golden Reference Integrity Manifests, and checking certificate revocation status via Online Certificate Status Protocol endpoints, remote verifiers issue cryptographically signed attestation tokens. These tokens enable Key Broker Services to release encrypted model parameters, container images, and proprietary secrets securely."}</p>
    <h2 className="type-section pt-4 text-ink">Background and Problem</h2>
    <p>{"The rapid expansion of generative artificial intelligence and high-performance computing has shifted critical workloads—and highly valued intellectual property—to third-party cloud infrastructure. Modern AI models, proprietary algorithms, and sensitive enterprise datasets process immense volumes of data within hardware accelerators. However, operating in multi-tenant cloud environments introduces severe security risks: untrusted host operating systems, malicious hypervisors, compromised system administrators, and out-of-band management interfaces like Baseboard Management Controllers can inspect or alter execution states."}</p>
    <p>{"Traditional CPU-based Confidential Computing technologies, such as Intel Trust Domain Extensions (Intel TDX) and AMD Secure Encrypted Virtualization (AMD SEV-SNP), isolate Central Processing Unit memory but cannot independently protect discrete graphics hardware attached across PCI Express buses. Adversaries with host access can query GPU settings, modify configurations using in-band tools, update VBIOS binaries, or manipulate PCIe traffic."}</p>
    <p>{"GPU attestation addresses this vulnerability by extending the hardware Root of Trust directly to discrete graphics processors. Before releasing sensitive assets—such as encrypted container images, authenticated registry tokens, or proprietary AI model weights—the remote party requires verifiable proof that both the host virtual machine and the GPU hardware are executing in a trusted state."}</p>
    <h2 className="type-section pt-4 text-ink">Technical or Regulatory Analysis</h2>
    <p>{"NVIDIA GPU Confidential Computing (GPU-CC) on Hopper (such as H100) and Blackwell (such as B200) architectures establishes security through an integrated hardware and software attestation workflow. Because a GPU cannot operate as a stand-alone Trusted Execution Environment, it relies on a confidential virtual machine CPU TEE to orchestrate secure communication and manage encrypted memory channels via SPDM (Security Protocol and Data Model) key negotiation."}</p>
    <p><strong className="text-ink">Hardware Root of Trust Sequence</strong>{" : Silicon Key Fuses → Microchip CEC1736 External Root of Trust (EROT) → Firmware Support Processor (FSP) BootROM → GPU System Processor (GSP) BROM → SEC2 Security Microcontroller."}</p>
    <p>{"The foundation of trust originates in hardware during silicon manufacturing, where a unique Device Identity Key is burned into key fuses. The remote attestation sequence executes through structured stages:"}</p>
    <ol className="list-decimal pl-6 space-y-4">
      <li><strong className="text-ink">Nonce Generation & Evidence Collection</strong>{" : The client SDK generates a cryptographically secure random nonce (at least 128-bit / 32-byte hex meeting NIST SP800-90 standards) to prevent replay attacks. The local GPU driver queries the SEC2 microcontroller to generate endorsed hardware evidence containing 64 structured measurement records of firmware, VBIOS, and security configurations."}</li>
      <li><strong className="text-ink">Certificate Chain Verification</strong>{" : Evidence is signed using an ephemeral Attestation Key derived from hardware security fuses at chip reset. The verifier validates a five-tier certificate hierarchy—spanning Attestation, Device Identity, Provisioner, Model, and Root certificates—against NVIDIA PKI and checks real-time revocation via Online Certificate Status Protocol (OCSP) endpoints."}</li>
      <li><strong className="text-ink">Golden Measurement Comparison</strong>{" : The verifier extracts metadata from the evidence and fetches signed Reference Integrity Manifests (RIMs) for the specific driver version (e.g., driver 590.48.01) and hardware model (e.g., GB100). Cryptographic hashes in the attestation report are appraised against golden measurements in the RIM bundles using Open Policy Agent (OPA) Rego policy engines."}</li>
      <li><strong className="text-ink">Composite Token Issuance</strong>{" : In composite attestation workflows (supported by Intel Trust Authority and Confidential Containers Trustee), the verifier combines verified Intel TDX CPU quotes with NVIDIA Remote Attestation Service (NRAS) results into a single Entity Attestation Token (EAT) formatted as a signed JSON Web Token (JWT)."}</li>
    </ol>
    <p>{"Before examining the functional roles in the attestation ecosystem, the following table summarizes how each architectural component contributes to the verification chain:"}</p>
    <div className="glass-card overflow-x-auto" role="region" aria-label="GPU attestation components" tabIndex={0}>
      <table className="w-full min-w-[36rem] text-left text-sm [&_th]:p-4 [&_td]:p-4 [&_td]:align-top">
        <thead className="bg-raised text-ink">
          <tr><th scope="col">Component</th><th scope="col">Role in Attestation</th><th scope="col">Primary Verification Artifact</th></tr>
        </thead>
        <tbody>
          <tr className="border-t border-line"><td>CEC1736 / FSP / SEC2</td><td>Hardware Root of Trust & Engine Boot</td><td>Immutable Silicon Keys & Firmware Measurements</td></tr>
          <tr className="border-t border-line"><td>NVIDIA Driver & SDK</td><td>Local Evidence Collection & Transport</td><td>64 Structured Measurement Records & Nonce</td></tr>
          <tr className="border-t border-line"><td>NRAS / Trustee AS</td><td>Remote Verification Service</td><td>Golden RIM Comparisons & OPA Appraisal Policies</td></tr>
          <tr className="border-t border-line"><td>Key Broker Service (KBS)</td><td>Relying Party & Policy Enforcement</td><td>EAT / JWT Token Validation & Secret Release</td></tr>
        </tbody>
      </table>
    </div>
    <p>{"For multi-GPU server deployments, batch attestation allows a single request to attest up to eight GPUs simultaneously, returning per-device claims alongside an overall attestation result."}</p>
    <h2 className="type-section pt-4 text-ink">Tesseracton's Perspective</h2>
    <p>{"From an architectural standpoint, GPU attestation represents a decisive shift from implicit cloud trust to verifiable cryptographic assertion. Enterprise security strategies can no longer assume host environment neutrality; instead, zero-trust infrastructure must treat every hypervisor, PCIe bus, and cloud management interface as potentially hostile."}</p>
    <p>{"The emergence of standardized attestation frameworks—such as the IETF Remote Attestation Procedures (RATS) specification implemented by NVIDIA NRAS and the open-source Confidential Containers (CoCo) Trustee project—provides a robust foundation for enterprise adoption. By decoupling secret management from cloud providers and embedding policy decision points within independent verifiers (such as Trustee's Key Broker Service, Attestation Service, and Reference Value Provider Service), organizations retain complete sovereignty over their AI models and confidential data."}</p>
    <p>{"However, operationalizing GPU attestation requires addressing practical trade-offs:"}</p>
    <ul className="list-disc pl-6 space-y-4">
      <li><strong className="text-ink">Verification Topologies</strong>{" : Organizations must evaluate cloud-hosted verifiers (such as NRAS or Intel Trust Authority) against local, air-gapped verifier deployments. While cloud endpoints deliver real-time OCSP revocation checks and automated RIM updates, local verifiers eliminate external network dependencies during latency-sensitive inference operations."}</li>
      <li><strong className="text-ink">Composite Trust Models</strong>{" : Single-device attestation is insufficient for high-performance AI. Composite CPU-plus-GPU attestation ensures that data in transit across encrypted PCIe channels remains protected by both CPU memory encryption (Intel TDX) and GPU memory scrubbing engines."}</li>
      <li><strong className="text-ink">Policy Enforcement</strong>{" : Automated Rego policies must enforce strict driver version matching and secure boot settings to block vulnerable or unpatched firmware states."}</li>
    </ul>
    <h2 className="type-section pt-4 text-ink">Conclusion</h2>
    <p>{"GPU attestation converts discrete graphics hardware into verifiable, hardware-isolated execution environments for sensitive artificial intelligence and high-performance computing. By establishing an unbroken cryptographic chain of trust—from silicon-burned identity keys to golden Reference Integrity Manifests and composite token issuance—attestation guarantees that compute environments remain uncompromised before confidential data or proprietary models are released. As AI deployments expand across multi-tenant cloud environments, remote GPU attestation serves as an indispensable pillar of modern Confidential Computing architecture."}</p>
  </>,
};
