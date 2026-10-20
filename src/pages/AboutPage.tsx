import React from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import {
  Download,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Globe,
  MapPin,
  Calendar,
  Sparkles,
  Users,
  Compass
} from 'lucide-react';

interface AboutPageProps {
  navigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const { profile, metrics } = useCMS();

  return (
    <div className="min-h-screen bg-ivory-200 py-12 md:py-20">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
        
        {/* Top Header & Portrait Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-800 text-gold-300 text-xs font-semibold uppercase tracking-wider">
              <span>Biography & Leadership</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-forest-900 leading-tight">
              About Imran Hossain
            </h1>

            <p className="text-xl text-charcoal-700 font-light leading-relaxed">
              Climate negotiator, environmental innovator, and President of Environmental Shapers Network (ESN).
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-ivory-300 text-xs text-charcoal-700 shadow-sm">
                <MapPin className="w-4 h-4 text-forest-800" />
                <span>Based in Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-ivory-300 text-xs text-charcoal-700 shadow-sm">
                <Globe className="w-4 h-4 text-forest-800" />
                <span>UN Climate Delegate (COP27 & COP28)</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href={profile.cvUrl}
                onClick={(e) => {
                  e.preventDefault();
                  alert("Imran Hossain's complete official curriculum vitae and verified credentials dossier will download. (In production, links to /assets/imran-hossain-profile.pdf)");
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-forest-800 text-ivory-100 font-semibold text-sm hover:bg-forest-900 shadow-md transition-all"
              >
                <Download className="w-4 h-4 text-gold-400" />
                <span>Download Executive Profile (PDF)</span>
              </a>

              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-forest-800/40 text-forest-900 font-semibold text-sm hover:bg-ivory-100 transition-all shadow-sm"
              >
                <span>Request Keynote or Advisory</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white p-3 rounded-2xl shadow-elevated border border-ivory-300 overflow-hidden">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-forest-900 relative">
                <img
                  src={profile.secondaryPortraitUrl || profile.portraitUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs">
                  <span className="font-serif text-lg font-bold block">{profile.name}</span>
                  <span className="text-sage-200">Speaking on Climate Resilience & Intergenerational Equity</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Biography Narrative */}
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-ivory-300 shadow-sm space-y-6 max-w-4xl mx-auto">
          <SectionHeader
            badge="Narrative"
            title="A journey rooted in delta resilience"
            subtitle="Bridging vulnerable delta communities with international climate governance."
          />

          <div className="space-y-6 text-charcoal-700 text-base md:text-lg leading-relaxed">
            {profile.bioFull.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="p-6 bg-ivory-100 rounded-2xl border-l-4 border-gold-500 my-8">
            <p className="font-serif italic text-lg text-forest-900 leading-snug">
              “True climate resilience cannot be engineered from diplomatic boardrooms alone. It demands scientific precision on the ground and an unyielding commitment to listen to the communities living at the water’s edge.”
            </p>
            <span className="block mt-2 text-xs font-bold uppercase tracking-wider text-charcoal-500">
              — Imran Hossain, Address at Summit of the Future Side Dialogue
            </span>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-forest-900 text-ivory-100 p-8 md:p-10 rounded-3xl border border-forest-800 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-forest-800 flex items-center justify-center text-gold-400 font-mono text-sm font-bold">
              01
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">Our Mission</h3>
            <p className="text-sm md:text-base text-sage-200 leading-relaxed">
              {profile.mission}
            </p>
          </div>

          <div className="bg-forest-950 text-ivory-100 p-8 md:p-10 rounded-3xl border border-forest-800 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center text-gold-400 font-mono text-sm font-bold">
              02
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">Our Vision</h3>
            <p className="text-sm md:text-base text-sage-200 leading-relaxed">
              {profile.vision}
            </p>
          </div>
        </div>

        {/* Documentary Photography in Action */}
        <div>
          <SectionHeader
            badge="Field & Summits in Action"
            title="Grassroots Mobilization Meets Multilateral Diplomacy"
            subtitle="Photographic documentation spanning frontline vulnerable riverbanks across Bangladesh to international UN negotiation pavilions."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(profile.aboutImages || []).map((img, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-ivory-300 shadow-sm group">
                <div className="aspect-[16/11] overflow-hidden relative bg-forest-950">
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 text-xs text-charcoal-700 font-medium">
                  {img.caption}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles & Values */}
        <div>
          <SectionHeader
            badge="Principles"
            title="Core leadership values"
            subtitle="The fundamental convictions guiding our policy advocacy and field deployments."
            centered
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {profile.values.map((val, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-ivory-300 hover:border-forest-700/40 hover:shadow-subtle transition-luxury flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-sage-100 text-forest-900 font-mono text-xs font-bold flex items-center justify-center mb-4">
                    {idx + 1}
                  </div>
                  <h4 className="font-serif text-xl font-bold text-forest-900 mb-2">
                    {val.title}
                  </h4>
                  <p className="text-xs text-charcoal-600 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
