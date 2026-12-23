import { products } from '../data/products';
import { companyDescription } from '../data/company';
import Link from 'next/link';
import React from 'react';
import {
  Building,
  ShieldCheck,
  Cpu,
  Lock,
  ArrowRight
} from 'lucide-react';

interface CompanyViewProps {
  onOpenPilotModal: () => void;
}

export const CompanyView: React.FC<CompanyViewProps> = ({ onOpenPilotModal }) => {
  const pillars = [
    {
      icon: Cpu,
      title: 'Silicon-Rooted Trust',
      desc: 'Security must be anchored in physical silicon measurements—TPM 2.0, AMD SEV-SNP, and NVIDIA Confidential Computing—never in cloud hypervisors or infrastructure operators.'
    },
    {
      icon: ShieldCheck,
      title: 'Evidence Between Audits',
      desc: 'Hardware measurements can help operators investigate changes between audits and give reviewers evidence to examine alongside policy and process records.'
    },
    {
      icon: Lock,
      title: 'Sovereign AI Independence',
      desc: 'Operators should be able to verify where AI workloads run and assess whether access follows their policies.'
    }
  ];

  return (
    <div className="relative pt-24 pb-20 overflow-hidden">
      {/* Background illumination */}



      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Hero Section */}
        <div className="max-w-3xl text-left pt-8 pb-16 space-y-6">
          <div className="eyebrow">
            <Building className="w-4 h-4 text-accent" />
            <span className=" text-xs font-mono  font-semibold text-accent">
              ABOUT TESSERACTON
            </span>
          </div>

          <h1 className="type-display text-ink">About Tesseracton</h1>

          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            {companyDescription}
          </p>
        </div>

        {/* Mission Statement Callout */}
        <div className="p-8 sm:p-10 rounded-card bg-surface    border border-line  mb-16">
          <div className="max-w-3xl text-left space-y-4">
            <span className="text-xs font-mono  text-accent  font-semibold">OUR MISSION</span>
            <blockquote className="text-lg sm:text-xl font-medium text-ink leading-relaxed">
              "As autonomous and foundation models take over mission-critical decisions, society cannot rely on unverified cloud claims. Every prompt, parameter, and inference must have an unbroken cryptographic chain of custody."
            </blockquote>
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-mono  text-accent  font-semibold">ARCHITECTURAL FOUNDATION</span>
            <h2 className="type-section text-ink">Core Principles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="p-7 rounded-card bg-surface border border-line hover:border-line transition-colors space-y-4">
                  <div className="w-12 h-12 rounded-card bg-raised border border-line flex items-center justify-center text-accent">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="type-card text-ink">{pillar.title}</h3>
                  <p className="text-sm sm:text-sm text-muted leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <section className="mb-16 space-y-6">
          <h2 className="type-section">What we build</h2>
          <dl className="grid md:grid-cols-2 gap-6">
            {products.map(product => (
              <div key={product.id} className="border-t border-line pt-5 space-y-2">
                <dt className="type-card"><Link className="hover:text-accent" href={product.href}>{product.name} ↗</Link></dt>
                <dd className="text-secondary">{product.description}</dd>
                <dd className="text-sm text-muted">{product.status}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-6 text-accent">
            <Link href="/insights/glossary">AI infrastructure glossary</Link>
            <Link href="/insights/infrastructure-assurance">Compare assurance, monitoring and audits</Link>
          </div>
        </section>

        {/* Clean CTA */}
        <div className="p-8 sm:p-10 rounded-card bg-surface    border border-line flex flex-col sm:flex-row items-center justify-between gap-6 ">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="type-card text-ink">
              Partner with Tesseracton
            </h3>
            <p className="text-sm sm:text-sm text-muted max-w-xl">
              Connect with our team to explore sovereign datacenter attestation, confidential infrastructure pilots, or enterprise deployment.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="control control-primary px-6 py-3  font-semibold transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
