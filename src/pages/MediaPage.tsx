import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import {
  Search,
  Filter,
  ArrowUpRight,
  Calendar,
  BookOpen,
  Mic,
  FileText,
  Radio,
  ExternalLink
} from 'lucide-react';
import { MediaPublication } from '../types';

export const MediaPage: React.FC = () => {
  const { publications } = useCMS();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedPub, setSelectedPub] = useState<MediaPublication | null>(null);

  const types = ['all', 'Article', 'Policy Brief', 'Speech', 'Interview'];

  const filtered = publications.filter(pub => {
    const matchesSearch = pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pub.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pub.publisher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || pub.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Speech': return <Mic className="w-3.5 h-3.5 text-forest-800" />;
      case 'Policy Brief': return <FileText className="w-3.5 h-3.5 text-forest-800" />;
      case 'Interview': return <Radio className="w-3.5 h-3.5 text-forest-800" />;
      default: return <BookOpen className="w-3.5 h-3.5 text-forest-800" />;
    }
  };

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Dispatches & Commentary"
          title="Media, Speeches & Policy Briefs"
          subtitle="Documented contributions to multilateral loss and damage financing, intergenerational climate justice, and geospatial adaptation policies."
        />

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4 border-b border-ivory-300">
          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-charcoal-400" />
            <input
              type="text"
              placeholder="Search publications, topics, summits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-ivory-300 text-xs text-charcoal-800 focus:outline-none focus:border-forest-700 shadow-sm"
            />
          </div>

          {/* Type filter tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                  typeFilter === t
                    ? 'bg-forest-800 text-ivory-100 shadow-sm'
                    : 'bg-white text-charcoal-700 hover:bg-ivory-100 border border-ivory-300'
                }`}
              >
                {t === 'all' ? 'All Types' : t}
              </button>
            ))}
          </div>
        </div>

        {/* Publications Grid with Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(pub => (
            <div
              key={pub.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedPub(pub)}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedPub(pub);
                }
              }}
              className="bg-white rounded-3xl overflow-hidden border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Media Image Banner */}
                <div className="aspect-[16/10] overflow-hidden relative bg-forest-950">
                  <img
                    src={pub.coverImage || undefined}
                    alt={pub.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-forest-900/90 text-gold-300 text-[10px] backdrop-blur-sm border border-forest-700">
                    {getTypeIcon(pub.type)}
                    <span>{pub.type}</span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-charcoal-500 font-mono">
                    <span>{pub.date}</span>
                    <span className="truncate max-w-[120px]">{pub.publisher}</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-forest-900 leading-snug group-hover:text-forest-700 transition-colors">
                    {pub.title}
                  </h3>

                  <p className="text-xs text-charcoal-600 line-clamp-3 leading-relaxed">
                    {pub.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {pub.tags.slice(0, 2).map((tag, i) => (
                      <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-ivory-100 text-charcoal-600 border border-ivory-200">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-ivory-200 flex items-center justify-between text-xs font-semibold text-forest-800">
                  <span>Read Document</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Publication View */}
        {selectedPub && (
          <Modal
            isOpen={!!selectedPub}
            onClose={() => setSelectedPub(null)}
            title={selectedPub.title}
            badge={selectedPub.type}
          >
            <div className="space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-forest-950">
                <img
                  src={selectedPub.coverImage || undefined}
                  alt={selectedPub.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 p-4 bg-ivory-100 rounded-xl text-xs">
                <div>
                  <span className="text-charcoal-500 block">Publisher / Forum</span>
                  <span className="font-bold text-forest-900">{selectedPub.publisher}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Publication Date</span>
                  <span className="font-bold text-forest-900">{selectedPub.date}</span>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Executive Summary & Excerpt</h4>
                <p className="text-sm leading-relaxed text-charcoal-700">{selectedPub.excerpt}</p>
              </div>

              <div className="p-4 bg-sage-50 border border-sage-200 rounded-xl">
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  This dispatch reflects statements and policy analyses authored by Imran Hossain as part of his multilateral climate delegation work.
                </p>
              </div>

              {/^https?:\/\//i.test(selectedPub.url) && (
                <a
                  href={selectedPub.url}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold hover:bg-forest-900 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Access Original Source</span>
                </a>
              )}
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
};
