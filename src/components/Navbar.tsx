import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenPilotModal: () => void;
  onOpenLiveDashboard: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPilotModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07090e]/90 border-b border-slate-800/80 backdrop-blur-xl py-3.5 shadow-2xl shadow-slate-950/60'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo"
        >
          <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-sky-500 p-0.5 shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all">
            <div className="w-full h-full bg-[#090d18] rounded-[10px] flex items-center justify-center">
              {/* Tesseract 4D Geometric Icon */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" strokeLinejoin="round" />
                <path d="M2 17L12 22L22 17" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" strokeLinejoin="round" />
                <rect x="8" y="8" width="8" height="8" rx="1.5" className="fill-indigo-500/30 stroke-indigo-400" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white font-sans">Tesseracton</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm text-slate-300 font-medium">
          <button
            onClick={() => scrollToSection('features-section')}
            className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/50 transition-colors"
          >
            Product Features
          </button>
          <button
            onClick={() => scrollToSection('evidence-flow-section')}
            className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/50 transition-colors"
          >
            Evidence Chain
          </button>
          <button
            onClick={() => scrollToSection('scenarios-section')}
            className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/50 transition-colors"
          >
            Infrastructure Drift
          </button>
          <button
            onClick={() => scrollToSection('services-section')}
            className="px-3.5 py-2 rounded-lg hover:text-white hover:bg-slate-800/50 transition-colors"
          >
            Professional Services
          </button>
        </div>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenPilotModal}
            className="px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 border border-indigo-400/40 rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 group"
          >
            <span>Request a Pilot</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenPilotModal}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg"
          >
            Pilot
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#090d18] px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => scrollToSection('features-section')}
              className="text-left px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg text-sm"
            >
              Product Features
            </button>
            <button
              onClick={() => scrollToSection('evidence-flow-section')}
              className="text-left px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg text-sm"
            >
              Evidence Chain
            </button>
            <button
              onClick={() => scrollToSection('scenarios-section')}
              className="text-left px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg text-sm"
            >
              Infrastructure Drift
            </button>
            <button
              onClick={() => scrollToSection('services-section')}
              className="text-left px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg text-sm"
            >
              Professional Services
            </button>
          </div>
          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPilotModal();
              }}
              className="w-full py-2.5 text-center text-xs font-semibold text-white bg-indigo-600 rounded-lg"
            >
              Request a Pilot
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
