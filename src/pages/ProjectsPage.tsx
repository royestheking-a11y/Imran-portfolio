import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import {
  MapPin,
  Clock,
  Users,
  CheckCircle2,
  ArrowUpRight,
  Filter,
  Check
} from 'lucide-react';
import { Project } from '../types';

export const ProjectsPage: React.FC = () => {
  const { projects } = useCMS();
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);

  const allTags = ['all', 'Climate Adaptation', 'Circular Economy', 'Plastic Pollution', 'Environmental Education'];

  const filtered = projects.filter(p => {
    if (tagFilter === 'all') return true;
    return p.tags.includes(tagFilter);
  });

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          badge="Impact Initiatives"
          title="Field projects & climate interventions"
          subtitle="Measurable case studies from coastal embankments to urban waterways, delivering verified ecological and socio-economic outcomes."
        />

        {/* Filter */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-ivory-300">
          <div className="flex items-center gap-2 text-xs font-bold text-charcoal-500 uppercase tracking-wider mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Domain:</span>
          </div>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setTagFilter(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                tagFilter === tag
                  ? 'bg-forest-800 text-ivory-100 shadow-sm'
                  : 'bg-white text-charcoal-700 hover:bg-ivory-100 border border-ivory-300'
              }`}
            >
              {tag === 'all' ? 'All Projects' : tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(proj => (
            <div
              key={proj.id}
              onClick={() => setSelectedProj(proj)}
              className="bg-white rounded-3xl overflow-hidden border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={proj.coverImage}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 right-3 bg-forest-900/90 text-ivory-100 text-xs font-semibold px-2.5 py-1 rounded backdrop-blur-sm border border-forest-700">
                    {proj.status}
                  </span>
                </div>

                <div className="p-6 md:p-7 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((t, idx) => (
                      <span key={idx} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-sage-200/80 text-forest-900">
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-forest-900 leading-snug group-hover:text-forest-700 transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-charcoal-600 line-clamp-3 leading-relaxed">
                    {proj.objective}
                  </p>

                  <div className="bg-ivory-100 p-4 rounded-xl space-y-2 text-xs border border-ivory-300">
                    <div className="flex items-center justify-between">
                      <span className="text-charcoal-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        Location:
                      </span>
                      <span className="font-semibold text-forest-900">{proj.location}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-charcoal-500 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        Beneficiaries:
                      </span>
                      <span className="font-bold text-forest-900">{proj.beneficiaries}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 md:px-7 py-4 bg-ivory-100 border-t border-ivory-300 flex items-center justify-between text-xs text-forest-900 font-semibold">
                <span>View Full Case Study & Results</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Modal for full case study */}
        {selectedProj && (
          <Modal
            isOpen={!!selectedProj}
            onClose={() => setSelectedProj(null)}
            title={selectedProj.title}
            badge={selectedProj.status}
          >
            <div className="space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden">
                <img
                  src={selectedProj.coverImage}
                  alt={selectedProj.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-ivory-100 rounded-xl text-xs">
                <div>
                  <span className="text-charcoal-500 block">Role</span>
                  <span className="font-bold text-forest-900">{selectedProj.role}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Timeframe</span>
                  <span className="font-bold text-forest-900">{selectedProj.timeframe}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Location</span>
                  <span className="font-bold text-forest-900">{selectedProj.location}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Beneficiaries</span>
                  <span className="font-bold text-forest-900">{selectedProj.beneficiaries}</span>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Project Objective</h4>
                <p className="text-sm leading-relaxed text-charcoal-700">{selectedProj.objective}</p>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-3">Verified Results & Ecological Outcomes</h4>
                <ul className="space-y-2.5">
                  {selectedProj.outcomes.map((o, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Collaborating Partners</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProj.partners.map((p, i) => (
                    <span key={i} className="px-3 py-1 rounded-md text-xs bg-sage-100 text-forest-900 font-medium">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Modal>
        )}

      </div>
    </div>
  );
};
