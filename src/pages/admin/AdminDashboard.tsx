import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import {
  LayoutDashboard,
  Layers,
  User,
  Briefcase,
  Globe,
  FolderGit2,
  Award,
  GraduationCap,
  Users,
  FileText,
  Image as ImageIcon,
  Inbox,
  Settings,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  ArrowUp,
  ArrowDown,
  Eye,
  Download,
  Upload,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import {
  Experience,
  GlobalEngagement,
  Project,
  Award as AwardType,
  EducationItem,
  TrainingItem,
  LeadershipItem,
  MediaPublication,
  GalleryItem
} from '../../types';

interface AdminDashboardProps {
  navigate: (path: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ navigate }) => {
  const {
    profile,
    metrics,
    experiences,
    engagements,
    projects,
    awards,
    education,
    training,
    leadership,
    publications,
    gallery,
    inquiries,
    sections,
    settings,
    updateProfile,
    updateMetric,
    addExperience,
    updateExperience,
    deleteExperience,
    addEngagement,
    updateEngagement,
    deleteEngagement,
    addProject,
    updateProject,
    deleteProject,
    addAward,
    updateAward,
    deleteAward,
    addEducation,
    updateEducation,
    deleteEducation,
    addTraining,
    updateTraining,
    deleteTraining,
    addLeadership,
    updateLeadership,
    deleteLeadership,
    addPublication,
    updatePublication,
    deletePublication,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    updateInquiryStatus,
    deleteInquiry,
    toggleSection,
    reorderSection,
    updateSectionTitle,
    updateSettings,
    resetAllToDefault,
    exportDataJSON,
    importDataJSON
  } = useCMS();

  type TabKey =
    | 'overview'
    | 'page-builder'
    | 'profile'
    | 'experience'
    | 'representation'
    | 'projects'
    | 'awards'
    | 'education'
    | 'leadership'
    | 'media'
    | 'gallery'
    | 'inbox'
    | 'settings';

  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [successBanner, setSuccessBanner] = useState<string>('');

  const triggerSuccess = (msg: string) => {
    setSuccessBanner(msg);
    setTimeout(() => setSuccessBanner(''), 4000);
  };

  // Profile Form State
  const [profileForm, setProfileForm] = useState(profile);

  // Quick Stats
  const newInquiriesCount = inquiries.filter(i => i.status === 'new').length;

  return (
    <div className="min-h-screen bg-charcoal-50 text-charcoal-800 flex flex-col">
      {/* Top Admin Bar */}
      <header className="bg-forest-950 text-ivory-100 border-b border-forest-900 sticky top-0 z-30 px-4 sm:px-6 py-3">
        <div className="max-w-site mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-forest-800 text-gold-300 flex items-center justify-center font-serif font-bold text-sm border border-gold-400/20">
              IH
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-tight text-white block leading-tight">
                Imran CMS
              </span>
              <span className="text-[10px] uppercase font-semibold text-gold-400 tracking-wider">
                Production Content Studio · Live Synced
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-800 hover:bg-forest-700 text-ivory-100 transition-colors border border-forest-700"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Live Public Site</span>
            </button>
          </div>
        </div>
      </header>

      {/* Success Notification Bar */}
      {successBanner && (
        <div className="bg-emerald-700 text-white text-xs py-2 px-4 flex items-center justify-center gap-2 font-medium animate-fadeIn">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successBanner}</span>
        </div>
      )}

      {/* Main Admin Workspace with Sidebar */}
      <div className="flex-1 max-w-site mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Admin Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-1">
          <div className="bg-white rounded-2xl border border-charcoal-200/80 p-3 shadow-subtle space-y-1">
            <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-charcoal-400">
              Content Sections
            </div>

            {[
              { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
              { id: 'page-builder', label: 'Page Builder (Layout)', icon: Layers },
              { id: 'profile', label: 'About & Profile', icon: User },
              { id: 'experience', label: 'Experience Manager', icon: Briefcase, count: experiences.length },
              { id: 'representation', label: 'Global Representation', icon: Globe, count: engagements.length },
              { id: 'projects', label: 'Projects & Impact', icon: FolderGit2, count: projects.length },
              { id: 'awards', label: 'Awards & Fellowships', icon: Award, count: awards.length },
              { id: 'education', label: 'Education & Training', icon: GraduationCap },
              { id: 'leadership', label: 'Leadership & Volunteering', icon: Users },
              { id: 'media', label: 'Media & Publications', icon: FileText, count: publications.length },
              { id: 'gallery', label: 'Media & Gallery', icon: ImageIcon, count: gallery.length },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabKey)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-forest-800 text-ivory-100 shadow-sm'
                      : 'text-charcoal-700 hover:bg-ivory-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-forest-900 text-gold-300' : 'bg-charcoal-100 text-charcoal-600'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-charcoal-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal-400">
              Operations & Inquiries
            </div>

            <button
              onClick={() => setActiveTab('inbox')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeTab === 'inbox'
                  ? 'bg-forest-800 text-ivory-100 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Inbox className="w-4 h-4 shrink-0" />
                <span>Contact Inquiries</span>
              </div>
              {newInquiriesCount > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold">
                  {newInquiriesCount} new
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeTab === 'settings'
                  ? 'bg-forest-800 text-ivory-100 shadow-sm'
                  : 'text-charcoal-700 hover:bg-ivory-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4 shrink-0" />
                <span>Site Settings & Backup</span>
              </div>
            </button>
          </div>
        </aside>

        {/* Content Pane */}
        <main className="lg:col-span-9 bg-white rounded-3xl border border-charcoal-200/80 p-6 sm:p-8 shadow-subtle min-h-[600px]">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                  Content Studio Overview
                </h2>
                <p className="text-xs text-charcoal-500">
                  Real-time status of Imran Hossain's personal brand architecture and verified databases.
                </p>
              </div>

              {/* Metric stats counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300">
                  <span className="text-xs text-charcoal-500 block">Total Records</span>
                  <span className="font-serif text-3xl font-bold text-forest-900">
                    {experiences.length + engagements.length + projects.length + awards.length}
                  </span>
                  <span className="text-[10px] text-charcoal-400 block mt-1">Synced to public pages</span>
                </div>

                <div className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300">
                  <span className="text-xs text-charcoal-500 block">UN Engagements</span>
                  <span className="font-serif text-3xl font-bold text-forest-900">
                    {engagements.length}
                  </span>
                  <span className="text-[10px] text-charcoal-400 block mt-1">COP27, COP28, UNGA 79</span>
                </div>

                <div className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300">
                  <span className="text-xs text-charcoal-500 block">Beneficiaries</span>
                  <span className="font-serif text-3xl font-bold text-gold-600">
                    30,000+
                  </span>
                  <span className="text-[10px] text-charcoal-400 block mt-1">Across 16 districts</span>
                </div>

                <div className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300">
                  <span className="text-xs text-charcoal-500 block">Inquiries Received</span>
                  <span className="font-serif text-3xl font-bold text-forest-900">
                    {inquiries.length}
                  </span>
                  <span className="text-[10px] text-emerald-600 block mt-1 font-semibold">
                    {newInquiriesCount} pending review
                  </span>
                </div>
              </div>

              {/* Quick action buttons */}
              <div className="p-6 rounded-2xl bg-forest-900 text-ivory-100 space-y-4">
                <h3 className="font-serif text-xl font-bold text-white">
                  Quick Content Actions
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab('experience')}
                    className="px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-xs font-semibold text-ivory-100 transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                    <span>Add Career Role</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('representation')}
                    className="px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-xs font-semibold text-ivory-100 transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                    <span>Add UN Delegation</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('projects')}
                    className="px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-xs font-semibold text-ivory-100 transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                    <span>Add Case Study</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('inbox')}
                    className="px-4 py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-xs font-bold text-forest-950 transition-colors flex items-center gap-1.5"
                  >
                    <Inbox className="w-3.5 h-3.5" />
                    <span>Review Inquiries ({newInquiriesCount})</span>
                  </button>
                </div>
              </div>

              {/* Recent Inquiries Snippet */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-serif text-lg font-bold text-forest-900">
                    Latest Collaboration Inquiries
                  </h4>
                  <button
                    onClick={() => setActiveTab('inbox')}
                    className="text-xs font-semibold text-forest-800 hover:underline"
                  >
                    View All Inquiries
                  </button>
                </div>

                <div className="space-y-3">
                  {inquiries.slice(0, 3).map(inq => (
                    <div
                      key={inq.id}
                      className="p-4 rounded-xl bg-ivory-100 border border-ivory-300 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-bold text-forest-900">{inq.name}</span>
                          <span className="text-charcoal-400">({inq.organization})</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-sage-200 text-forest-900">
                            {inq.category}
                          </span>
                        </div>
                        <div className="text-charcoal-600 truncate max-w-md">{inq.subject}</div>
                      </div>
                      <span className="font-mono text-charcoal-400">
                        {new Date(inq.date).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PAGE BUILDER */}
          {activeTab === 'page-builder' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                  Homepage Section Builder
                </h2>
                <p className="text-xs text-charcoal-500">
                  Control the ordering, custom headings, and live visibility of sections on the homepage.
                </p>
              </div>

              <div className="space-y-3">
                {sections.sort((a, b) => a.order - b.order).map((sec, idx) => (
                  <div
                    key={sec.id}
                    className="p-4 rounded-2xl bg-ivory-100 border border-ivory-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-forest-800 text-gold-300 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {sec.order}
                      </span>
                      <div>
                        <h4 className="font-semibold text-forest-900 text-sm">{sec.name}</h4>
                        <input
                          type="text"
                          value={sec.customHeading || ''}
                          onChange={(e) => updateSectionTitle(sec.id, e.target.value)}
                          placeholder="Section Title"
                          className="mt-1 px-3 py-1 rounded-lg bg-white border border-ivory-300 text-xs text-charcoal-800 w-full sm:w-80"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      {/* Reorder Buttons */}
                      <button
                        onClick={() => reorderSection(sec.id, 'up')}
                        disabled={idx === 0}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-600 hover:text-forest-900 disabled:opacity-30"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => reorderSection(sec.id, 'down')}
                        disabled={idx === sections.length - 1}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-600 hover:text-forest-900 disabled:opacity-30"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      {/* Visibility Toggle */}
                      <button
                        onClick={() => toggleSection(sec.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          sec.isEnabled
                            ? 'bg-emerald-600 text-white'
                            : 'bg-charcoal-200 text-charcoal-600'
                        }`}
                      >
                        {sec.isEnabled ? 'Visible' : 'Hidden'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE & ABOUT */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                  About & Profile Editor
                </h2>
                <p className="text-xs text-charcoal-500">
                  Update public biographical information, headline, mission, and direct contact details.
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={profileForm.location}
                      onChange={e => setProfileForm({ ...profileForm, location: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={profileForm.heroHeadline}
                    onChange={e => setProfileForm({ ...profileForm, heroHeadline: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Hero Subheadline
                  </label>
                  <textarea
                    rows={2}
                    value={profileForm.heroSubheadline}
                    onChange={e => setProfileForm({ ...profileForm, heroSubheadline: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Hero Environmental Background Image URL
                  </label>
                  <input
                    type="text"
                    value={profileForm.heroBgImage || ''}
                    onChange={e => setProfileForm({ ...profileForm, heroBgImage: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Short Biography (100–150 words)
                  </label>
                  <textarea
                    rows={3}
                    value={profileForm.bioShort}
                    onChange={e => setProfileForm({ ...profileForm, bioShort: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Mission Statement
                    </label>
                    <textarea
                      rows={3}
                      value={profileForm.mission}
                      onChange={e => setProfileForm({ ...profileForm, mission: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Vision Statement
                    </label>
                    <textarea
                      rows={3}
                      value={profileForm.vision}
                      onChange={e => setProfileForm({ ...profileForm, vision: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="text"
                      value={profileForm.linkedin}
                      onChange={e => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      updateProfile(profileForm);
                      triggerSuccess('Profile information updated and published immediately!');
                    }}
                    className="px-6 py-3 rounded-xl bg-forest-800 text-ivory-100 font-semibold text-xs hover:bg-forest-900 transition-colors shadow-sm flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 text-gold-400" />
                    <span>Save & Publish Profile Changes</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Experience Manager
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Add and edit career positions, organizations, and verified outcomes.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const role = prompt("Enter Role Title (e.g. Lead Climate Strategist):");
                    if (!role) return;
                    const org = prompt("Enter Organization (e.g. IUCN / Global Policy Hub):") || "Environmental Shapers Network";
                    addExperience({
                      role,
                      organization: org,
                      location: "Dhaka, Bangladesh",
                      period: "2024 — Present",
                      isCurrent: true,
                      description: "Strategic leadership and coordination of youth climate action programs.",
                      responsibilities: ["Managing project workflows", "Convening stakeholder roundtables"],
                      keyOutcomes: ["Trained 200+ local champions", "Published adaptation guidelines"],
                      category: "esn",
                      order: experiences.length + 1
                    });
                    triggerSuccess(`Added new role "${role}" to Experience timeline.`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-1.5 hover:bg-forest-900 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-gold-400" />
                  <span>Add Role</span>
                </button>
              </div>

              <div className="space-y-4">
                {experiences.map(exp => (
                  <div
                    key={exp.id}
                    className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif text-lg font-bold text-forest-900">{exp.role}</h4>
                        <span className="text-xs text-charcoal-500">• {exp.organization}</span>
                      </div>
                      <div className="text-xs text-charcoal-600 mt-1">
                        {exp.period} · {exp.location} · Category: <span className="font-semibold uppercase">{exp.category}</span>
                      </div>
                      <p className="text-xs text-charcoal-700 mt-2 line-clamp-2 max-w-xl">
                        {exp.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          const newDesc = prompt("Update Role Description:", exp.description);
                          if (newDesc !== null) {
                            updateExperience(exp.id, { description: newDesc });
                            triggerSuccess("Updated role description.");
                          }
                        }}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-700 hover:text-forest-900 text-xs flex items-center gap-1"
                        title="Edit Description"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`Remove "${exp.role}" from records?`)) {
                            deleteExperience(exp.id);
                            triggerSuccess("Removed role.");
                          }
                        }}
                        className="p-2 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs"
                        title="Delete Role"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: GLOBAL REPRESENTATION */}
          {activeTab === 'representation' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Global Representation Manager
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage international summits, UN delegations (COP27, COP28, UNGA 79, UNEP OEWG-3), and speeches.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const title = prompt("Enter Summit/Event Name (e.g. UNFCCC COP29 — Baku):");
                    if (!title) return;
                    addEngagement({
                      slug: `summit-${Date.now()}`,
                      title,
                      forum: "United Nations Framework Convention on Climate Change",
                      category: "UN Conference",
                      year: 2024,
                      dates: "November 2024",
                      location: "Baku, Azerbaijan",
                      role: "Official Youth Delegate",
                      summary: "Delivered youth climate finance recommendations and engaged in multilateral roundtables.",
                      highlights: ["Presented Loss & Damage youth statement", "Participated in bilateral climate talks"],
                      image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
                      badge: "UNFCCC",
                      featured: true
                    });
                    triggerSuccess(`Added "${title}" to Global Representation.`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-1.5 hover:bg-forest-900 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-gold-400" />
                  <span>Add Engagement</span>
                </button>
              </div>

              <div className="space-y-4">
                {engagements.map(eng => (
                  <div
                    key={eng.id}
                    className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-forest-800 text-gold-300 uppercase">
                          {eng.badge}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white text-forest-900 border border-ivory-300">
                          {eng.category}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-forest-900">{eng.title}</h4>
                      </div>
                      <div className="text-xs text-charcoal-600 mt-1">
                        {eng.year} · {eng.location} · {eng.role}
                      </div>
                      <p className="text-xs text-charcoal-700 mt-2 line-clamp-2 max-w-xl">
                        {eng.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          const newSumm = prompt("Edit Summary:", eng.summary);
                          if (newSumm !== null) {
                            updateEngagement(eng.id, { summary: newSumm });
                            triggerSuccess("Updated summary.");
                          }
                        }}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-700 hover:text-forest-900 text-xs flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`Remove "${eng.title}"?`)) {
                            deleteEngagement(eng.id);
                            triggerSuccess("Removed engagement.");
                          }
                        }}
                        className="p-2 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Projects & Impact Manager
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage case studies, beneficiaries, objectives, and verified field metrics.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const title = prompt("Enter Project Name:");
                    if (!title) return;
                    addProject({
                      slug: `proj-${Date.now()}`,
                      title,
                      tagline: "Community-driven climate resilience innovation.",
                      coverImage: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop",
                      objective: "To mitigate localized climate hazards and train frontline youth.",
                      role: "Project Lead",
                      location: "Coastal Bangladesh",
                      status: "Ongoing",
                      timeframe: "2024 — 2026",
                      beneficiaries: "5,000+ residents",
                      outcomes: ["Planted 25,000 saplings", "Trained 100 youth monitors"],
                      partners: ["Environmental Shapers Network", "Local Municipalities"],
                      tags: ["Climate Adaptation", "Community Leadership"],
                      featured: true
                    });
                    triggerSuccess(`Created new project "${title}".`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-1.5 hover:bg-forest-900 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-gold-400" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="space-y-4">
                {projects.map(proj => (
                  <div
                    key={proj.id}
                    className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-forest-900 border border-ivory-300">
                          {proj.status}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-forest-900">{proj.title}</h4>
                      </div>
                      <div className="text-xs text-charcoal-600 mt-1">
                        {proj.location} · Beneficiaries: <strong>{proj.beneficiaries}</strong>
                      </div>
                      <p className="text-xs text-charcoal-700 mt-2 line-clamp-2 max-w-xl">
                        {proj.objective}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          const newObj = prompt("Update Project Objective:", proj.objective);
                          if (newObj !== null) {
                            updateProject(proj.id, { objective: newObj });
                            triggerSuccess("Updated project objective.");
                          }
                        }}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-700 hover:text-forest-900 text-xs flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`Delete project "${proj.title}"?`)) {
                            deleteProject(proj.id);
                            triggerSuccess("Removed project.");
                          }
                        }}
                        className="p-2 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: AWARDS */}
          {activeTab === 'awards' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Awards & Fellowships
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage distinctions, issuing agencies, dates, and verification references.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const title = prompt("Award / Fellowship Title:");
                    if (!title) return;
                    addAward({
                      slug: `award-${Date.now()}`,
                      title,
                      issuer: "International Climate Secretariat",
                      year: 2024,
                      category: "Innovation",
                      description: "Conferred for excellence in grassroots youth climate mobilization.",
                      selectionCriteria: "Evaluated on regional impact, scalability, and policy relevance.",
                      badgeText: "International Honor"
                    });
                    triggerSuccess(`Added award "${title}".`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-1.5 hover:bg-forest-900 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-gold-400" />
                  <span>Add Award</span>
                </button>
              </div>

              <div className="space-y-4">
                {awards.map(award => (
                  <div
                    key={award.id}
                    className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-gold-600 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">
                          {award.year}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-forest-900">{award.title}</h4>
                      </div>
                      <div className="text-xs text-charcoal-600 mt-1">
                        Conferred by: <strong>{award.issuer}</strong>
                      </div>
                      <p className="text-xs text-charcoal-700 mt-2 line-clamp-2 max-w-xl">
                        {award.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          if (confirm(`Remove "${award.title}"?`)) {
                            deleteAward(award.id);
                            triggerSuccess("Removed award.");
                          }
                        }}
                        className="p-2 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: EDUCATION & TRAINING */}
          {activeTab === 'education' && (
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                  Education & Training Manager
                </h2>
                <p className="text-xs text-charcoal-500">
                  Manage university qualifications, thesis dissertation titles, and professional certifications.
                </p>
              </div>

              {/* Education section */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-forest-900">Academic Degrees</h3>
                {education.map(edu => (
                  <div key={edu.id} className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-forest-900">{edu.degree}</h4>
                        <div className="text-xs text-charcoal-600">{edu.institution} ({edu.period})</div>
                      </div>
                    </div>
                    {edu.thesis && (
                      <div className="text-xs italic text-charcoal-700 bg-white p-2.5 rounded-lg border border-ivory-300">
                        Thesis: "{edu.thesis}"
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Training section */}
              <div className="space-y-4 pt-4 border-t border-ivory-300">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-bold text-forest-900">Executive Certifications</h3>
                  <button
                    onClick={() => {
                      const title = prompt("Enter Course / Training Title:");
                      if (!title) return;
                      addTraining({
                        title,
                        provider: "UNITAR / Global Academy",
                        year: 2024,
                        location: "Online / Hybrid",
                        certificateId: `CERT-${Date.now().toString().slice(-6)}`
                      });
                      triggerSuccess(`Added training record "${title}".`);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-forest-800 text-white text-xs font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Training</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {training.map(tr => (
                    <div key={tr.id} className="p-4 rounded-xl bg-ivory-100 border border-ivory-300 flex items-center justify-between">
                      <div>
                        <h5 className="font-bold text-forest-900 text-xs">{tr.title}</h5>
                        <div className="text-[11px] text-charcoal-500">{tr.provider} · {tr.year}</div>
                      </div>
                      <button
                        onClick={() => {
                          deleteTraining(tr.id);
                          triggerSuccess("Removed training.");
                        }}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: LEADERSHIP */}
          {activeTab === 'leadership' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Leadership & Volunteering
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage civic engagements, youth leadership networks, and grassroots volunteer programs.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const org = prompt("Organization Name:");
                    if (!org) return;
                    addLeadership({
                      organization: org,
                      role: "Strategic Climate Advisor",
                      period: "2023 — Present",
                      scope: "Advising regional chapters on climate action campaigns.",
                      initiatives: ["Mobilized 500 volunteers", "Led environmental awareness drives"],
                      communityImpact: "Supported 2,000 coastal families with clean water and education."
                    });
                    triggerSuccess(`Added leadership entry for "${org}".`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4 text-gold-400" />
                  <span>Add Organization</span>
                </button>
              </div>

              <div className="space-y-4">
                {leadership.map(item => (
                  <div key={item.id} className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300 flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-forest-900">{item.organization}</h4>
                      <div className="text-xs font-semibold text-gold-600">{item.role} ({item.period})</div>
                      <p className="text-xs text-charcoal-700 mt-2">{item.scope}</p>
                      <div className="text-xs font-medium text-forest-900 mt-2">Impact: {item.communityImpact}</div>
                    </div>
                    <button
                      onClick={() => {
                        deleteLeadership(item.id);
                        triggerSuccess("Removed leadership item.");
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 10: MEDIA & PUBLICATIONS */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Media & Publications
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Add speeches, policy briefs, articles, and interviews.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const title = prompt("Publication / Speech Title:");
                    if (!title) return;
                    addPublication({
                      title,
                      type: "Article",
                      publisher: "International Environmental Review",
                      date: "2024",
                      url: "#",
                      excerpt: "Analysis on decentralized climate finance mechanisms and youth leadership.",
                      coverImage: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
                      tags: ["Climate Policy", "ESN", "Loss and Damage"],
                      featured: true
                    });
                    triggerSuccess(`Added publication "${title}".`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4 text-gold-400" />
                  <span>Add Article / Speech</span>
                </button>
              </div>

              <div className="space-y-3">
                {publications.map(pub => (
                  <div key={pub.id} className="p-4 rounded-xl bg-ivory-100 border border-ivory-300 flex justify-between items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sage-200 text-forest-900">
                          {pub.type}
                        </span>
                        <h4 className="font-bold text-forest-900 text-sm">{pub.title}</h4>
                      </div>
                      <div className="text-xs text-charcoal-500 mt-1">{pub.publisher} · {pub.date}</div>
                    </div>
                    <button
                      onClick={() => {
                        deletePublication(pub.id);
                        triggerSuccess("Removed publication.");
                      }}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 11: GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Photo & Media Gallery
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage documentary fieldwork photography and summit archives.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const title = prompt("Photo Title (e.g. COP28 Youth Delegation):");
                    if (!title) return;
                    const url = prompt("Image URL (Unsplash or direct asset link):") || "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200&auto=format&fit=crop";
                    addGalleryItem({
                      title,
                      category: "conferences",
                      imageUrl: url,
                      caption: "Documentary photograph during official international climate negotiations.",
                      year: 2024,
                      location: "Dubai, UAE"
                    });
                    triggerSuccess(`Added photograph "${title}" to gallery.`);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4 text-gold-400" />
                  <span>Add Photograph</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.map(item => (
                  <div key={item.id} className="rounded-xl overflow-hidden border border-ivory-300 bg-ivory-100 flex flex-col justify-between">
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-forest-950">
                        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-3">
                        <div className="text-[10px] font-bold uppercase text-forest-800">{item.category}</div>
                        <h5 className="font-serif text-sm font-bold text-forest-900 truncate">{item.title}</h5>
                        <p className="text-[11px] text-charcoal-600 line-clamp-2 mt-1">{item.caption}</p>
                      </div>
                    </div>
                    <div className="p-3 pt-0 flex justify-end">
                      <button
                        onClick={() => {
                          deleteGalleryItem(item.id);
                          triggerSuccess("Removed photograph.");
                        }}
                        className="text-xs text-red-600 hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 12: INBOX */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                  Contact Inquiries Inbox
                </h2>
                <p className="text-xs text-charcoal-500">
                  Manage incoming speaking invitations, policy advisory requests, and partnership proposals.
                </p>
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-12 text-charcoal-500 text-sm">
                  No inquiries in inbox currently.
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map(inq => (
                    <div
                      key={inq.id}
                      className={`p-6 rounded-2xl border transition-all ${
                        inq.status === 'new'
                          ? 'bg-ivory-50 border-gold-400 shadow-sm'
                          : 'bg-white border-ivory-300'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-lg font-bold text-forest-900">{inq.name}</span>
                          <span className="text-xs text-charcoal-500">({inq.organization})</span>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sage-200 text-forest-900">
                            {inq.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) => {
                              updateInquiryStatus(inq.id, e.target.value as any);
                              triggerSuccess(`Inquiry status updated to ${e.target.value}.`);
                            }}
                            className="px-3 py-1 rounded-lg text-xs font-semibold border border-ivory-300 bg-white"
                          >
                            <option value="new">New</option>
                            <option value="read">Read</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>

                          <button
                            onClick={() => {
                              if (confirm("Delete this inquiry record?")) {
                                deleteInquiry(inq.id);
                                triggerSuccess("Deleted inquiry.");
                              }
                            }}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="text-xs font-semibold text-forest-900 mb-1">
                        Subject: {inq.subject}
                      </div>

                      <div className="text-xs text-charcoal-500 mb-3">
                        Email: <a href={`mailto:${inq.email}`} className="text-forest-800 underline">{inq.email}</a> · Received: {new Date(inq.date).toLocaleString()}
                      </div>

                      <p className="text-xs text-charcoal-700 bg-ivory-100 p-4 rounded-xl border border-ivory-300 whitespace-pre-wrap leading-relaxed">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 13: SETTINGS & BACKUP */}
          {activeTab === 'settings' && (
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                  Site Settings & Data Management
                </h2>
                <p className="text-xs text-charcoal-500">
                  Configure global metadata, announcement banner, and export/import full JSON database backups.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-ivory-100 border border-ivory-300 space-y-4">
                <h3 className="font-serif text-xl font-bold text-forest-900">
                  Global Announcement Bar
                </h3>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="announcementToggle"
                    checked={settings.announcement?.enabled || false}
                    onChange={(e) => updateSettings({
                      announcement: { ...settings.announcement, enabled: e.target.checked }
                    })}
                    className="w-4 h-4 text-forest-800 rounded"
                  />
                  <label htmlFor="announcementToggle" className="text-xs font-bold text-charcoal-700">
                    Enable Top Announcement Banner on all public pages
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Announcement Text
                  </label>
                  <input
                    type="text"
                    value={settings.announcement?.text || ''}
                    onChange={(e) => updateSettings({
                      announcement: { ...settings.announcement, text: e.target.value }
                    })}
                    className="w-full px-4 py-2 rounded-xl bg-white border border-ivory-300 text-xs text-charcoal-800"
                  />
                </div>
              </div>

              {/* Data Backup & Migration */}
              <div className="p-6 rounded-2xl bg-white border border-charcoal-200 space-y-4 shadow-sm">
                <h3 className="font-serif text-xl font-bold text-forest-900">
                  Database Backup & Migration (JSON)
                </h3>
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  Export all CMS content as a structured JSON snapshot for secure offline backup or migration to Supabase / PostgreSQL.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => {
                      const json = exportDataJSON();
                      const blob = new Blob([json], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `imran-hossain-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
                      a.click();
                      triggerSuccess("Full database backup exported to JSON.");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-2 hover:bg-forest-900 shadow-sm"
                  >
                    <Download className="w-4 h-4 text-gold-400" />
                    <span>Download Full Site JSON Backup</span>
                  </button>

                  <button
                    onClick={() => {
                      const input = prompt("Paste full JSON backup content to import:");
                      if (!input) return;
                      const ok = importDataJSON(input);
                      if (ok) {
                        triggerSuccess("CMS database successfully imported and synced!");
                      } else {
                        alert("Invalid JSON data format.");
                      }
                    }}
                    className="px-5 py-2.5 rounded-xl bg-white border border-ivory-300 text-charcoal-700 text-xs font-semibold flex items-center gap-2 hover:bg-ivory-100 shadow-sm"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Import JSON Backup</span>
                  </button>

                  <button
                    onClick={() => {
                      if (confirm("Reset all content to verified default credentials? This will restore original verified records.")) {
                        resetAllToDefault();
                        triggerSuccess("Reset all CMS records to verified defaults.");
                      }
                    }}
                    className="px-5 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-semibold hover:bg-red-100"
                  >
                    Reset All to Verified Default
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};
