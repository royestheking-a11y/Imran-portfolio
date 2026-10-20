import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import {
  Globe,
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  Filter,
  Users,
  Compass
} from 'lucide-react';
import { GlobalEngagement } from '../types';

export const GlobalRepPage: React.FC = () => {
  const { engagements } = useCMS();
  const [filterYear, setFilterYear] = useState<string>('all');
  const [selectedEng, setSelectedEng] = useState<GlobalEngagement | null>(null);

  const years = ['all', ...Array.from(new Set(engagements.map(e => e.year.toString())))];

  const filtered = engagements.filter(e => {
    if (filterYear === 'all') return true;
    return e.year.toString() === filterYear;
  });

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          badge="International Summits & Treaties"
          title="Multilateral representation & climate diplomacy"
          subtitle="Amplifying delta resilience, loss and damage financing, and intergenerational equity across the highest United Nations climate negotiating rooms."
        />

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-ivory-300">
          <div className="flex items-center gap-2 text-xs font-bold text-charcoal-500 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter By Year:</span>
          </div>
          {years.map(yr => (
            <button
              key={yr}
              onClick={() => setFilterYear(yr)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                filterYear === yr
                  ? 'bg-forest-800 text-ivory-100 shadow-sm'
                  : 'bg-white text-charcoal-700 hover:bg-ivory-100 border border-ivory-300'
              }`}
            >
              {yr === 'all' ? 'All Engagements' : yr}
            </button>
          ))}
        </div>

        {/* Engagements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map(eng => (
            <div
              key={eng.id}
              onClick={() => setSelectedEng(eng)}
              className="bg-white rounded-3xl overflow-hidden border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={eng.image}
                    alt={eng.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-forest-900/90 backdrop-blur-sm px-3 py-1 rounded-md text-xs font-bold text-gold-300 border border-gold-400/30">
                    {eng.badge}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-md text-xs text-white flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-gold-400" />
                    <span>{eng.dates}</span>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-charcoal-500">
                    <MapPin className="w-3.5 h-3.5 text-forest-800" />
                    <span>{eng.location}</span>
                    <span>•</span>
                    <span className="font-semibold text-forest-900">{eng.role}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-forest-900 leading-snug group-hover:text-forest-700 transition-colors">
                    {eng.title}
                  </h3>

                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    {eng.summary}
                  </p>

                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block">
                      Negotiation & Speaking Highlights:
                    </span>
                    {eng.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-charcoal-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 md:px-8 py-4 bg-ivory-100 border-t border-ivory-300 flex items-center justify-between text-xs text-forest-900 font-semibold">
                <span>Explore Full Delegation Report</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Modal for detail view */}
        {selectedEng && (
          <Modal
            isOpen={!!selectedEng}
            onClose={() => setSelectedEng(null)}
            title={selectedEng.title}
            badge={selectedEng.badge}
          >
            <div className="space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden">
                <img
                  src={selectedEng.image}
                  alt={selectedEng.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-ivory-100 rounded-xl text-xs">
                <div>
                  <span className="text-charcoal-500 block">Forum</span>
                  <span className="font-bold text-forest-900">{selectedEng.forum}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Dates</span>
                  <span className="font-bold text-forest-900">{selectedEng.dates}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Location</span>
                  <span className="font-bold text-forest-900">{selectedEng.location}</span>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Delegation Summary</h4>
                <p className="text-sm leading-relaxed text-charcoal-700">{selectedEng.summary}</p>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-3">Key Highlights & Interventions</h4>
                <ul className="space-y-2.5">
                  {selectedEng.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
};
