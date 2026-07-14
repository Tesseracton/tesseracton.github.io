import React from 'react';
import { ShieldCheck, Github, Twitter, Linkedin, Globe2 } from 'lucide-react';

interface FooterProps {
  onOpenPilotModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPilotModal,
}) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#05070b] border-t border-slate-900 text-slate-400 text-xs py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 p-0.5">
                <div className="w-full h-full bg-[#090d18] rounded-[10px] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-sky-400" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                    <path d="M2 17L12 22L22 17" />
                    <path d="M2 12L12 17L22 12" />
                  </svg>
                </div>
              </div>
              <span className="text-base font-bold text-white tracking-tight font-sans">
                Tesseracton
              </span>
            </div>
            <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
              Continuous cryptographic verification, hardware attestation, and policy compliance for regulated AI infrastructure and confidential compute.
            </p>
            <div className="flex items-center gap-3 text-slate-500 pt-2">
              <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Attestation Mesh Operational
              </span>
            </div>
          </div>

          {/* Product Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Product & Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => scrollToSection('features-section')}
                  className="hover:text-white transition-colors"
                >
                  Cryptographic Attestation
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('evidence-flow-section')}
                  className="hover:text-white transition-colors"
                >
                  Merkle Evidence Chain
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('scenarios-section')}
                  className="hover:text-white transition-colors"
                >
                  Drift & Threat Scenarios
                </button>
              </li>
            </ul>
          </div>

          {/* Compliance & Standards Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Compliance Standards
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="text-slate-300">EU AI Act (Art. 53 & 55)</li>
              <li className="text-slate-300">NIST AI RMF 100-1</li>
              <li className="text-slate-300">US BIS Export Controls (3A090)</li>
              <li className="text-slate-300">ISO/IEC 42001 AI Governance</li>
              <li className="text-slate-300">Confidential Computing Consortium</li>
            </ul>
          </div>

          {/* Enterprise & Pilots Col */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Enterprise
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => scrollToSection('services-section')}
                  className="hover:text-white transition-colors"
                >
                  Professional Services
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPilotModal}
                  className="hover:text-white text-indigo-400 font-semibold transition-colors"
                >
                  Request Enterprise Pilot
                </button>
              </li>
              <li className="text-slate-400">Air-Gapped Sovereign Cloud</li>
              <li className="text-slate-400">Zero-Egress KMS Integration</li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright and legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            &copy; 2026 Tesseracton Inc. All rights reserved. Cryptographically anchored.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Privacy & Sovereign Telemetry</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Security Whitepaper</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">RFC 9334 Attestation Spec</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
