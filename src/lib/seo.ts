import { companyDescription } from '../data/company';
import type { Metadata } from 'next';
import type { NavigationTab } from '../types';
import { routes } from './routes';

// Set SITE_URL to the public origin before building for deployment.
export const siteUrl = new URL(process.env.SITE_URL || 'https://tesseracton.com');
export function canonicalUrl(page: NavigationTab) {
  return new URL(page === 'home' ? '/' : routes[page] + '/', siteUrl).href;
}

export const pageDetails = {
  'home': {
    title: 'AI Infrastructure Assurance | Tesseracton',
    description: companyDescription,
    keywords: ['AI infrastructure assurance', 'regulated compute'],
  },
  'products': {
    title: 'AI Infrastructure Products',
    description: 'Explore Tesseracton’s AI infrastructure portfolio, from host deployment and GPU inventory to hardware attestation and AI execution governance.',
    keywords: ['AI infrastructure products', 'GPU inventory'],
  },
  'aegis-os': {
    title: 'Aegis AI OS for AI Infrastructure',
    description: 'Explore the Aegis AI OS architecture for immutable AI infrastructure with NVIDIA CUDA, AMD ROCm, Kubernetes and Slurm.',
    keywords: ['Aegis AI OS', 'immutable operating system'],
  },
  'tag': {
    title: 'TAG Hardware Attestation for Regulated Compute',
    description: 'Explore how Tesseracton Assurance Grid (TAG) verifies hardware identity, location and configuration to create tamper-evident records for regulated compute.',
    keywords: ['Tesseracton Assurance Grid', 'hardware attestation'],
  },
  'infrastructure-intelligence': {
    title: 'AI Infrastructure Intelligence Platform',
    description: 'Review the AI Infrastructure Intelligence Platform specification for GPU inventory, firmware monitoring, configuration drift and lifecycle risk.',
    keywords: ['AI infrastructure intelligence', 'configuration drift'],
  },
  'ai-trust-fabric': {
    title: 'TAG AI Trust Fabric for AI Governance',
    description: 'Explore the TAG AI Trust Fabric concept for connecting verified compute to approved models, datasets, identities and AI execution policies.',
    keywords: ['TAG AI Trust Fabric', 'AI execution governance'],
  },
  'solutions': {
    title: 'AI Supply Chain Assurance Solutions',
    description: 'Explore compute assurance for organisations that export, operate, finance or govern advanced GPUs and AI infrastructure.',
    keywords: ['AI supply chain assurance', 'GPU governance'],
  },
  'services': {
    title: 'AI Infrastructure Engineering Services',
    description: 'Explore Tesseracton engineering services for air-gapped AI deployments, custom PCR baseline audits and infrastructure compliance.',
    keywords: ['AI infrastructure services', 'PCR baseline audits'],
  },
  'company': {
    title: 'About Tesseracton | AI Infrastructure Assurance',
    description: 'Learn about Tesseracton’s work on hardware attestation, sovereign AI infrastructure and verifiable evidence for regulated compute.',
    keywords: ['Tesseracton', 'sovereign AI infrastructure'],
  },
  'contact': {
    title: 'Contact Tesseracton | Briefings and Pilots',
    description: 'Contact Tesseracton to request an executive briefing, discuss a GPU fleet evaluation or define a pilot for regulated AI infrastructure.',
    keywords: ['contact Tesseracton', 'GPU fleet evaluation'],
  },
  glossary: {
    title: 'AI Infrastructure Glossary',
    description: 'Learn how GPU inventory, configuration drift, remote attestation and execution policies fit together in AI infrastructure.',
    keywords: ['AI infrastructure glossary', 'hardware attestation'],
  },
  comparison: {
    title: 'Infrastructure Assurance vs Monitoring vs Audits',
    description: 'Compare infrastructure assurance, monitoring and traditional audits using a GPU firmware change to see what each approach can establish.',
    keywords: ['infrastructure assurance', 'GPU monitoring', 'traditional audits'],
  },
  'insights': {
    title: 'AI Compute Regulation and Export Controls',
    description: 'Read official sources on GPU export controls, remote access to advanced semiconductors and accountability for regulated AI infrastructure.',
    keywords: ['GPU export controls', 'AI compute regulation'],
  },
} satisfies Record<NavigationTab, { title: string; description: string; keywords: string[] }>;

export function pageMetadata(page: NavigationTab): Metadata {
  const { title, description, keywords } = pageDetails[page];
  return contentMetadata(title, description, keywords, canonicalUrl(page));
}

export function contentMetadata(title: string, description: string, keywords: string[], url: string): Metadata {
  const socialTitle = title.includes('Tesseracton') ? title : `${title} | Tesseracton`;
  return {
    title: { absolute: socialTitle },
    keywords,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: 'Tesseracton',
      type: 'website',
      locale: 'en_US',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Tesseracton — Sovereign & Regulated AI' }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: ['/opengraph-image'] },
  };
}
