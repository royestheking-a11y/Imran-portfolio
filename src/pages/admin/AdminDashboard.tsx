import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { ImageUploadField } from './ImageUploadField';
import { Modal } from '../../components/common/Modal';
import { ContentEditor, Fields, cleanValues } from './ContentEditor';
import { fields, profileFields, settingsFields } from './editorFields';
import { defaultContent, isPublicContent } from '../../data/cmsData';
import type { ContactInquiry, Profile, SiteSettings } from '../../types';
import {
  LayoutDashboard,
  LogOut,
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
const collections = {
  experiences: fields.experience,
  engagements: fields.representation,
  projects: fields.projects,
  awards: fields.awards,
  education: fields.education,
  training: fields.training,
  leadership: fields.leadership,
  publications: fields.media,
  gallery: fields.gallery,
  metrics: fields.metrics,
};
type Collection = keyof typeof collections;
type RecordEntry = { id: string } & Record<string, unknown>;

interface AdminDashboardProps {
  navigate: (path: string) => void;
  username: string;
  logout: () => void;
  logoutPending: boolean;
  authError: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ navigate, username, logout, logoutPending, authError }) => {
  const { saveDraft, inquiries, publishVersion, updatePublishVersion, resetHostedDraft, contentLoading, contentError, ...content } = useCMS();
  const {
    profile, metrics, experiences, engagements, projects, awards, education, training,
    leadership, publications, gallery, sections, settings,
  } = content;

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
  const [successBanner, setSuccessBanner] = useState('');
  const [error, setError] = useState('');
  const [editor, setEditor] = useState<{ collection: Collection; id?: string; title: string } | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [backup, setBackup] = useState<(typeof content & { inquiries?: ContactInquiry[] }) | null>(null);
  const [pendingDelete, setPendingDelete] = useState<{ action: () => void; title: string } | null>(null);
  const [profileForm, setProfileForm] = useState(profile);
  const [settingsForm, setSettingsForm] = useState(settings);

  const triggerSuccess = (message: string) => {
    setError('');
    setSuccessBanner(message);
  };
  const run = (action: () => void) => {
    try {
      action();
    } catch (error) {
      setSuccessBanner('');
      setError(error instanceof Error ? error.message : 'Could not save changes.');
    }
  };

  const openEditor = (collection: Collection, title: string, id?: string) => setEditor({ collection, title, id });
  const getRecords = (collection: Collection) => content[collection] as unknown as RecordEntry[];
  const editorFields = editor ? collections[editor.collection].map(field =>
    field.key === 'slug' && !editor.id ? { ...field, required: false, label: 'URL slug (optional)' } : field
  ) : [];
  const confirmRemove = (collection: Collection, id: string, title: string) => {
    setPendingDelete({
      title,
      action: () => {
        saveDraft({ [collection]: getRecords(collection).filter(record => record.id !== id) });
        triggerSuccess('Record removed from the local draft.');
      },
    });
  };

  const updateSection = (id: string, update: Partial<(typeof sections)[number]>) => run(() => {
    saveDraft({ sections: sections.map(section => section.id === id ? { ...section, ...update } : section) });
  });
  const reorderSection = (id: string, offset: number) => run(() => {
    const ordered = [...sections].sort((a, b) => a.order - b.order);
    const index = ordered.findIndex(section => section.id === id);
    const target = index + offset;
    if (index < 0 || target < 0 || target >= ordered.length) return;
    [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
    saveDraft({ sections: ordered.map((section, position) => ({ ...section, order: position + 1 })) });
  });

  const updateSettingsForm = (update: Partial<SiteSettings>) => setSettingsForm(previous => ({ ...previous, ...update }));
  const updateTab = (tab: TabKey) => {
    setError('');
    setSuccessBanner('');
    setActiveTab(tab);
  };

  const publish = async () => {
    setPublishing(true);
    setError('');
    setSuccessBanner('');
    try {
      const response = await fetch('/__portfolio/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Portfolio-Action': 'publish', ...(publishVersion ? { 'If-Match': publishVersion } : {}) },
        body: JSON.stringify(content),
      });
      if (!response.ok) throw new Error(await response.text());
      if (import.meta.env.PROD) {
        const { version } = await response.json();
        updatePublishVersion(version);
        triggerSuccess('Changes published to the live portfolio.');
      } else {
        triggerSuccess('Draft published to this workspace. Build and deploy to update the live site.');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not publish changes.');
    } finally {
      setPublishing(false);
    }
  };

  // Quick Stats
  const newInquiriesCount = inquiries.filter(i => i.status === 'new').length;

  const contentTabs = [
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
  ];
  const operationsTabs = [
    { id: 'inbox', label: 'Contact Inquiries' },
    { id: 'settings', label: 'Site Settings & Backup' },
  ];

  return (
    <div className="min-h-screen bg-charcoal-50 text-charcoal-800 flex flex-col">
      {/* Top Admin Bar */}
      <header className="bg-forest-950 text-ivory-100 border-b border-forest-900 sticky top-0 z-30 px-4 sm:px-6 py-3">
        <div className="max-w-site mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-forest-800 text-gold-300 flex items-center justify-center font-serif font-bold text-sm border border-gold-400/20">
              IH
            </div>
            <div>
              <span className="font-serif text-lg font-bold tracking-tight text-white block leading-tight">
                Imran CMS
              </span>
              <span className="text-[10px] uppercase font-semibold text-gold-400 tracking-wider">
                Content Studio · Local Draft
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-800 hover:bg-forest-700 text-ivory-100 transition-colors border border-forest-700"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Public Site</span>
            </button>
            <button type="button" onClick={logout} disabled={logoutPending}
              className="inline-flex items-center gap-1.5 rounded-lg border border-forest-700 px-3 py-1.5 text-xs font-semibold text-ivory-100 hover:bg-forest-800 disabled:opacity-50">
              <LogOut size={14} aria-hidden="true" /> {logoutPending ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </div>
      </header>

      {/* Success Notification Bar */}
      {successBanner && (
        <div role="status" className="bg-emerald-700 text-white text-xs py-2 px-4 flex items-center justify-center gap-2 font-medium animate-fadeIn">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successBanner}</span>
        </div>
      )}

      {(error || authError) && <p role="alert" className="bg-red-100 px-4 py-2 text-center text-sm text-red-800">{error || authError}</p>}

      {/* Main Admin Workspace with Sidebar */}
      <div className="flex-1 max-w-site mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
        
        <div className="min-w-0 rounded-xl border border-ivory-300 bg-white p-3 lg:hidden">
          <label htmlFor="admin-section" className="block text-xs font-semibold text-charcoal-600">Admin section</label>
          <select id="admin-section" value={activeTab} onChange={event => updateTab(event.target.value as TabKey)}
            className="mt-1 w-full rounded-lg border border-ivory-400 bg-ivory-100 px-3 py-2.5 text-sm font-semibold text-forest-900">
            <optgroup label="Content sections">
              {contentTabs.map(tab => <option key={tab.id} value={tab.id}>{tab.label}</option>)}
            </optgroup>
            <optgroup label="Operations and inquiries">
              {operationsTabs.map(tab => <option key={tab.id} value={tab.id}>{tab.label}</option>)}
            </optgroup>
          </select>
        </div>
        {/* Admin Navigation Sidebar */}
        <aside aria-label="Admin sections" className="hidden min-w-0 lg:col-span-3 lg:block">
          <div className="space-y-1 rounded-2xl border border-charcoal-200/80 bg-white p-3 shadow-subtle lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto">
            <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-charcoal-400">
              Content Sections
            </div>

            {contentTabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => updateTab(tab.id as TabKey)}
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
              aria-current={activeTab === 'inbox' ? 'true' : undefined}
              onClick={() => updateTab('inbox')}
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
              aria-current={activeTab === 'settings' ? 'true' : undefined}
              onClick={() => updateTab('settings')}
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
        <div className="min-w-0 [overflow-wrap:anywhere] lg:col-span-9 bg-white rounded-3xl border border-charcoal-200/80 p-4 sm:p-7 shadow-subtle min-h-[600px]">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ivory-300 pb-5">
                <div>
                  <h1 className="font-serif text-3xl leading-tight tracking-tight text-forest-950 sm:text-5xl">Content Studio Overview</h1>
                  <p className="mt-2 text-sm text-charcoal-600">Manage portfolio content and review recent inquiries.</p>
                </div>
                <div className="flex min-w-0 items-center gap-2 rounded-full bg-sage-100 px-3 py-1.5 text-xs font-semibold text-forest-900">
                  <User size={14} aria-hidden="true" /> <span className="break-all">{username}</span>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-4">
                {[
                  { label: 'Total records', value: (Object.keys(collections) as Collection[]).reduce((count, collection) => count + getRecords(collection).length, 0), icon: Layers },
                  { label: 'Global engagements', value: engagements.length, icon: Globe },
                  { label: 'Beneficiaries', value: metrics.find(metric => metric.label.toLowerCase().includes('beneficiaries'))?.value ?? '—', icon: Users },
                  { label: 'Inquiries', value: inquiries.length, icon: Inbox, detail: `${newInquiriesCount} pending review` },
                ].map(({ label, value, icon: Icon, detail }) => (
                  <div key={label} className="rounded-2xl border border-ivory-300 bg-ivory-100 p-3 sm:p-4">
                    <Icon size={18} className="mb-3 text-forest-700" aria-hidden="true" />
                    <dt className="text-xs font-semibold text-charcoal-600">{label}</dt>
                    <dd className="mt-1 font-serif text-3xl leading-none text-forest-950">{value}</dd>
                    {detail && <dd className="mt-2 text-xs text-forest-700">{detail}</dd>}
                  </div>
                ))}
              </dl>

              {/* Quick action buttons */}
              <div className="p-6 rounded-2xl bg-forest-900 text-ivory-100 space-y-4">
                <h2 className="font-serif text-xl font-bold text-white">
                  Quick Content Actions
                </h2>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => { updateTab('experience'); openEditor('experiences', 'Add Career Role'); }}
                    className="px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-xs font-semibold text-ivory-100 transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                    <span>Add Career Role</span>
                  </button>
                  <button
                    onClick={() => { updateTab('representation'); openEditor('engagements', 'Add UN Delegation'); }}
                    className="px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-xs font-semibold text-ivory-100 transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                    <span>Add UN Delegation</span>
                  </button>
                  <button
                    onClick={() => { updateTab('projects'); openEditor('projects', 'Add Case Study'); }}
                    className="px-4 py-2.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-xs font-semibold text-ivory-100 transition-colors flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold-400" />
                    <span>Add Case Study</span>
                  </button>
                  <button
                    onClick={() => updateTab('inbox')}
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
                  <h2 className="font-serif text-lg font-bold text-forest-900">
                    Latest Collaboration Inquiries
                  </h2>
                  <button
                    onClick={() => updateTab('inbox')}
                    className="text-xs font-semibold text-forest-800 hover:underline"
                  >
                    View All Inquiries
                  </button>
                </div>

                <div className="space-y-3">
                  {inquiries.slice(0, 3).map(inq => (
                    <div
                      key={inq.id}
                      className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-ivory-300 bg-ivory-100 p-4 text-xs"
                    >
                      <div>
                        <div className="mb-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="font-bold text-forest-900">{inq.name}</span>
                          <span className="text-charcoal-400">({inq.organization})</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-sage-200 text-forest-900">
                            {inq.category}
                          </span>
                        </div>
                        <div className="mt-1 text-charcoal-700">{inq.subject}</div>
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
                  Reorder homepage sections, change their text, or hide them. Changes save to your local draft as you edit.
                </p>
              </div>

              <div className="space-y-3">
                {[...sections].sort((a, b) => a.order - b.order).map((sec, idx) => (
                  <div
                    key={sec.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-ivory-300 bg-ivory-100 p-3 sm:p-4 xl:flex-row xl:items-start"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <span className="w-7 h-7 rounded-lg bg-forest-800 text-gold-300 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {sec.order}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-forest-900 text-sm">{sec.name}</h3>
                        <input
                          type="text"
                          value={sec.customHeading || ''}
                          onChange={(e) => updateSection(sec.id, { customHeading: e.target.value })}
                          aria-label={`${sec.name} title`}
                          placeholder="Section Title"
                          className="mt-1 px-3 py-1 rounded-lg bg-white border border-ivory-300 text-sm text-charcoal-800 w-full"
                        />
                        <input
                          type="text"
                          aria-label={`${sec.name} subtitle`}
                          value={sec.customSubtitle || ''}
                          onChange={event => updateSection(sec.id, { customSubtitle: event.target.value })}
                          placeholder="Section Subtitle"
                          className="mt-1 w-full rounded-lg border border-ivory-300 bg-white px-3 py-1 text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 self-end xl:self-start">
                      {/* Reorder Buttons */}
                      <button
                        onClick={() => reorderSection(sec.id, -1)}
                        disabled={idx === 0}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-600 hover:text-forest-900 disabled:opacity-30"
                        aria-label={`Move ${sec.name} up`}
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => reorderSection(sec.id, 1)}
                        disabled={idx === sections.length - 1}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-600 hover:text-forest-900 disabled:opacity-30"
                        aria-label={`Move ${sec.name} down`}
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      {/* Visibility Toggle */}
                      <button
                        aria-label={`Show ${sec.name}`}
                        aria-pressed={sec.isEnabled}
                        onClick={() => updateSection(sec.id, { isEnabled: !sec.isEnabled })}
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
              <section className="space-y-3 border-t border-ivory-300 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-bold text-forest-900">Impact Metrics</h3>
                  <button className="flex items-center gap-1 rounded-lg bg-forest-800 px-3 py-2 text-xs font-semibold text-white" onClick={() => openEditor('metrics', 'Add Impact Metric')}><Plus size={14} /> Add Metric</button>
                </div>
                {[...metrics].sort((a, b) => a.order - b.order).map(metric => (
                  <div key={metric.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ivory-300 bg-ivory-100 p-3 text-sm">
                    <span><strong>{metric.value}</strong> {metric.label}</span>
                    <div className="flex gap-2">
                      <button className="rounded-lg border border-ivory-300 bg-white px-3 py-1 text-xs" onClick={() => openEditor('metrics', `Edit ${metric.label}`, metric.id)}>Edit</button>
                      <button className="px-2 text-xs text-red-700" onClick={() => confirmRemove('metrics', metric.id, metric.label)}>Delete</button>
                    </div>
                  </div>
                ))}
              </section>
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
                    <label htmlFor="profile-name" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="profile-name"
                      value={profileForm.name}
                      onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>

                  <div>
                    <label htmlFor="profile-location" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      id="profile-location"
                      value={profileForm.location}
                      onChange={e => setProfileForm({ ...profileForm, location: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="profile-heroHeadline" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    id="profile-heroHeadline"
                      value={profileForm.heroHeadline}
                    onChange={e => setProfileForm({ ...profileForm, heroHeadline: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                  />
                </div>

                <div>
                  <label htmlFor="profile-heroSubheadline" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Hero Subheadline
                  </label>
                  <textarea
                    rows={2}
                    id="profile-heroSubheadline"
                      value={profileForm.heroSubheadline}
                    onChange={e => setProfileForm({ ...profileForm, heroSubheadline: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 leading-relaxed"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <ImageUploadField label="Hero background image" value={profileForm.heroBgImage}
                    onChange={path => setProfileForm(previous => ({ ...previous, heroBgImage: path }))} />
                  <ImageUploadField label="About portrait" value={profileForm.secondaryPortraitUrl}
                    onChange={path => setProfileForm(previous => ({ ...previous, secondaryPortraitUrl: path }))} />
                </div>

                <div>
                  <label htmlFor="profile-bioShort" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Short Biography (100–150 words)
                  </label>
                  <textarea
                    rows={3}
                    id="profile-bioShort"
                      value={profileForm.bioShort}
                    onChange={e => setProfileForm({ ...profileForm, bioShort: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800 leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="profile-mission" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Mission Statement
                    </label>
                    <textarea
                      rows={3}
                      id="profile-mission"
                      value={profileForm.mission}
                      onChange={e => setProfileForm({ ...profileForm, mission: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>

                  <div>
                    <label htmlFor="profile-vision" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Vision Statement
                    </label>
                    <textarea
                      rows={3}
                      id="profile-vision"
                      value={profileForm.vision}
                      onChange={e => setProfileForm({ ...profileForm, vision: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="profile-email" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      id="profile-email"
                      value={profileForm.email}
                      onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>

                  <div>
                    <label htmlFor="profile-linkedin" className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="text"
                      id="profile-linkedin"
                      value={profileForm.linkedin}
                      onChange={e => setProfileForm({ ...profileForm, linkedin: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-xs text-charcoal-800"
                    />
                  </div>
                </div>

                {[
                  { title: 'Biography and page introductions', keys: ['titles', 'tagline', 'bioFull', 'aboutHeadline', 'aboutIntro', 'contactHeadline', 'contactIntro'] },
                  { title: 'Leadership principles and focus areas', keys: ['values', 'focusAreas'] },
                  { title: 'Photos, contact details and links', keys: ['portraitUrl', 'aboutImages', 'phone', 'twitter', 'instagram', 'github', 'cvUrl'] },
                ].map(group => (
                  <details key={group.title} className="rounded-xl border border-ivory-300 bg-ivory-100">
                    <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-forest-900">{group.title}</summary>
                    <div className="border-t border-ivory-300 p-4">
                      <Fields fields={profileFields.filter(field => group.keys.includes(field.key))}
                        values={{ ...profileForm }} onChange={values => setProfileForm(values as unknown as Profile)} />
                    </div>
                  </details>
                ))}
                <div className="pt-4">
                  <button
                    onClick={() => run(() => {
                      if (document.querySelector('[data-image-uploading]')) throw new Error('Wait for the image upload to finish before saving.');
                      const cleaned = cleanValues(profileFields, { ...profileForm }) as unknown as Profile;
                      saveDraft({ profile: { ...cleaned, focusAreas: cleaned.focusAreas.map(area => ({ ...area, id: area.id || crypto.randomUUID() })) } });
                      triggerSuccess('Profile changes saved to the local draft.');
                    })}
                    className="px-6 py-3 rounded-xl bg-forest-800 text-ivory-100 font-semibold text-xs hover:bg-forest-900 transition-colors shadow-sm flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 text-gold-400" />
                    <span>Save Profile Changes</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Experience Manager
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Add and edit career positions, organizations, and verified outcomes.
                  </p>
                </div>

                <button
                  onClick={() => openEditor('experiences', 'Add Experience')}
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
                        onClick={() => openEditor('experiences', `Edit ${exp.role}`, exp.id)}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-700 hover:text-forest-900 text-xs flex items-center gap-1"
                        title="Edit Role"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => confirmRemove('experiences', exp.id, exp.role)} aria-label={`Delete ${exp.role}`}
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
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Global Representation Manager
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage international summits, UN delegations (COP27, COP28, UNGA 79, UNEP OEWG-3), and speeches.
                  </p>
                </div>

                <button
                  onClick={() => openEditor('engagements', 'Add Engagement')}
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
                        onClick={() => openEditor('engagements', `Edit ${eng.title}`, eng.id)}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-700 hover:text-forest-900 text-xs flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => confirmRemove('engagements', eng.id, eng.title)} aria-label={`Delete ${eng.title}`}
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
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Projects & Impact Manager
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage case studies, beneficiaries, objectives, and verified field metrics.
                  </p>
                </div>

                <button
                  onClick={() => openEditor('projects', 'Add Project')}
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
                        onClick={() => openEditor('projects', `Edit ${proj.title}`, proj.id)}
                        className="p-2 rounded-lg bg-white border border-ivory-300 text-charcoal-700 hover:text-forest-900 text-xs flex items-center gap-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => confirmRemove('projects', proj.id, proj.title)} aria-label={`Delete ${proj.title}`}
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
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Awards & Fellowships
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage distinctions, issuing agencies, dates, and verification references.
                  </p>
                </div>

                <button
                  onClick={() => openEditor('awards', 'Add Award')}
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
                      <div className="flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => openEditor('awards', `Edit ${award.title}`, award.id)} aria-label={`Edit ${award.title}`}
                        className="flex items-center gap-1 rounded-lg border border-ivory-300 bg-white p-2 text-xs text-forest-900">
                        <Edit2 className="w-3.5 h-3.5" /><span>Edit</span>
                      </button>
                      <button
                        onClick={() => confirmRemove('awards', award.id, award.title)} aria-label={`Delete ${award.title}`}
                        className="p-2 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-bold text-forest-900">Academic Degrees</h3>
                  <button className="flex items-center gap-1 rounded-lg bg-forest-800 px-3 py-1.5 text-xs font-semibold text-white" onClick={() => openEditor('education', 'Add Degree')}>
                    <Plus className="w-3.5 h-3.5" /> Add Degree
                  </button>
                </div>
                {education.map(edu => (
                  <div key={edu.id} className="p-5 rounded-2xl bg-ivory-100 border border-ivory-300 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-forest-900">{edu.degree}</h4>
                        <div className="text-xs text-charcoal-600">{edu.institution} ({edu.period})</div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => openEditor('education', `Edit ${edu.degree}`, edu.id)} aria-label={`Edit ${edu.degree}`} className="rounded-lg border border-ivory-300 bg-white p-2 text-xs">Edit</button>
                        <button onClick={() => confirmRemove('education', edu.id, edu.degree)} aria-label={`Delete ${edu.degree}`} className="rounded-lg p-2 text-red-700 hover:bg-red-50"><Trash2 size={14} /></button>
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
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-serif text-xl font-bold text-forest-900">Executive Certifications</h3>
                  <button
                    onClick={() => openEditor('training', 'Add Training')}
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
                      <div className="flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => openEditor('training', `Edit ${tr.title}`, tr.id)} aria-label={`Edit ${tr.title}`}
                        className="flex items-center gap-1 rounded-lg border border-ivory-300 bg-white p-2 text-xs text-forest-900">
                        <Edit2 className="w-3.5 h-3.5" /><span>Edit</span>
                      </button>
                      <button
                        onClick={() => confirmRemove('training', tr.id, tr.title)} aria-label={`Delete ${tr.title}`}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: LEADERSHIP */}
          {activeTab === 'leadership' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Leadership & Volunteering
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage civic engagements, youth leadership networks, and grassroots volunteer programs.
                  </p>
                </div>

                <button
                  onClick={() => openEditor('leadership', 'Add Organization')}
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
                    <div className="flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => openEditor('leadership', `Edit ${item.organization}`, item.id)} aria-label={`Edit ${item.organization}`}
                        className="flex items-center gap-1 rounded-lg border border-ivory-300 bg-white p-2 text-xs text-forest-900">
                        <Edit2 className="w-3.5 h-3.5" /><span>Edit</span>
                      </button>
                      <button
                      onClick={() => confirmRemove('leadership', item.id, item.organization)} aria-label={`Delete ${item.organization}`}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 10: MEDIA & PUBLICATIONS */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Media & Publications
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Add speeches, policy briefs, articles, and interviews.
                  </p>
                </div>

                <button
                  onClick={() => openEditor('publications', 'Add Publication')}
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
                    <div className="flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => openEditor('publications', `Edit ${pub.title}`, pub.id)} aria-label={`Edit ${pub.title}`}
                        className="flex items-center gap-1 rounded-lg border border-ivory-300 bg-white p-2 text-xs text-forest-900">
                        <Edit2 className="w-3.5 h-3.5" /><span>Edit</span>
                      </button>
                      <button
                      onClick={() => confirmRemove('publications', pub.id, pub.title)} aria-label={`Delete ${pub.title}`}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 11: GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-forest-900 mb-1">
                    Photo & Media Gallery
                  </h2>
                  <p className="text-xs text-charcoal-500">
                    Manage documentary fieldwork photography and summit archives.
                  </p>
                </div>

                <button
                  onClick={() => openEditor('gallery', 'Add Photo')}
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
                        <img src={item.imageUrl || undefined} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-3">
                        <div className="text-[10px] font-bold uppercase text-forest-800">{item.category}</div>
                        <h5 className="font-serif text-sm font-bold text-forest-900 truncate">{item.title}</h5>
                        <p className="text-[11px] text-charcoal-600 line-clamp-2 mt-1">{item.caption}</p>
                      </div>
                    </div>
                    <div className="p-3 pt-0 flex justify-end">
                      <div className="flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => openEditor('gallery', `Edit ${item.title}`, item.id)} aria-label={`Edit ${item.title}`}
                        className="flex items-center gap-1 rounded-lg border border-ivory-300 bg-white p-2 text-xs text-forest-900">
                        <Edit2 className="w-3.5 h-3.5" /><span>Edit</span>
                      </button>
                      <button
                        onClick={() => confirmRemove('gallery', item.id, item.title)} aria-label={`Delete ${item.title}`}
                        className="text-xs text-red-600 hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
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
                  Review saved inquiries. New inquiries go to the email address in Site Settings.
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
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif text-lg font-bold text-forest-900">{inq.name}</span>
                          <span className="text-xs text-charcoal-500">({inq.organization})</span>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sage-200 text-forest-900">
                            {inq.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${inq.subject}`}
                            value={inq.status}
                            onChange={(e) => {
                              const status = e.target.value as ContactInquiry['status'];
                              run(() => {
                                saveDraft({ inquiries: inquiries.map(item => item.id === inq.id ? { ...item, status } : item) });
                                triggerSuccess(`Inquiry status updated to ${status}.`);
                              });
                            }}
                            className="px-3 py-1 rounded-lg text-xs font-semibold border border-ivory-300 bg-white"
                          >
                            <option value="new">New</option>
                            <option value="read">Read</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>

                          <button
                            aria-label={`Delete inquiry: ${inq.subject}`}
                            onClick={() => setPendingDelete({
                              title: inq.subject,
                              action: () => {
                                saveDraft({ inquiries: inquiries.filter(item => item.id !== inq.id) });
                                triggerSuccess('Inquiry removed.');
                              },
                            })}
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
                    checked={settingsForm.announcement?.enabled || false}
                    onChange={(e) => updateSettingsForm({
                      announcement: { ...settingsForm.announcement, enabled: e.target.checked }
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
                    value={settingsForm.announcement?.text || ''}
                    onChange={(e) => updateSettingsForm({
                      announcement: { ...settingsForm.announcement, text: e.target.value }
                    })}
                    className="w-full px-4 py-2 rounded-xl bg-white border border-ivory-300 text-xs text-charcoal-800"
                  />
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-ivory-300 bg-ivory-100 p-6">
                <h3 className="font-serif text-xl font-bold text-forest-900">Site Details</h3>
                <Fields fields={settingsFields.filter(field => !['announcementEnabled', 'announcementText'].includes(field.key))}
                  values={{ ...settingsForm, announcementBadge: settingsForm.announcement.badge, announcementLink: settingsForm.announcement.linkUrl }}
                  onChange={values => {
                    const { announcementBadge, announcementLink, ...rest } = values;
                    setSettingsForm({ ...rest as unknown as SiteSettings, announcement: {
                      ...settingsForm.announcement, badge: String(announcementBadge), linkUrl: String(announcementLink),
                    } });
                  }} />
              </div>
              <button className="rounded-xl bg-forest-800 px-5 py-2.5 text-xs font-semibold text-white" onClick={() => run(() => {
                const { announcementBadge, announcementLink, ...cleaned } = cleanValues(settingsFields, {
                  ...settingsForm, announcementBadge: settingsForm.announcement.badge, announcementLink: settingsForm.announcement.linkUrl,
                });
                saveDraft({ settings: {
                  ...cleaned as unknown as SiteSettings,
                  announcement: { ...settingsForm.announcement, badge: String(announcementBadge), linkUrl: String(announcementLink) },
                } });
                triggerSuccess('Site settings saved to the local draft.');
              })}>Save Site Settings</button>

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
                      const json = JSON.stringify({ ...content, inquiries }, null, 2);
                      const blob = new Blob([json], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `imran-hossain-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
                      a.click();
                      setTimeout(() => URL.revokeObjectURL(url), 1000);
                      triggerSuccess("Full database backup exported to JSON.");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-forest-800 text-ivory-100 text-xs font-semibold flex items-center gap-2 hover:bg-forest-900 shadow-sm"
                  >
                    <Download className="w-4 h-4 text-gold-400" />
                    <span>Download Full Site JSON Backup</span>
                  </button>

                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-ivory-300 bg-white px-5 py-2.5 text-xs font-semibold text-charcoal-700 hover:bg-ivory-100 focus-within:ring-2 focus-within:ring-forest-800">
                    <Upload className="w-4 h-4" /> Import JSON Backup
                    <input type="file" className="sr-only" accept=".json,application/json" onChange={async event => {
                      const file = event.target.files?.[0];
                      event.target.value = '';
                      if (!file) return;
                      setBackup(null);
                      setSuccessBanner('');
                      try {
                        const parsed: unknown = JSON.parse(await file.text());
                        if (!isPublicContent(parsed)) throw new Error('Invalid backup file.');
                        setBackup(parsed);
                        setError('');
                      } catch {
                        setError('Could not read a valid JSON backup. The draft is unchanged.');
                      }
                    }} />
                  </label>

                  <button
                    onClick={() => setPendingDelete({
                      title: 'Reset the local draft to the original content?',
                      action: () => {
                        saveDraft(defaultContent);
                        setSettingsForm(defaultContent.settings);
                        setProfileForm(defaultContent.profile);
                        triggerSuccess('Local draft reset.');
                      },
                    })}
                    className="px-5 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-semibold hover:bg-red-100"
                  >
                    Reset Local Draft
                  </button>
                </div>
                <button className="rounded-xl bg-forest-800 px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50" onClick={publish} disabled={publishing}>
                  {publishing ? 'Publishing…' : 'Publish Draft'}
                </button>
                <p className="text-xs text-charcoal-600">
                  {import.meta.env.PROD ? 'Publishing updates the live portfolio. Inquiries stay in this browser.' : 'Publishing saves public content for the next production build. Inquiries stay in the local archive.'}
                </p>
                {import.meta.env.PROD && <button className="block text-xs font-semibold text-forest-800 underline" onClick={() => setPendingDelete({
                  title: 'Replace this browser’s draft with the live portfolio?',
                  action: () => {
                    const live = resetHostedDraft();
                    setProfileForm(live.profile);
                    setSettingsForm(live.settings);
                    triggerSuccess('Loaded the live portfolio.');
                  },
                })}>Load Live Content</button>}
                {backup && <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span>Replace the local draft with this backup?</span>
                  <button className="rounded-lg bg-forest-800 px-3 py-2 font-semibold text-white" onClick={() => run(() => {
                    saveDraft(backup);
                    setSettingsForm(backup.settings);
                    setProfileForm(backup.profile);
                    setBackup(null);
                    triggerSuccess('Backup restored.');
                  })}>Restore Backup</button>
                  <button className="rounded-lg border border-ivory-300 px-3 py-2" onClick={() => setBackup(null)}>Cancel</button>
                </div>}

              </div>
            </div>
          )}

        </div>
      </div>
      {editor && (
        <Modal isOpen title={editor.title} onClose={() => setEditor(null)}>
          <ContentEditor key={`${editor.collection}-${editor.id ?? 'new'}`} fields={editorFields}
            initial={getRecords(editor.collection).find(record => record.id === editor.id) ?? {
              ...(collections[editor.collection].some(field => field.key === 'year') ? { year: new Date().getFullYear() } : {}),
            }}
            onCancel={() => setEditor(null)}
            onSave={values => {
              const records = getRecords(editor.collection);
              const id = editor.id ?? crypto.randomUUID();
              if (typeof values.slug === 'string') {
                const entered = values.slug.trim();
                const slug = (entered || String(values.title)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                if (entered && !slug) throw new Error('Enter a URL slug with letters or numbers.');
                const base = slug || 'record';
                const duplicate = records.some(entry => entry.id !== id && entry.slug === base);
                if (entered && duplicate) throw new Error('This URL slug is already in use.');
                values.slug = duplicate ? `${base}-${id.slice(0, 8)}` : base;
              }
              const record = { ...values, id };
              saveDraft({ [editor.collection]: editor.id ? records.map(entry => entry.id === id ? record : entry) : [record, ...records] });
              setEditor(null);
              triggerSuccess('Record saved to the local draft.');
            }} />
        </Modal>
      )}
      {pendingDelete && (
        <Modal isOpen title="Confirm change" onClose={() => setPendingDelete(null)}>
          <p className="mb-4 text-sm">{pendingDelete.title}</p>
          <div className="flex gap-2">
            <button className="rounded-lg bg-red-800 px-4 py-2 text-xs font-semibold text-white" onClick={() => {
              const { action } = pendingDelete;
              setPendingDelete(null);
              run(action);
            }}>Confirm</button>
            <button className="rounded-lg border border-ivory-300 px-4 py-2 text-xs" onClick={() => setPendingDelete(null)}>Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  );
};
