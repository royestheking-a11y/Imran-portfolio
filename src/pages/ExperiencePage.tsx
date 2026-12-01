import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import {
  Briefcase,
  MapPin,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Filter,
  ArrowUpRight
} from 'lucide-react';
import { Experience } from '../types';

export const ExperiencePage: React.FC = () => {
  const { experiences } = useCMS();
  const [filter, setFilter] = useState<'all' | 'esn' | 'policy' | 'fellowship' | 'corporate'>('all');
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  const filteredExperiences = experiences.filter(exp => {
    if (filter === 'all') return true;
    return exp.category === filter;
  });

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Professional Track Record"
          title="Career experience & institutional leadership"
          subtitle="A dedicated career leading grassroots environmental movements, advising national policy platforms, and conducting climate research."
        />

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-ivory-300">
          <div className="flex items-center gap-2 text-xs font-bold text-charcoal-500 mr-2 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter By:</span>
          </div>
          {[
            { id: 'all', label: 'All Roles' },
            { id: 'esn', label: 'Environmental Shapers Network' },
            { id: 'fellowship', label: 'Fellowships' },
            { id: 'policy', label: 'Policy & Research' },
            { id: 'corporate', label: 'Programmes & Consultancies' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                filter === tab.id
                  ? 'bg-forest-800 text-ivory-100 shadow-sm'
                  : 'bg-white text-charcoal-700 hover:bg-ivory-100 border border-ivory-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Vertical Career Timeline */}
        <div className="relative border-l-2 border-sage-300/80 ml-4 md:ml-32 space-y-12">
          {filteredExperiences.map((exp, index) => (
            <div key={exp.id} className="relative pl-6 md:pl-10 group">
              {/* Timeline marker */}
              <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                exp.isCurrent
                  ? 'bg-emerald-500 border-white ring-4 ring-emerald-200'
                  : 'bg-forest-800 border-white'
              }`}></div>

              {/* Date pill for desktop */}
              <div className="hidden md:block absolute -left-36 top-1 text-right w-28">
                <span className="font-mono text-xs font-bold text-forest-900 block leading-tight">
                  {exp.period}
                </span>
                {exp.isCurrent && (
                  <span className="inline-block px-2 py-0.5 mt-1 rounded text-[10px] uppercase font-bold bg-emerald-100 text-emerald-800">
                    Active
                  </span>
                )}
              </div>

              {/* Experience Card */}
              <div
                onClick={() => setSelectedExp(exp)}
                className="bg-white p-6 md:p-8 rounded-2xl border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="md:hidden text-xs font-mono font-bold text-forest-800 block mb-1">
                      {exp.period} {exp.isCurrent && '• Current'}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-forest-900 group-hover:text-forest-700 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-charcoal-600 flex items-center gap-2 mt-0.5">
                      <span>{exp.organization}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-normal text-xs text-charcoal-500">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-semibold capitalize bg-ivory-200 text-forest-900 border border-ivory-300">
                    {exp.category}
                  </span>
                </div>

                <p className="text-sm text-charcoal-700 leading-relaxed mb-4">
                  {exp.description}
                </p>

                <div className="space-y-2 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block">
                    Key Outcomes & Responsibilities:
                  </span>
                  {exp.keyOutcomes.slice(0, 2).map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-charcoal-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-ivory-200 flex items-center justify-between text-xs text-forest-800 font-semibold">
                  <span>View Complete Role Details</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Role Detail Modal */}
        {selectedExp && (
          <Modal
            isOpen={!!selectedExp}
            onClose={() => setSelectedExp(null)}
            title={selectedExp.role}
            badge={selectedExp.organization}
          >
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 p-4 bg-ivory-100 rounded-xl text-xs">
                <div>
                  <span className="text-charcoal-500 block">Period</span>
                  <span className="font-bold text-forest-900">{selectedExp.period}</span>
                </div>
                <div>
                  <span className="text-charcoal-500 block">Location</span>
                  <span className="font-bold text-forest-900">{selectedExp.location}</span>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Role Overview</h4>
                <p className="text-sm leading-relaxed text-charcoal-700">{selectedExp.description}</p>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Key Responsibilities</h4>
                <ul className="space-y-2">
                  {selectedExp.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-forest-800 shrink-0 mt-2"></span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Verified Outcomes</h4>
                <ul className="space-y-2">
                  {selectedExp.keyOutcomes.map((k, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{k}</span>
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
