import React, { useState } from 'react';
import { X, CheckCircle2, Shield, ArrowRight } from 'lucide-react';

interface PilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PilotModal: React.FC<PilotModalProps> = ({ isOpen, onClose }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#090d18] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Request Enterprise Pilot</h3>
              <p className="text-xs text-slate-400">Deploy continuous hardware attestation on your AI clusters in &lt; 48 hours.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">Pilot Application Received</h4>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you, {firstName}. A Tesseracton confidential compute solutions architect will reach out to <strong className="text-sky-300">{email}</strong> about your pilot request.
              </p>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left font-mono text-xs text-slate-300 max-w-md mx-auto space-y-1">
                <div>Name: <span className="text-indigo-400">{firstName} {lastName}</span></div>
                <div>Company: <span className="text-sky-400">{company}</span></div>
                <div>Location: <span className="text-emerald-400">{location}</span></div>
              </div>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pilot-first-name" className="block text-slate-300 font-semibold mb-1.5">First Name</label>
                  <input id="pilot-first-name" name="firstName" type="text" required autoComplete="given-name" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 placeholder-slate-500 focus:border-indigo-500" />
                </div>
                <div>
                  <label htmlFor="pilot-last-name" className="block text-slate-300 font-semibold mb-1.5">Last Name</label>
                  <input id="pilot-last-name" name="lastName" type="text" required autoComplete="family-name" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 placeholder-slate-500 focus:border-indigo-500" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pilot-email" className="block text-slate-300 font-semibold mb-1.5">Email</label>
                  <input
                    id="pilot-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="architect@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 placeholder-slate-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label htmlFor="pilot-company" className="block text-slate-300 font-semibold mb-1.5">Company Name</label>
                  <input
                    id="pilot-company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Your company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 placeholder-slate-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pilot-location" className="block text-slate-300 font-semibold mb-1.5">Location</label>
                <input id="pilot-location" name="location" type="text" required autoComplete="country-name" placeholder="City, Country" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 placeholder-slate-500 focus:border-indigo-500" />
              </div>

              <div>
                <label htmlFor="pilot-description" className="block text-slate-300 font-semibold mb-1.5">Description</label>
                <textarea id="pilot-description" name="description" required rows={5} placeholder="Tell us about your infrastructure, compliance requirements, and pilot goals." value={description} onChange={(e) => setDescription(e.target.value)} className="w-full resize-y bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-slate-200 placeholder-slate-500 focus:border-indigo-500" />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  <span>Submit Pilot Request</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
