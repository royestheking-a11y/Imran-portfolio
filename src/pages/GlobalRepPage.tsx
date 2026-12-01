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
  Search,
  Users,
  Compass,
  FileText
} from 'lucide-react';
import { GlobalEngagement, GlobalCategory } from '../types';

export const GlobalRepPage: React.FC = () => {
  const { engagements } = useCMS();
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedEng, setSelectedEng] = useState<GlobalEngagement | null>(null);

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Post Types' },
    { id: 'UN Conference', label: 'UN Conferences' },
    { id: 'Bilateral & Ministerial', label: 'Bilateral & Ministerial' },
    { id: 'Speaking & Keynote', label: 'Speaking & Keynotes' },
    { id: 'Fellowship & Delegation', label: 'Fellowships & Delegations' },
    { id: 'Media & Interview', label: 'Media & Press Interviews' }
  ];

  const years = ['all', ...Array.from(new Set(engagements.map(e => e.year.toString()))).sort((a, b) => Number(b) - Number(a))];

  const filtered = engagements.filter(eng => {
    const matchesCat = selectedCat === 'all' || eng.category === selectedCat;
    const matchesYear = selectedYear === 'all' || eng.year.toString() === selectedYear;
    const matchesSearch =
      eng.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eng.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eng.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (eng.officialNarrative && eng.officialNarrative.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesYear && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Multilateral Portfolios"
          title="Global Climate Representation & Delegations"
          subtitle="Documenting 27 international delegations, United Nations summits, bilateral head-of-state meetings, and keynote addresses representing Bangladesh and the Global South."
        />

        {/* Filter & Search Bar */}
        <div className="bg-white p-5 rounded-3xl border border-ivory-300 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-charcoal-400" />
              <input
                type="text"
                placeholder="Search UN conferences, summits, speeches, ministers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-700 shadow-sm"
              />
            </div>

            {/* Year Selector */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-xs font-bold text-charcoal-500 uppercase tracking-wider">Year:</span>
              <div className="flex flex-wrap gap-1.5">
                {years.map(yr => (
                  <button
                    key={yr}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedYear(yr)}
                    onKeyDown={event => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelectedYear(yr);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedYear === yr
                        ? 'bg-forest-800 text-ivory-100'
                        : 'bg-ivory-100 text-charcoal-700 hover:bg-ivory-200 border border-ivory-300'
                    }`}
                  >
                    {yr === 'all' ? 'All' : yr}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Post Type / Category Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-ivory-200">
            {categories.map(cat => {
              const count = cat.id === 'all'
                ? engagements.length
                : engagements.filter(e => e.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    selectedCat === cat.id
                      ? 'bg-forest-800 text-ivory-100 shadow-sm'
                      : 'bg-ivory-100 text-charcoal-700 hover:bg-ivory-200 border border-ivory-300'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    selectedCat === cat.id ? 'bg-forest-900 text-gold-300' : 'bg-charcoal-200 text-charcoal-700'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-charcoal-600 px-1 font-mono">
          <span>Showing {filtered.length} of {engagements.length} global posts</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-forest-800 underline font-semibold"
            >
              Clear search filter
            </button>
          )}
        </div>

        {/* Engagements Grid with Rich Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(eng => (
            <div
              key={eng.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedEng(eng)}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedEng(eng);
                }
              }}
              className="bg-white rounded-3xl overflow-hidden border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden relative bg-forest-950">
                  {eng.image && <img
                    loading="lazy"
                    src={eng.image}
                    alt={eng.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />}
                  <div className="absolute top-3 left-3 bg-forest-900/90 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-bold text-gold-300 border border-gold-400/20">
                    {eng.badge}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] text-white flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3 text-gold-400" />
                    <span>{eng.dates || eng.year}</span>
                  </div>
                </div>

                <div className="p-6 md:p-7 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-charcoal-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-forest-800" />
                      {eng.location}
                    </span>
                    <span className="font-semibold px-2 py-0.5 rounded bg-sage-100 text-forest-900 text-[10px] uppercase">
                      {eng.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-forest-900 leading-snug group-hover:text-forest-700 transition-colors">
                    {eng.title}
                  </h3>

                  <p className="text-xs text-charcoal-700 line-clamp-3 leading-relaxed">
                    {eng.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 md:px-7 py-4 bg-ivory-100 border-t border-ivory-300 flex items-center justify-between text-xs text-forest-900 font-semibold">
                <span>View Full Record & Narrative</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Detailed Post View */}
        {selectedEng && (
          <Modal
            isOpen={!!selectedEng}
            onClose={() => setSelectedEng(null)}
            title={selectedEng.title}
            badge={selectedEng.badge}
          >
            <div className="space-y-6">
              {selectedEng.image && <div className="aspect-[16/9] rounded-xl overflow-hidden bg-forest-950">
                <img
                  src={selectedEng.image}
                  alt={selectedEng.title}
                  className="w-full h-full object-cover"
                />
              </div>}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-ivory-100 rounded-xl text-xs">
                <div>
                  <span className="text-charcoal-500 block">Category</span>
                  <span className="font-bold text-forest-900">{selectedEng.category}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Forum</span>
                  <span className="font-bold text-forest-900">{selectedEng.forum}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Location</span>
                  <span className="font-bold text-forest-900">{selectedEng.location}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Role</span>
                  <span className="font-bold text-forest-900">{selectedEng.role}</span>
                </div>
              </div>

              {selectedEng.officialNarrative ? (
                <div>
                  <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Official Statement & Narrative</h4>
                  <div className="text-sm leading-relaxed text-charcoal-700 space-y-3 whitespace-pre-line p-4 bg-ivory-50 rounded-xl border border-ivory-200">
                    {selectedEng.officialNarrative}
                  </div>
                </div>
              ) : (
                <div>
                  <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Executive Summary</h4>
                  <p className="text-sm leading-relaxed text-charcoal-700">{selectedEng.summary}</p>
                </div>
              )}

              {selectedEng.highlights && selectedEng.highlights.length > 0 && (
                <div>
                  <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Key Highlights & Outcomes</h4>
                  <ul className="space-y-2">
                    {selectedEng.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-charcoal-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
};
