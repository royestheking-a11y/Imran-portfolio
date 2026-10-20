import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';
import { ContactInquiry } from '../types';

export const ContactPage: React.FC = () => {
  const { profile, submitInquiry } = useCMS();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    category: 'Speaking Keynote' as ContactInquiry['category'],
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const categories: ContactInquiry['category'][] = [
    'Speaking Keynote',
    'Policy Advisory',
    'Youth Programme',
    'Partnership & Research',
    'Media & Press'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete all required fields (Name, Email, Message).');
      return;
    }

    // Basic email format check
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }

    setErrorMsg('');
    submitInquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      organization: formData.organization.trim() || 'Independent / Not specified',
      category: formData.category,
      subject: formData.subject.trim() || `${formData.category} Inquiry`,
      message: formData.message.trim()
    });

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          badge="Direct Inquiries"
          title="Connect & collaborate"
          subtitle="Inquire regarding keynote addresses, international climate delegations, research partnerships, and youth leadership training."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl border border-ivory-300 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-forest-900">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="text-sm text-charcoal-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. Your communication has been securely logged to Imran Hossain’s coordination inbox. Expect a response within 48 to 72 business hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        organization: '',
                        category: 'Speaking Keynote',
                        subject: '',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold hover:bg-forest-900 transition-colors"
                  >
                    Send Another Dispatch
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-2">
                    Inquiry Category *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {categories.map(cat => (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setFormData({ ...formData, category: cat })}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all ${
                          formData.category === cat
                            ? 'bg-forest-800 text-ivory-100 shadow-sm'
                            : 'bg-ivory-100 text-charcoal-700 border border-ivory-300 hover:bg-ivory-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Eleanor Vance"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-700 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. name@organization.org"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-700 shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Organization / Agency
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. United Nations University / NGO"
                      value={formData.organization}
                      onChange={e => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-700 shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. COP29 Panel Invitation"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-700 shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Proposal or Dispatch Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Please specify objectives, event dates, geographical scope, or proposed collaboration details..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-700 shadow-sm leading-relaxed"
                  ></textarea>
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-xs border border-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-forest-800 text-ivory-100 font-semibold text-sm hover:bg-forest-900 shadow-md hover:shadow-elevated transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-gold-400" />
                  <span>Transmit Collaboration Dispatch</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Channels & Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-forest-900 text-ivory-100 p-8 rounded-3xl border border-forest-800 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-white">
                Direct Channels
              </h3>

              <div className="space-y-4 text-xs text-sage-200">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-charcoal-400 block font-semibold uppercase">Official Secretariat Email</span>
                    <a href={`mailto:${profile.email}`} className="text-sm font-medium text-white hover:underline">
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-charcoal-400 block font-semibold uppercase">Geographical Base</span>
                    <span className="text-sm font-medium text-white">Dhaka, Bangladesh · Global Travel Available</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-charcoal-400 block font-semibold uppercase">Turnaround Time</span>
                    <span className="text-sm font-medium text-white">24 to 72 business hours for speaking & policy requests</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-ivory-300 space-y-3">
              <h4 className="font-serif text-lg font-bold text-forest-900">
                Speaking & Keynote Engagements
              </h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                Imran delivers keynote addresses, moderates high-level dialogues, and facilitates youth masterclasses on climate justice, Loss & Damage finance, and nature-based solutions.
              </p>
              <div className="pt-2 text-xs font-semibold text-forest-800">
                <span>Standard technical rider and profile dossier available upon request.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
