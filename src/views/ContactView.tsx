import React, { useState } from 'react';
import {
  Mail,
  User,
  Building,
  FileText,
  ArrowRight,
  Check
} from 'lucide-react';
import { sendWebsiteForm } from '../lib/web3forms';

interface ContactViewProps {
  onOpenPilotModal: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onOpenPilotModal }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  // Honeypot: hidden from people, so any value means an automated submission.
  const [botcheck, setBotcheck] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setError('');
    if (botcheck) {
      setSubmitted(true);
      return;
    }
    setSending(true);
    try {
      await sendWebsiteForm(`Website inquiry from ${formData.company}`, {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        company: formData.company,
        message: formData.description,
      });
      setSubmitted(true);
    } catch {
      setError('Your inquiry could not be sent. Check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="relative pt-24 pb-20 overflow-hidden">
      {/* Background illumination */}



      <div className="page-container relative z-10">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center pt-8 pb-12 space-y-4">
          <div className="eyebrow text-left">
            <Mail className="w-4 h-4 text-accent" />
            <span className=" text-xs font-mono  font-semibold text-accent">
              Direct Contact
            </span>
          </div>

          <h1 className="type-display text-ink">
            Connect with Our{' '}
            <span className="text-ink text-ink">
              Experts
            </span>
          </h1>

          <p className="text-base text-secondary leading-relaxed">
            Whether evaluating TAG for continuous compliance or deploying Aegis AI OS on sovereign GPU clusters, our cryptographic solutions team is ready to assist.
          </p>
        </div>

        {/* Engineering Inquiry Form */}
        <div id="inquiry-form" data-clarity-mask="true" className="max-w-2xl mx-auto my-8">
          <div className="rounded-card bg-surface border border-line p-6 sm:p-10  relative">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-md bg-raised text-success mx-auto flex items-center justify-center border border-line">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="type-card text-ink">Inquiry Dispatched Successfully</h3>
                <p className="text-sm sm:text-sm text-secondary max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-ink">{formData.firstName}</strong>. We have routed your request for <strong className="text-ink">{formData.company}</strong> to our primary systems architect.
                </p>
                <div className="p-3 bg-inset rounded-card border border-line text-xs font-mono text-success inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-md bg-success " />
                  <span>Response SLA: &lt; 4 Hours</span>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        company: '',
                        description: '',
                      });
                    }}
                    className="control text-accent hover:text-accent underline cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-line pb-4 mb-4">
                  <h3 className="type-card text-ink">Inquiry Form</h3>
                  <p className="text-sm text-muted">Fill in the specifications below for a direct technical consultation.</p>
                </div>

                {/* First & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-accent" />
                      <span>First Name</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="field w-full px-4 py-3 border placeholder-muted transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-accent" />
                      <span>Last Name</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="field w-full px-4 py-3 border placeholder-muted transition-colors"
                    />
                  </div>
                </div>

                {/* Work Email */}
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-accent" />
                    <span>Work Email</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="field w-full px-4 py-3 border placeholder-muted transition-colors"
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-accent" />
                    <span>Company / Organization Name</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="field w-full px-4 py-3 border placeholder-muted transition-colors"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-accent" />
                    <span>Description & Technical Requirements</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="field w-full px-4 py-3 border placeholder-muted transition-colors resize-none"
                  />
                </div>

                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={botcheck}
                  onChange={(e) => setBotcheck(e.target.value)}
                  className="hidden"
                />

                {error && (
                  <p role="alert" className="text-sm text-danger">{error}</p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={sending}
                    aria-busy={sending}
                    className="control control-primary w-full py-4 px-4  font-semibold transition-colors flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>{sending ? 'Sending…' : 'Submit Inquiry'}</span>
                    <ArrowRight className="w-4 h-4  transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
