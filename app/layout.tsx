import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { getSiteUrl } from '@/lib/siteUrl';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const title = 'Tesseracton - Regulated Compute & Infrastructure Compliance';
const description = 'Continuous cryptographic verification, hardware attestation, and policy compliance for regulated AI infrastructure and confidential compute.';
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title,
  description,
  applicationName: 'Tesseracton',
  alternates: { canonical: '/' },
  keywords: ['regulated compute', 'hardware attestation', 'AI infrastructure compliance', 'confidential compute', 'cryptographic verification'],
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Tesseracton',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07090e',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${sans.variable} ${mono.variable} bg-[#07090e] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white overflow-x-hidden font-sans`}>
        {children}
      </body>
    </html>
  );
}
