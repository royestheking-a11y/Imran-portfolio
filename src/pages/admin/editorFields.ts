import type { Field } from './ContentEditor';

const text = (key: string, required = false, label?: string): Field => ({ key, label, required });
const paragraph = (key: string): Field => ({ key, kind: 'paragraph' });
const lines = (key: string): Field => ({ key, kind: 'lines' });
const url = (key: string): Field => ({ key, kind: 'url' });
const image = (key: string, label: string): Field => ({ key, label, kind: 'image' });
const number = (key: string): Field => ({ key, kind: 'number' });
const toggle = (key: string): Field => ({ key, kind: 'boolean' });
const select = (key: string, ...options: string[]): Field => ({ key, kind: 'select', options });

export const profileFields: Field[] = [
  text('name', true), lines('titles'), text('tagline'), text('heroHeadline', true), paragraph('heroSubheadline'),
  image('heroBgImage', 'Hero background image'), paragraph('bioShort'), text('aboutHeadline'), paragraph('aboutIntro'),
  text('contactHeadline'), paragraph('contactIntro'), lines('bioFull'), paragraph('mission'), paragraph('vision'),
  { key: 'values', kind: 'items', fields: [text('title', true), { key: 'desc', label: 'Description', kind: 'paragraph' }] },
  { key: 'focusAreas', kind: 'items', fields: [text('title', true), paragraph('description'), select('icon', 'ShieldAlert', 'RefreshCw', 'Waves', 'GraduationCap', 'Users'), text('stats')] },
  { key: 'email', kind: 'email', label: 'Fallback contact email', required: true }, text('phone'), text('location'), url('linkedin'), url('twitter'),
  url('instagram'), url('github'), url('cvUrl'), image('portraitUrl', 'Profile photo'), image('secondaryPortraitUrl', 'About portrait'),
  { key: 'aboutImages', kind: 'items', fields: [image('url', 'About photo'), text('caption')] },
];

export const fields = {
  metrics: [text('label', true), text('value', true), number('numericVal'), text('suffix'), paragraph('attribution'), text('iconName'), number('order')],
  experience: [text('role', true), text('organization'), text('location'), text('period'), toggle('isCurrent'), paragraph('description'), lines('responsibilities'), lines('keyOutcomes'), select('category', 'esn', 'policy', 'corporate', 'fellowship'), number('order')],
  representation: [text('title', true), text('slug', true, 'URL slug'), text('forum'), select('category', 'UN Conference', 'Bilateral & Ministerial', 'Speaking & Keynote', 'Fellowship & Delegation', 'Media & Interview'), number('year'), text('dates'), text('location'), text('role'), paragraph('summary'), paragraph('officialNarrative'), lines('highlights'), image('image', 'Engagement image'), text('badge'), toggle('featured')],
  projects: [text('title', true), text('slug', true, 'URL slug'), text('tagline'), image('coverImage', 'Cover image'), paragraph('objective'), text('role'), text('location'), select('status', 'Completed', 'Ongoing', 'Scale-Up'), text('timeframe'), text('beneficiaries'), lines('outcomes'), lines('partners'), lines('tags'), toggle('featured')],
  awards: [text('title', true), text('slug', true, 'URL slug'), text('issuer'), number('year'), select('category', 'Innovation', 'Fellowship', 'Youth Leadership', 'Environmental Excellence'), paragraph('description'), paragraph('selectionCriteria'), url('verificationUrl'), text('badgeText')],
  education: [text('degree', true), text('institution'), text('field'), text('period'), text('location'), paragraph('thesis'), lines('highlights')],
  training: [text('title', true), text('provider'), number('year'), text('location'), text('certificateId')],
  leadership: [text('organization', true), text('role'), text('period'), text('scope'), lines('initiatives'), paragraph('communityImpact')],
  media: [text('title', true), select('type', 'Speech', 'Article', 'Policy Brief', 'Interview', 'Press'), text('publisher'), text('date'), url('url'), paragraph('excerpt'), image('coverImage', 'Cover image'), lines('tags'), toggle('featured')],
  gallery: [text('title', true), select('category', 'conferences', 'fieldwork', 'speaking', 'community'), image('imageUrl', 'Gallery photo'), paragraph('caption'), number('year'), text('location')],
};

export const settingsFields: Field[] = [
  text('siteName', true), text('metaTitle'), paragraph('metaDescription'),
  { key: 'contactEmail', kind: 'email', label: 'Public inquiry email' },
  { key: 'enablePublicInquiries', kind: 'boolean', label: 'Show public email links' },
  { key: 'announcementEnabled', kind: 'boolean', label: 'Show announcement' },
  text('announcementBadge'), paragraph('announcementText'), url('announcementLink'),
];

export const sectionFields: Field[] = [text('customHeading', false, 'Heading'), paragraph('customSubtitle')];
