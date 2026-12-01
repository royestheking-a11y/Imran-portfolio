import React from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import {
  Heart,
  Users,
  Compass,
  CheckCircle2,
  Calendar,
  Sparkles
} from 'lucide-react';

export const LeadershipPage: React.FC = () => {
  const { leadership } = useCMS();

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader as="h1"
          badge="Civic & Grassroots Stewardship"
          title="Leadership & community volunteering"
          subtitle="Mobilizing youth networks across Bangladesh for humanitarian disaster relief, educational equity, and children's climate rights."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leadership.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-8 border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-forest-800 text-gold-300 flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs font-bold text-forest-900 bg-ivory-100 px-3 py-1 rounded-full border border-ivory-300">
                    {item.period}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-bold text-forest-900 leading-snug">
                    {item.organization}
                  </h3>
                  <div className="text-sm font-semibold text-gold-600 mt-1">
                    {item.role}
                  </div>
                </div>

                <p className="text-xs text-charcoal-700 leading-relaxed">
                  {item.scope}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-500 block">
                    Flagship Volunteer Drives:
                  </span>
                  {item.initiatives.map((init, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-charcoal-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{init}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-ivory-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
                  Community Beneficiary Impact:
                </span>
                <p className="text-xs font-medium text-forest-900 bg-ivory-100 p-2.5 rounded-lg border border-ivory-300">
                  {item.communityImpact}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
