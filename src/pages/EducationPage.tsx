import React from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import {
  GraduationCap,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  CheckCircle2,
  FileCheck
} from 'lucide-react';

export const EducationPage: React.FC = () => {
  const { education, training } = useCMS();

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Academic Degrees */}
        <div>
          <SectionHeader as="h1"
            badge="Academic Foundation"
            title="Degrees & university qualifications"
            subtitle="Academic research specializing in environmental systems, disaster management, and spatial modeling."
          />

          <div className="space-y-8">
            {education.map(edu => (
              <div
                key={edu.id}
                className="bg-white p-8 md:p-10 rounded-3xl border border-ivory-300 shadow-sm space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-ivory-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-forest-800 text-gold-300 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl md:text-3xl font-bold text-forest-900 leading-tight">
                        {edu.degree}
                      </h3>
                      <div className="text-sm font-semibold text-charcoal-600 mt-1 flex flex-wrap items-center gap-2">
                        <span>{edu.institution}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-xs text-charcoal-500 font-normal">
                          <MapPin className="w-3.5 h-3.5" />
                          {edu.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="self-start md:self-auto font-mono text-xs font-bold text-forest-900 bg-ivory-100 px-3 py-1.5 rounded-lg border border-ivory-300">
                    {edu.period}
                  </span>
                </div>

                {edu.thesis && (
                  <div className="p-5 bg-ivory-100 rounded-2xl border border-ivory-300">
                    <span className="text-xs font-bold uppercase tracking-wider text-forest-900 block mb-1">
                      Dissertation & Undergraduate Thesis:
                    </span>
                    <p className="font-serif italic text-base text-charcoal-800">
                      “{edu.thesis}”
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500 mb-3">
                    Academic Highlights & Merits:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {edu.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 p-3 bg-white rounded-xl border border-ivory-300 text-xs text-charcoal-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Specialized Professional Training & Masterclasses */}
        <div>
          <SectionHeader
            badge="Executive Training"
            title="Professional certifications & masterclasses"
            subtitle="Advanced technical coursework with international institutes and multilateral agencies."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {training.map(tr => (
              <div
                key={tr.id}
                className="bg-white p-6 rounded-2xl border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-charcoal-500 mb-3">
                    <span className="font-mono font-bold bg-sage-100 text-forest-900 px-2 py-0.5 rounded">
                      {tr.year}
                    </span>
                    <span>{tr.location}</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-forest-900 mb-2 leading-snug">
                    {tr.title}
                  </h3>

                  <p className="text-xs text-charcoal-600 mb-4">
                    Issued by: <strong className="text-forest-900">{tr.provider}</strong>
                  </p>
                </div>

                {tr.certificateId && (
                  <div className="pt-3 border-t border-ivory-200 flex items-center justify-between text-[11px] text-charcoal-500 font-mono">
                    <span className="flex items-center gap-1">
                      <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Verified
                    </span>
                    <span>{tr.certificateId}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
