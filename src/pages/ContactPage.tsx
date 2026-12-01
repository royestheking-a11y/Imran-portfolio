import React from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { profile, settings } = useCMS();
  const email = settings.contactEmail || profile.email;

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Direct Inquiries"
          title={profile.contactHeadline || "Connect & collaborate"}
          subtitle={profile.contactIntro || "Inquire regarding keynote addresses, international climate delegations, research partnerships, and youth leadership training."}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {settings.enablePublicInquiries && <section className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl border border-ivory-300 shadow-sm space-y-5">
            <h2 className="font-serif text-3xl text-forest-900">Tell me what you’re working on</h2>
            <p className="text-charcoal-600">For speaking, research, media, or partnerships, email a short overview and include any relevant dates.</p>
            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-semibold text-white hover:bg-forest-900">
              Email {profile.name.split(" ")[0]} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="text-sm text-charcoal-600">Opens your email app. You can also copy the address from Direct Channels.</p>
          </section>}

          {/* Right Column: Direct Channels & Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-forest-900 text-ivory-100 p-8 rounded-3xl border border-forest-800 space-y-6">
              <h2 className="font-serif text-2xl font-bold text-white">
                Direct Channels
              </h2>

              <div className="space-y-4 text-xs text-sage-200">
                {settings.enablePublicInquiries && <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-charcoal-400 block font-semibold uppercase">Official Secretariat Email</span>
                    <a href={`mailto:${email}`} className="text-sm font-medium text-white hover:underline">
                      {email}
                    </a>
                  </div>
                </div>}

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-charcoal-400 block font-semibold uppercase">Geographical Base</span>
                    <span className="text-sm font-medium text-white">{profile.location}</span>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-ivory-300 space-y-3">
              <h2 className="font-serif text-lg font-bold text-forest-900">
                Speaking & Keynote Engagements
              </h2>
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
