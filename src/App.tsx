'use client';

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { EvidenceChainFlow } from './components/EvidenceChainFlow';
import { InfrastructureScenarios } from './components/InfrastructureScenarios';
import { ProfessionalServices } from './components/ProfessionalServices';
import { InteractiveDashboardSection } from './components/InteractiveDashboardSection';
import { PilotModal } from './components/PilotModal';
import { EvidenceProofModal } from './components/EvidenceProofModal';
import { Footer } from './components/Footer';
import { HardwareNode } from './types';

export default function App() {
  const [isPilotModalOpen, setIsPilotModalOpen] = useState(false);
  const [selectedProofNode, setSelectedProofNode] = useState<HardwareNode | null>(null);

  const handleOpenLiveDashboard = () => {
    const el = document.getElementById('interactive-dashboard-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-indigo-500 selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Top Fixed Header */}
      <Navbar
        onOpenPilotModal={() => setIsPilotModalOpen(true)}
        onOpenLiveDashboard={handleOpenLiveDashboard}
        activeSection=""
      />

      {/* Main Page Layout Sections */}
      <main>
        {/* Section 1: Hero with 3D Cyber Isometric Enclave Graphic */}
        <HeroSection
          onOpenPilotModal={() => setIsPilotModalOpen(true)}
          onOpenLiveDashboard={handleOpenLiveDashboard}
        />

        {/* Section 2: Core Problem (Regulated AI infrastructure cannot rely on periodic audits) */}
        <ProblemSection />

        {/* Section 3: Product Features Matrix (Everything you need for compliance) */}
        <FeaturesGrid />

        {/* Section 4: Architecture Flow (From infrastructure signal to regulator-ready proof) */}
        <EvidenceChainFlow />

        {/* Section 5: Threat & Drift Scenarios (What happens when infrastructure changes?) */}
        <InfrastructureScenarios />

        {/* Section 6: Operational Professional Services */}
        <ProfessionalServices />

        {/* Section 7: Live Interactive Compliance & Regulated Compute Dashboard */}
        <InteractiveDashboardSection
          onOpenEvidenceProof={(node) => setSelectedProofNode(node)}
          onOpenPilotModal={() => setIsPilotModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenPilotModal={() => setIsPilotModalOpen(true)}
      />

      {/* Enterprise Pilot Request Modal */}
      <PilotModal
        isOpen={isPilotModalOpen}
        onClose={() => setIsPilotModalOpen(false)}
      />

      {/* Cryptographic Evidence Proof & Merkle Receipt Modal */}
      <EvidenceProofModal
        node={selectedProofNode}
        onClose={() => setSelectedProofNode(null)}
      />
    </div>
  );
}
