import {
  initialProfile, initialMetrics, initialExperiences, initialEngagements, initialProjects, initialAwards,
  initialEducation, initialTraining, initialLeadership, initialPublications, initialGallery,
  initialPageSections, initialSiteSettings,
} from './initialData.js';
import { fields, profileFields, sectionFields } from '../pages/admin/editorFields.js';
import type { Field } from '../pages/admin/ContentEditor';

export const defaultContent = {
  profile: initialProfile,
  metrics: initialMetrics,
  experiences: initialExperiences,
  engagements: initialEngagements,
  projects: initialProjects,
  awards: initialAwards,
  education: initialEducation,
  training: initialTraining,
  leadership: initialLeadership,
  publications: initialPublications,
  gallery: initialGallery,
  sections: initialPageSections,
  settings: initialSiteSettings,
};

export type PublicContent = typeof defaultContent;

export function pickPublicContent(content: PublicContent): PublicContent {
  return Object.fromEntries(
    (Object.keys(defaultContent) as (keyof PublicContent)[]).map(key => [key, content[key]])
  ) as PublicContent;
}

export const isSiteUrl = (value: string) =>
  !value || /^(?:https?:\/\/[^\s]+|\/(?![\\/])[^\s]*|#[\w-]+)$/i.test(value);

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function matchesFields(value: unknown, schema: Field[], optional: string[] = []): boolean {
  if (!isRecord(value)) return false;
  return schema.every(field => {
    const item = value[field.key];
    if (item === undefined && optional.includes(field.key)) return true;
    switch (field.kind) {
      case 'items': return Array.isArray(item) && item.every(entry => matchesFields(entry, field.fields));
      case 'lines': return Array.isArray(item) && item.every(entry => typeof entry === 'string');
      case 'number': return typeof item === 'number' && Number.isFinite(item);
      case 'boolean': return typeof item === 'boolean';
      case 'select': return typeof item === 'string' && field.options.includes(item);
      case 'image':
      case 'url': return typeof item === 'string' && isSiteUrl(item);
      default: return typeof item === 'string' && (!field.required || Boolean(item.trim()));
    }
  });
}

const collectionSchemas = {
  metrics: fields.metrics, experiences: fields.experience, engagements: fields.representation,
  projects: fields.projects, awards: fields.awards, education: fields.education, training: fields.training,
  leadership: fields.leadership, publications: fields.media, gallery: fields.gallery,
};

const optionalFields = ['officialNarrative', 'verificationUrl', 'thesis', 'certificateId'];

export function isPublicContent(value: unknown): value is PublicContent {
  if (!isRecord(value) || !matchesFields(value.profile, profileFields, ['aboutHeadline', 'aboutIntro', 'contactHeadline', 'contactIntro']) || !isRecord(value.settings)) return false;
  const settings = value.settings;
  if (!['siteName', 'metaTitle', 'metaDescription', 'contactEmail'].every(key => typeof settings[key] === 'string')
    || typeof settings.enablePublicInquiries !== 'boolean'
    || !matchesFields(settings.announcement, [
      { key: 'enabled', kind: 'boolean' }, { key: 'text' }, { key: 'linkUrl', kind: 'url' }, { key: 'badge' },
    ])) return false;

  if (!Array.isArray(value.sections) || value.sections.length !== defaultContent.sections.length
    || new Set(value.sections.map(section => section?.id)).size !== defaultContent.sections.length
    || !value.sections.every(section => matchesFields(section, [
      { key: 'id', kind: 'select', options: defaultContent.sections.map(item => item.id) },
      { key: 'name' }, { key: 'isEnabled', kind: 'boolean' }, { key: 'order', kind: 'number' }, ...sectionFields,
    ], ['customHeading', 'customSubtitle']))) return false;

  return Object.entries(collectionSchemas).every(([key, schema]) => {
    const records = value[key];
    if (!Array.isArray(records) || !records.every(record => isRecord(record)
      && typeof record.id === 'string' && Boolean(record.id)
      && matchesFields(record, schema, optionalFields))) return false;
    if (new Set(records.map(record => record.id)).size !== records.length) return false;
    if (key === 'projects') {
      const slugs = records.map(record => record.slug || record.id);
      return slugs.every(slug => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) && new Set(slugs).size === slugs.length;
    }
    return true;
  });
}
