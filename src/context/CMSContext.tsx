import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultContent, isPublicContent, pickPublicContent, type PublicContent } from '../data/cmsData';
import publishedSnapshot from '../data/published.json';
import type { ContactInquiry } from '../types';

const published: PublicContent = isPublicContent(publishedSnapshot) ? publishedSnapshot : defaultContent;
type Draft = PublicContent & { inquiries: ContactInquiry[] };
type CMSContextType = Draft & {
  saveDraft: (update: Partial<Draft>) => void;
  publishVersion: string | null;
  updatePublishVersion: (version: string | null) => void;
  resetHostedDraft: () => Draft;
  contentLoading: boolean;
  contentError: boolean;
};

const CMSContext = createContext<CMSContextType | undefined>(undefined);
const draftKey = 'imran_cms_draft';
const oldKey = 'imran_cms_v3_data';

function readJSON(content: string | null) {
  try {
    return content ? JSON.parse(content) : undefined;
  } catch {
    return undefined;
  }
}

function loadDraft(): Draft {
  const baseline = { ...published, inquiries: [] };
  if (!import.meta.env.DEV) return baseline;

  try {
    const saved = readJSON(localStorage.getItem(draftKey));
    if (isPublicContent(saved)) return { ...saved, inquiries: readInquiries(saved) };

    const legacy = Object.fromEntries(
      Object.keys(baseline).map(key => [key, readJSON(localStorage.getItem(`${oldKey}_${key}`)) ?? baseline[key as keyof Draft]])
    );
    if (!isPublicContent(legacy)) return baseline;
    const legacyHeadings: Record<string, string> = {
      hero: 'Advancing Climate Action. Empowering the Next Generation.',
      metrics: 'Measurable Grassroots & Multilateral Impact',
      about: 'Climate Leadership Grounded in Grassroots Reality',
      focus: 'Strategic Pillars of Action',
      representation: 'Multilateral Advocacy & UN Representation',
      projects: 'Field Case Studies & Innovations',
      awards: 'Verified Awards & Fellowships',
      media: 'Insights, Speeches & Policy Briefs',
      cta: 'Partner With Imran Hossain',
    };
    return {
      ...legacy,
      sections: legacy.sections.map(section => section.customHeading === legacyHeadings[section.id]
        ? { ...section, customHeading: undefined } : section),
      inquiries: readInquiries(legacy),
    };
  } catch {
    return baseline;
  }
}

function readInquiries(value: object): ContactInquiry[] {
  const entries = 'inquiries' in value ? value.inquiries : undefined;
  if (!Array.isArray(entries)) return [];
  const keys = ['id', 'name', 'email', 'organization', 'category', 'subject', 'message', 'date', 'status'];
  return entries.filter(item => item && keys.every(key => typeof item[key] === 'string'));
}

const hostedDraftKey = 'imran_cms_hosted_draft';

function readHostedDraft() {
  try {
    const saved = readJSON(localStorage.getItem(hostedDraftKey));
    return saved && isPublicContent(saved.draft)
      && (saved.version === null || typeof saved.version === 'string')
      ? { draft: { ...saved.draft, inquiries: readInquiries(saved.draft) }, version: saved.version as string | null }
      : null;
  } catch {
    return null;
  }
}

export function CMSProvider({ children, hostedDraft = false }: { children: ReactNode; hostedDraft?: boolean }) {
  const parent = useContext(CMSContext);
  const source = hostedDraft && parent ? { ...pickPublicContent(parent), inquiries: [] } : { ...published, inquiries: [] };
  const [saved] = useState(() => hostedDraft ? readHostedDraft() : null);
  const [draft, setDraft] = useState<Draft>(() => saved?.draft ?? (hostedDraft ? source : loadDraft()));
  const [publishVersion, setPublishVersion] = useState<string | null>(() => saved ? saved.version : parent?.publishVersion ?? null);
  const [contentLoading, setContentLoading] = useState(import.meta.env.PROD && !hostedDraft);
  const [contentError, setContentError] = useState(false);

  useEffect(() => {
    if (import.meta.env.DEV || hostedDraft) return;
    const controller = new AbortController();
    const refresh = async () => {
      try {
        const response = await fetch('/__portfolio/content', { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Hosted content unavailable.');
        const { content, version } = await response.json();
        if (controller.signal.aborted) return;
        if (content !== null && !isPublicContent(content)) throw new Error('Invalid hosted content.');
        setDraft({ ...(content ?? published), inquiries: [] });
        setPublishVersion(typeof version === 'string' ? version : null);
        setContentError(false);
      } catch {
        if (!controller.signal.aborted) setContentError(true);
      } finally {
        if (!controller.signal.aborted) setContentLoading(false);
      }
    };
    void refresh();
    window.addEventListener('portfolio:published', refresh);
    return () => {
      controller.abort();
      window.removeEventListener('portfolio:published', refresh);
    };
  }, [hostedDraft]);

  useEffect(() => {
    if (!import.meta.env.DEV && !hostedDraft) return;
    const sync = (event: StorageEvent) => {
      if (hostedDraft && event.key === hostedDraftKey) {
        const next = readHostedDraft();
        if (next) {
          setDraft(next.draft);
          setPublishVersion(next.version);
        }
      } else if (import.meta.env.DEV && event.key === draftKey && event.newValue) {
        const next = readJSON(event.newValue);
        if (isPublicContent(next)) setDraft({ ...next, inquiries: readInquiries(next) });
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [hostedDraft]);

  const saveDraft = (update: Partial<Draft>) => {
    const current = hostedDraft ? readHostedDraft() : null;
    const latest = hostedDraft ? current?.draft ?? draft : loadDraft();
    const next: Draft = { ...latest, ...update, inquiries: readInquiries(update.inquiries === undefined ? latest : update) };
    if (!isPublicContent(next)) throw new Error('The content has invalid fields or duplicate project URLs. Check the changes and try again.');
    if (hostedDraft) {
      localStorage.setItem(hostedDraftKey, JSON.stringify({ draft: next, version: current ? current.version : publishVersion }));
    } else if (import.meta.env.DEV) {
      localStorage.setItem(draftKey, JSON.stringify(next));
    }
    setDraft({ ...next, inquiries: readInquiries(next) });
  };

  const updatePublishVersion = (version: string | null) => {
    if (!hostedDraft) return;
    localStorage.setItem(hostedDraftKey, JSON.stringify({ draft: readHostedDraft()?.draft ?? draft, version }));
    setPublishVersion(version);
    window.dispatchEvent(new Event('portfolio:published'));
  };

  const resetHostedDraft = () => {
    if (!hostedDraft || !parent || parent.contentError) throw new Error('Could not load the live portfolio. Refresh the page and try again.');
    const data = { ...pickPublicContent(parent), inquiries: draft.inquiries };
    localStorage.setItem(hostedDraftKey, JSON.stringify({ draft: data, version: parent.publishVersion }));
    setDraft(data);
    setPublishVersion(parent.publishVersion);
    return data;
  };

  return <CMSContext.Provider value={{ ...draft, saveDraft, publishVersion, updatePublishVersion, resetHostedDraft, contentLoading, contentError }}>{children}</CMSContext.Provider>;
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within a CMSProvider');
  return context;
}
