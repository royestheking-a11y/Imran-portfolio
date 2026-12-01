import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultContent, isPublicContent, type PublicContent } from '../data/cmsData';
import publishedSnapshot from '../data/published.json';
import type { ContactInquiry } from '../types';

const published: PublicContent = isPublicContent(publishedSnapshot) ? publishedSnapshot : defaultContent;
type Draft = PublicContent & { inquiries: ContactInquiry[] };
type CMSContextType = Draft & { saveDraft: (update: Partial<Draft>) => void };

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

export function CMSProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(loadDraft);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const sync = (event: StorageEvent) => {
      if (event.key !== draftKey || !event.newValue) return;
      const next = readJSON(event.newValue);
      if (!isPublicContent(next)) return;
      setDraft({ ...next, inquiries: readInquiries(next) });
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const saveDraft = (update: Partial<Draft>) => {
    const latest = loadDraft();
    const next = { ...latest, ...update, inquiries: readInquiries(update.inquiries === undefined ? latest : update) };
    if (!isPublicContent(next)) throw new Error('The content has invalid fields or duplicate project URLs. Check the changes and try again.');
    localStorage.setItem(draftKey, JSON.stringify(next));
    setDraft(next);
  };

  return <CMSContext.Provider value={{ ...draft, saveDraft }}>{children}</CMSContext.Provider>;
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within a CMSProvider');
  return context;
}
