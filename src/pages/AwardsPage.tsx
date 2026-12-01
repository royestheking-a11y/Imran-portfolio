import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import {
  Award as AwardIcon,
  Calendar,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { Award } from '../types';

export const AwardsPage: React.FC = () => {
  const { awards } = useCMS();
  const [selectedAward, setSelectedAward] = useState<Award | null>(null);

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Distinctions & Fellowships"
          title="Awards & global recognitions"
          subtitle="Honors acknowledging pioneering environmental innovation, youth mobilization across Bangladesh, and multilateral climate leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {awards.map(award => (
            <div
              key={award.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedAward(award)}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedAward(award);
                }
              }}
              className="bg-white rounded-3xl p-7 border border-ivory-300 hover:border-gold-500 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold-100 flex items-center justify-center text-gold-600 border border-gold-200">
                    <AwardIcon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs font-bold text-gold-700 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
                    {award.year}
                  </span>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
                  {award.issuer}
                </span>

                <h3 className="font-serif text-2xl font-bold text-forest-900 mb-3 leading-snug group-hover:text-forest-700 transition-colors">
                  {award.title}
                </h3>

                <p className="text-sm text-charcoal-600 leading-relaxed mb-4">
                  {award.description}
                </p>
              </div>

              <div className="pt-4 border-t border-ivory-200 flex items-center justify-between text-xs text-forest-800 font-semibold">
                <span className="text-gold-700 bg-gold-50 px-2.5 py-1 rounded-md border border-gold-200 font-medium">
                  {award.badgeText}
                </span>
                <span className="flex items-center gap-1 group-hover:underline">
                  Merit Criteria <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Award Details */}
        {selectedAward && (
          <Modal
            isOpen={!!selectedAward}
            onClose={() => setSelectedAward(null)}
            title={selectedAward.title}
            badge={selectedAward.badgeText}
          >
            <div className="space-y-6">
              <div className="p-4 bg-gold-50 border border-gold-200 rounded-xl text-xs space-y-1">
                <span className="text-charcoal-500 block">Conferred by:</span>
                <span className="font-bold text-forest-900 text-sm">{selectedAward.issuer} ({selectedAward.year})</span>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Award Overview</h4>
                <p className="text-sm leading-relaxed text-charcoal-700">{selectedAward.description}</p>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Selection & Evaluation Criteria</h4>
                <p className="text-sm leading-relaxed text-charcoal-700">{selectedAward.selectionCriteria}</p>
              </div>

              {selectedAward.verificationUrl && (
                <div className="pt-2">
                  <a
                    href={selectedAward.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800 hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Official Award Verification Dossier</span>
                  </a>
                </div>
              )}
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
};
