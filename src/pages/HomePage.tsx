import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import { SectionHeader } from '../components/common/SectionHeader';
import { Modal } from '../components/common/Modal';
import {
  ArrowUpRight,
  MapPin,
  Compass,
  HeartHandshake,
  Users,
  ShieldAlert,
  RefreshCw,
  Waves,
  GraduationCap,
  Award,
  Globe,
  Calendar,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  Sliders,
  Filter,
  Mic,
  BookOpen,
  FileText,
  Radio
} from 'lucide-react';
import { GlobalEngagement, Project, Award as AwardType, MediaPublication, GlobalCategory } from '../types';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const { profile, metrics, engagements, projects, awards, publications, sections } = useCMS();

  // Selected item for modal details
  const [selectedEngagement, setSelectedEngagement] = useState<GlobalEngagement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedAward, setSelectedAward] = useState<AwardType | null>(null);
  const [selectedPublication, setSelectedPublication] = useState<MediaPublication | null>(null);

  // Category filter for home global representations
  const [repCategory, setRepCategory] = useState<string>('all');

  // Icon mapping helper
  const getMetricIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin': return <MapPin className="w-6 h-6 text-gold-400" />;
      case 'Compass': return <Compass className="w-6 h-6 text-gold-400" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-gold-400" />;
      case 'Users': return <Users className="w-6 h-6 text-gold-400" />;
      default: return <Globe className="w-6 h-6 text-gold-400" />;
    }
  };

  const getFocusIcon = (icon: string) => {
    switch (icon) {
      case 'ShieldAlert': return <ShieldAlert className="w-7 h-7 text-forest-700" />;
      case 'RefreshCw': return <RefreshCw className="w-7 h-7 text-forest-700" />;
      case 'Waves': return <Waves className="w-7 h-7 text-forest-700" />;
      case 'GraduationCap': return <GraduationCap className="w-7 h-7 text-forest-700" />;
      case 'Users': return <Users className="w-7 h-7 text-forest-700" />;
      default: return <Globe className="w-7 h-7 text-forest-700" />;
    }
  };

  const isSectionEnabled = (id: string) => {
    const sec = sections.find(s => s.id === id);
    return sec ? sec.isEnabled : true;
  };

  const filteredEngagements = engagements.filter(eng => {
    if (repCategory === 'all') return true;
    return eng.category === repCategory;
  });

  return (
    <div className="min-h-screen bg-ivory-200 text-charcoal-800">
      
      {/* 1. Hero Section with Environmental Atmospheric Background Image */}
      {isSectionEnabled('hero') && (
        <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 border-b border-ivory-300/80">
          {/* Hero Background Image with Editorial Gradient Overlays */}
          <div className="absolute inset-0 z-0">
            <img
              src={profile.heroBgImage || "https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=2000&auto=format&fit=crop"}
              alt="Misty delta forest canopy background"
              className="w-full h-full object-cover object-center filter brightness-[0.92] saturate-[0.85]"
            />
            {/* Soft Warm Ivory Gradient Overlays for High Legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-ivory-200/95 via-ivory-200/88 to-ivory-200/70"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-ivory-200 via-transparent to-ivory-200/40"></div>
          </div>

          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Left Column: Editorial Headline & Bio Intro */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/90 text-ivory-100 text-xs font-semibold tracking-wider uppercase shadow-md backdrop-blur-sm border border-forest-700/60">
                  <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
                  <span>Climate Leadership · Policy · Innovation</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-forest-950 leading-[1.12] tracking-tight">
                  {profile.heroHeadline}
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-charcoal-800 leading-relaxed max-w-2xl font-light">
                  {profile.heroSubheadline}
                </p>

                {/* Authority Badges */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <span className="px-3 py-1 rounded-md text-xs font-medium bg-white/90 backdrop-blur-sm text-forest-900 border border-ivory-400 shadow-sm">
                    UNFCCC COP27 & COP28 Delegate
                  </span>
                  <span className="px-3 py-1 rounded-md text-xs font-medium bg-white/90 backdrop-blur-sm text-forest-900 border border-ivory-400 shadow-sm">
                    UNGA 79 Envoy
                  </span>
                  <span className="px-3 py-1 rounded-md text-xs font-medium bg-white/90 backdrop-blur-sm text-forest-900 border border-ivory-400 shadow-sm">
                    President, ESN
                  </span>
                  <span className="px-3 py-1 rounded-md text-xs bg-gold-100 text-gold-800 border border-gold-300 font-semibold shadow-sm">
                    Best Innovation Award
                  </span>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    onClick={() => navigate('/projects')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-forest-800 text-ivory-100 font-semibold text-sm hover:bg-forest-900 shadow-elevated transition-all"
                  >
                    <span>Explore My Work</span>
                    <ArrowUpRight className="w-4 h-4 text-gold-400" />
                  </button>

                  <button
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/90 backdrop-blur-sm border border-forest-800/30 text-forest-900 font-semibold text-sm hover:bg-white shadow-sm transition-all"
                  >
                    <span>Get in Touch</span>
                  </button>

                  <button
                    onClick={() => navigate('/about')}
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 text-charcoal-700 font-medium text-sm hover:text-forest-900 transition-colors"
                  >
                    <span>Read Biography</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Authentic Editorial Portrait Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div className="absolute -inset-3 bg-gradient-to-tr from-forest-800 to-gold-400 rounded-3xl opacity-25 filter blur-lg -z-10"></div>
                  
                  <div className="bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-elevated border border-ivory-300 overflow-hidden group">
                    <div className="aspect-[4/5] rounded-xl overflow-hidden bg-forest-900 relative">
                      <img
                        src={profile.portraitUrl}
                        alt="Imran Hossain - Climate Leader"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        loading="eager"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-transparent"></div>
                      
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="text-xs uppercase tracking-widest text-gold-300 font-semibold mb-0.5">
                          International Representative
                        </div>
                        <div className="font-serif text-lg leading-tight">
                          Imran Hossain
                        </div>
                        <div className="text-xs text-sage-200">
                          Advancing grassroots delta resilience globally
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 py-2 px-3 bg-ivory-100 rounded-lg flex items-center justify-between text-xs text-charcoal-700 border border-ivory-300">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                        <span className="font-semibold text-forest-900">Active Delegate</span>
                      </div>
                      <span className="text-charcoal-500">Dhaka · Global</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 2. Impact at a Glance Section */}
      {isSectionEnabled('metrics') && (
        <section className="py-16 md:py-20 bg-forest-900 text-ivory-100 border-b border-forest-800">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-forest-800 text-gold-300 border border-gold-400/30 mb-3">
                Measurable Impact
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-normal text-white mb-2">
                Impact at a Glance
              </h2>
              <p className="text-sm text-sage-200/90">
                Verifiable field metrics delivered through Environmental Shapers Network and community coalitions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((m) => (
                <div
                  key={m.id}
                  className="bg-forest-950/60 p-6 rounded-2xl border border-forest-800 hover:border-gold-400/40 transition-luxury hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-forest-800/80 flex items-center justify-center mb-4 border border-forest-700">
                    {getMetricIcon(m.iconName)}
                  </div>
                  <div className="font-serif text-4xl lg:text-5xl font-bold text-gold-300 mb-1 tracking-tight">
                    {m.value}
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-ivory-100 mb-2">
                    {m.label}
                  </h3>
                  <p className="text-xs text-sage-200/80 leading-relaxed">
                    {m.attribution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. About & Core Mission Section with Dedicated Imagery */}
      {isSectionEnabled('about') && (
        <section className="py-20 md:py-28 bg-white border-b border-ivory-300">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <SectionHeader
                  badge="About Imran"
                  title="Climate leadership grounded in grassroots reality"
                  subtitle="A dedicated advocate working at the intersection of climate resilience, spatial analysis, and international multilateral policy."
                />

                <div className="space-y-4 text-charcoal-700 text-base leading-relaxed">
                  <p>
                    {profile.bioShort}
                  </p>
                  <p>
                    From confronting saltwater intrusion in the Sundarbans to negotiating youth climate finance in Dubai and New York, Imran unites scientific GIS mapping with grassroots community organizing to deliver tangible adaptation models.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => navigate('/about')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forest-800 text-ivory-100 font-semibold text-sm hover:bg-forest-900 transition-colors shadow-sm"
                  >
                    <span>Read Full Biography & Mission</span>
                    <ArrowUpRight className="w-4 h-4 text-gold-400" />
                  </button>
                  <button
                    onClick={() => navigate('/experience')}
                    className="inline-flex items-center gap-2 text-forest-800 font-semibold text-sm hover:underline"
                  >
                    <span>View Career Timeline</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right: Environmental & Fieldwork Photo Collage */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/5] bg-forest-950 relative group">
                    <img
                      src={profile.aboutImages?.[0]?.url || "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop"}
                      alt="UN Climate negotiations"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-3 text-white text-xs">
                      <span>UN Multilateral Plenary</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-6">
                  <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/5] bg-forest-950 relative group">
                    <img
                      src={profile.aboutImages?.[1]?.url || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop"}
                      alt="Fieldwork along coastal embankment"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent flex items-end p-3 text-white text-xs">
                      <span>Frontline Delta Fieldwork</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values 4-Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-ivory-200">
              {profile.values.map((v, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-ivory-100 border border-ivory-300 hover:border-forest-700/40 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-forest-800 text-gold-300 font-mono text-xs font-bold flex items-center justify-center mb-3">
                    0{i + 1}
                  </div>
                  <h4 className="font-serif text-lg text-forest-900 font-bold mb-1.5">
                    {v.title}
                  </h4>
                  <p className="text-xs text-charcoal-600 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Strategic Focus Areas */}
      {isSectionEnabled('focus') && (
        <section className="py-20 md:py-28 bg-ivory-200 border-b border-ivory-300">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Areas of Focus"
              title="Strategic pathways for sustainable delta resilience"
              subtitle="Five interconnected pathways driving systemic ecological and policy transformation."
              centered
            />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {profile.focusAreas.map((f) => (
                <div
                  key={f.id}
                  onClick={() => navigate('/projects')}
                  className="bg-white p-6 rounded-2xl border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-sage-100 flex items-center justify-center mb-5 group-hover:bg-forest-800 group-hover:text-gold-300 transition-colors">
                      {getFocusIcon(f.icon)}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-forest-900 mb-2 leading-snug">
                      {f.title}
                    </h3>
                    <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
                      {f.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-ivory-200 flex items-center justify-between text-xs">
                    <span className="font-semibold text-forest-800">{f.stats}</span>
                    <ArrowUpRight className="w-4 h-4 text-charcoal-400 group-hover:text-forest-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Global Climate Representation — Complete Categorized Post Types with Images */}
      {isSectionEnabled('representation') && (
        <section className="py-20 md:py-28 bg-forest-950 text-ivory-100 border-b border-forest-900">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-forest-800 text-gold-300 border border-gold-400/30 mb-3">
                  Multilateral Diplomacy & Post Types
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-normal text-white">
                  Global Climate Representation
                </h2>
                <p className="text-sage-300 text-sm md:text-base mt-2 max-w-xl">
                  Verified interventions across UN Summits, bilateral meetings with world leaders, and keynotes worldwide.
                </p>
              </div>

              <button
                onClick={() => navigate('/global-representation')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-ivory-100 text-sm font-semibold transition-colors border border-forest-700 self-start md:self-auto"
              >
                <span>View All 27 Engagements</span>
                <ArrowUpRight className="w-4 h-4 text-gold-400" />
              </button>
            </div>

            {/* Category / Post Type Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-forest-800/80 mb-8">
              {[
                { id: 'all', label: 'All Global Posts' },
                { id: 'UN Conference', label: 'UN Conferences' },
                { id: 'Bilateral & Ministerial', label: 'Bilateral & Ministerial' },
                { id: 'Speaking & Keynote', label: 'Speaking & Keynotes' },
                { id: 'Fellowship & Delegation', label: 'Fellowships & Delegations' },
                { id: 'Media & Interview', label: 'Media Interviews' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setRepCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    repCategory === tab.id
                      ? 'bg-gold-400 text-forest-950 font-bold shadow-sm'
                      : 'bg-forest-900/80 text-sage-200 hover:bg-forest-800 border border-forest-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Post Type Grid with Imagery */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredEngagements.slice(0, 8).map((eng) => (
                <div
                  key={eng.id}
                  onClick={() => setSelectedEngagement(eng)}
                  className="bg-forest-900/80 rounded-2xl overflow-hidden border border-forest-800 hover:border-gold-400/50 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={eng.image}
                      alt={eng.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-forest-950/85 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-bold text-gold-300 border border-gold-400/20">
                      {eng.badge}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-sage-300 mb-1.5 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{eng.year} · {eng.location}</span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-white mb-2 leading-snug group-hover:text-gold-300 transition-colors">
                        {eng.title}
                      </h3>
                      <p className="text-xs text-sage-200/80 line-clamp-3 leading-relaxed mb-4">
                        {eng.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-forest-800/80 flex items-center justify-between text-xs text-gold-400 font-semibold">
                      <span>Read Full Record</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Selected Projects with Rich Photography */}
      {isSectionEnabled('projects') && (
        <section className="py-20 md:py-28 bg-white border-b border-ivory-300">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <SectionHeader
                badge="Field Interventions"
                title="Selected climate projects & verified outcomes"
                subtitle="Practical solutions combining community stewardship, nature-based infrastructure, and circular economics."
              />

              <button
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ivory-100 hover:bg-ivory-300 text-forest-900 text-sm font-semibold transition-colors border border-ivory-300 self-start md:self-auto"
              >
                <span>All Projects Archive</span>
                <ArrowUpRight className="w-4 h-4 text-forest-800" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className="bg-ivory-100 rounded-2xl overflow-hidden border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col"
                >
                  <div className="aspect-[16/11] overflow-hidden relative">
                    <img
                      src={proj.coverImage}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 bg-forest-900/90 text-ivory-100 text-[11px] font-semibold px-2.5 py-1 rounded backdrop-blur-sm border border-forest-700">
                      {proj.status}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {proj.tags.slice(0, 2).map((t, idx) => (
                          <span key={idx} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-sage-200/80 text-forest-900">
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-serif text-xl font-bold text-forest-900 mb-2 leading-snug group-hover:text-forest-700 transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-charcoal-600 line-clamp-3 leading-relaxed mb-4">
                        {proj.objective}
                      </p>
                    </div>

                    <div>
                      <div className="bg-white p-3 rounded-xl border border-ivory-300 text-xs mb-4">
                        <span className="text-charcoal-500 block">Beneficiaries reached:</span>
                        <span className="font-bold text-forest-900 text-sm">{proj.beneficiaries}</span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-forest-800 font-semibold pt-2">
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Awards & Recognition */}
      {isSectionEnabled('awards') && (
        <section className="py-20 md:py-28 bg-ivory-200 border-b border-ivory-300">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Accreditation"
              title="Verified awards, honors & fellowships"
              subtitle="Recognitions for grassroots climate innovation, policy analysis, and youth empowerment."
              centered
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {awards.map((award) => (
                <div
                  key={award.id}
                  onClick={() => setSelectedAward(award)}
                  className="bg-white p-7 rounded-2xl border border-ivory-300 hover:border-gold-500 hover:shadow-elevated transition-luxury cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gold-100 flex items-center justify-center text-gold-600">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-gold-600 bg-gold-50 px-2.5 py-1 rounded-full border border-gold-200">
                        {award.year}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500 block mb-1">
                      {award.issuer}
                    </span>

                    <h3 className="font-serif text-xl font-bold text-forest-900 mb-3 leading-snug group-hover:text-forest-700 transition-colors">
                      {award.title}
                    </h3>

                    <p className="text-xs text-charcoal-600 leading-relaxed mb-4">
                      {award.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-ivory-200 flex items-center justify-between text-xs text-forest-800 font-semibold">
                    <span className="text-gold-700 font-medium">{award.badgeText}</span>
                    <span className="flex items-center gap-1 group-hover:underline">
                      Details <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => navigate('/awards-fellowships')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest-800 text-ivory-100 font-semibold text-sm hover:bg-forest-900 transition-colors shadow-sm"
              >
                <span>View Complete Awards & Fellowships Archive</span>
                <ArrowUpRight className="w-4 h-4 text-gold-400" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 8. Media & Speeches Section with Photography Covers */}
      {isSectionEnabled('media') && (
        <section className="py-20 md:py-28 bg-white border-b border-ivory-300">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <SectionHeader
                badge="Media & Speeches"
                title="Policy briefs, addresses & commentaries"
                subtitle="Documented contributions to climate diplomacy, loss and damage financing, and youth empowerment."
              />

              <button
                onClick={() => navigate('/media-publications')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ivory-100 hover:bg-ivory-300 text-forest-900 text-sm font-semibold transition-colors border border-ivory-300 self-start md:self-auto"
              >
                <span>All Publications & Speeches</span>
                <ArrowUpRight className="w-4 h-4 text-forest-800" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {publications.filter(p => p.featured).slice(0, 4).map((pub) => (
                <div
                  key={pub.id}
                  onClick={() => setSelectedPublication(pub)}
                  className="bg-ivory-100 rounded-2xl overflow-hidden border border-ivory-300 hover:border-forest-700 hover:shadow-elevated transition-luxury cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    {/* Media Image Cover */}
                    <div className="aspect-[16/10] overflow-hidden relative bg-forest-950">
                      <img
                        src={pub.coverImage}
                        alt={pub.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-forest-900/90 text-gold-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-sm border border-forest-700">
                        {pub.type}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="text-[11px] text-charcoal-500 font-mono mb-1">
                        {pub.date} · {pub.publisher}
                      </div>

                      <h3 className="font-serif text-lg font-bold text-forest-900 mb-2 leading-snug group-hover:text-forest-700 transition-colors">
                        {pub.title}
                      </h3>

                      <p className="text-xs text-charcoal-600 line-clamp-3 leading-relaxed">
                        {pub.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <div className="pt-3 border-t border-ivory-300 flex items-center justify-between text-xs text-forest-800 font-semibold">
                      <span>Read Dispatch</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Collaboration Call-to-Action */}
      {isSectionEnabled('cta') && (
        <section className="py-20 md:py-28 bg-forest-900 text-ivory-100 relative overflow-hidden bg-grain-dark">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-forest-800 text-gold-300 border border-gold-400/30">
              Collaborate & Convene
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight leading-tight">
              Ready to Advance Climate Resilience Together?
            </h2>

            <p className="text-base sm:text-lg text-sage-200 leading-relaxed max-w-2xl mx-auto">
              Open to keynote invitations, multilateral delegations, climate adaptation research collaborations, and youth leadership masterclasses worldwide.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gold-400 text-forest-950 font-bold text-sm hover:bg-gold-300 shadow-elevated transition-all"
              >
                <span>Initiate a Collaboration Inquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-forest-800/80 text-ivory-100 border border-forest-700 font-semibold text-sm hover:bg-forest-700 transition-colors"
              >
                <span>Review Full Credentials</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Detail Modals */}
      {selectedEngagement && (
        <Modal
          isOpen={!!selectedEngagement}
          onClose={() => setSelectedEngagement(null)}
          title={selectedEngagement.title}
          badge={selectedEngagement.badge}
        >
          <div className="space-y-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden">
              <img
                src={selectedEngagement.image}
                alt={selectedEngagement.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-ivory-100 rounded-xl text-xs">
              <div>
                <span className="text-charcoal-500 block">Category</span>
                <span className="font-bold text-forest-900">{selectedEngagement.category}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Forum</span>
                <span className="font-bold text-forest-900">{selectedEngagement.forum}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Location</span>
                <span className="font-bold text-forest-900">{selectedEngagement.location}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Role</span>
                <span className="font-bold text-forest-900">{selectedEngagement.role}</span>
              </div>
            </div>

            {selectedEngagement.officialNarrative ? (
              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Official Statement & Narrative</h4>
                <div className="text-sm leading-relaxed text-charcoal-700 space-y-3 whitespace-pre-line">
                  {selectedEngagement.officialNarrative}
                </div>
              </div>
            ) : (
              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Executive Summary</h4>
                <p className="text-sm leading-relaxed text-charcoal-700">{selectedEngagement.summary}</p>
              </div>
            )}

            {selectedEngagement.highlights && selectedEngagement.highlights.length > 0 && (
              <div>
                <h4 className="font-serif text-lg font-bold text-forest-900 mb-3">Key Highlights & Outcomes</h4>
                <ul className="space-y-2">
                  {selectedEngagement.highlights.map((h, i) => (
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

      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
          badge={selectedProject.status}
        >
          <div className="space-y-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden">
              <img
                src={selectedProject.coverImage}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-ivory-100 rounded-xl text-xs">
              <div>
                <span className="text-charcoal-500 block">Role</span>
                <span className="font-bold text-forest-900">{selectedProject.role}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Timeframe</span>
                <span className="font-bold text-forest-900">{selectedProject.timeframe}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Location</span>
                <span className="font-bold text-forest-900">{selectedProject.location}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Beneficiaries</span>
                <span className="font-bold text-forest-900">{selectedProject.beneficiaries}</span>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Objective</h4>
              <p className="text-sm leading-relaxed text-charcoal-700">{selectedProject.objective}</p>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900 mb-3">Verified Results</h4>
              <ul className="space-y-2">
                {selectedProject.outcomes.map((o, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-charcoal-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Key Implementing Partners</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.partners.map((p, i) => (
                  <span key={i} className="px-3 py-1 rounded-md text-xs bg-sage-100 text-forest-900 font-medium">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {selectedAward && (
        <Modal
          isOpen={!!selectedAward}
          onClose={() => setSelectedAward(null)}
          title={selectedAward.title}
          badge={selectedAward.badgeText}
        >
          <div className="space-y-5">
            <div className="p-4 bg-gold-50 border border-gold-200 rounded-xl text-xs space-y-1">
              <div className="text-charcoal-500">Conferred by:</div>
              <div className="font-bold text-forest-900 text-sm">{selectedAward.issuer} ({selectedAward.year})</div>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Description</h4>
              <p className="text-sm leading-relaxed text-charcoal-700">{selectedAward.description}</p>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Selection & Merit Criteria</h4>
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
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Official Verification Link</span>
                </a>
              </div>
            )}
          </div>
        </Modal>
      )}

      {selectedPublication && (
        <Modal
          isOpen={!!selectedPublication}
          onClose={() => setSelectedPublication(null)}
          title={selectedPublication.title}
          badge={selectedPublication.type}
        >
          <div className="space-y-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden">
              <img
                src={selectedPublication.coverImage}
                alt={selectedPublication.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 bg-ivory-100 rounded-xl text-xs">
              <div>
                <span className="text-charcoal-500 block">Publisher / Forum</span>
                <span className="font-bold text-forest-900">{selectedPublication.publisher}</span>
              </div>
              <div>
                <span className="text-charcoal-500 block">Publication Date</span>
                <span className="font-bold text-forest-900">{selectedPublication.date}</span>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-forest-900 mb-2">Excerpt & Analysis</h4>
              <p className="text-sm leading-relaxed text-charcoal-700">{selectedPublication.excerpt}</p>
            </div>

            <div className="pt-2">
              <a
                href={selectedPublication.url}
                onClick={(e) => {
                  e.preventDefault();
                  alert("This document is archived in the verified research dossier.");
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold hover:bg-forest-900 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Access Original Article Archive</span>
              </a>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
