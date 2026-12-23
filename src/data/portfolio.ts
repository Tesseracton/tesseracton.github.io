import { products } from './products';

// Reference portfolio copy shared by the homepage and Products overview.
const portfolioCopy = {
  "aegis-os": {
    "layer": "Infrastructure Foundation",
    "status": "Open Core · Apache-2.0",
    "features": [
      "Architecture 6 planes · 5 scale profiles",
      "Boot & Isolation UEFI Secure Boot · TPM 2.0 · SELinux",
      "Provisioning Redfish · PXE/iPXE · A/B rollback"
    ],
    "summary": "Aegis AI OS deploys and standardises the immutable host, accelerators, and Kubernetes or Slurm cluster."
  },
  "infrastructure-intelligence": {
    "layer": "Asset Visibility & Compliance",
    "status": "Vendor-Neutral · Standalone",
    "features": [
      "Architecture 5 API-first modular layers",
      "Accelerators NVIDIA · AMD · Multi-OEM",
      "Capabilities Discovery · Drift · EOL · CVE risk"
    ],
    "summary": "Intelligence Platform discovers heterogeneous hardware, monitors configuration drift, and tracks lifecycle risk."
  },
  "tag": {
    "layer": "Hardware Assurance & Governance",
    "status": "Cryptographic Root",
    "features": [
      "Silicon Roots TPM 2.0 · SEV-SNP · TDX · NV CC · PUF",
      "Policy Alignment EU AI Act · NIST RMF · BIS 3A090",
      "Enforcement SPIFFE/SPIRE · Zero-trust cordon"
    ],
    "summary": "Tesseracton TAG cryptographically verifies silicon identity, location, and firmware in a Merkle ledger."
  },
  "ai-trust-fabric": {
    "layer": "Regulator-Facing Assurance Plane",
    "status": "Concept · Policy-to-Proof",
    "features": [
      "Core Construct Living AI Assurance Graph",
      "Domain Concept DoH Abu Dhabi AI / HIE / TRE / Genomics",
      "Privacy Rule Hashes & claims only; zero raw PII"
    ],
    "summary": "TAG AI Trust Fabric binds attested compute to approved data, signed models, and regulator-ready receipts."
  }
};

export const portfolioProducts = products.map(product => ({
  ...product,
  ...portfolioCopy[product.id as keyof typeof portfolioCopy],
}));

