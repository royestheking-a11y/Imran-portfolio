import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { MapPin, Users, ArrowUpRight, Filter } from 'lucide-react';
import { projectPath } from '../projectRoutes';

export const ProjectsPage: React.FC = () => {
  const { projects } = useCMS();
  const [tagFilter, setTagFilter] = useState<string>('all');

  const allTags = ['all', ...new Set(projects.flatMap(project => project.tags))];

  const filtered = projects.filter(p => {
    if (tagFilter === 'all') return true;
    return p.tags.includes(tagFilter);
  });

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Impact Initiatives"
          title="Field projects & climate interventions"
          subtitle="Measurable case studies from coastal embankments to urban waterways, delivering reported ecological and socio-economic outcomes."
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
            <a
              key={proj.id}
              href={projectPath(proj)}
              className="bg-white rounded-3xl overflow-hidden border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={proj.coverImage || undefined}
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

                  <h2 className="font-serif text-2xl font-bold text-forest-900 leading-snug group-hover:text-forest-700 transition-colors">
                    {proj.title}
                  </h2>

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
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
