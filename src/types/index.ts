export interface Profile {
  name: string;
  titles: string[];
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroBgImage: string;
  bioShort: string;
  aboutHeadline?: string;
  aboutIntro?: string;
  contactHeadline?: string;
  contactIntro?: string;
  bioFull: string[];
  mission: string;
  vision: string;
  values: { title: string; desc: string }[];
  focusAreas: {
    id: string;
    title: string;
    description: string;
    icon: string;
    stats: string;
  }[];
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  github: string;
  cvUrl: string;
  portraitUrl: string;
  secondaryPortraitUrl: string;
  aboutImages: {
    url: string;
    caption: string;
  }[];
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  numericVal: number;
  suffix: string;
  attribution: string;
  iconName: string;
  order: number;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  keyOutcomes: string[];
  category: 'esn' | 'policy' | 'corporate' | 'fellowship';
  order: number;
}

export type GlobalCategory =
  | 'UN Conference'
  | 'Bilateral & Ministerial'
  | 'Speaking & Keynote'
  | 'Fellowship & Delegation'
  | 'Media & Interview';

export interface GlobalEngagement {
  id: string;
  slug: string;
  title: string;
  forum: string;
  category: GlobalCategory;
  year: number;
  dates: string;
  location: string;
  role: string;
  summary: string;
  highlights: string[];
  image: string;
  badge: string;
  featured: boolean;
  officialNarrative?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  coverImage: string;
  objective: string;
  role: string;
  location: string;
  status: 'Completed' | 'Ongoing' | 'Scale-Up';
  timeframe: string;
  beneficiaries: string;
  outcomes: string[];
  partners: string[];
  tags: string[];
  featured: boolean;
}

export interface Award {
  id: string;
  slug: string;
  title: string;
  issuer: string;
  year: number;
  category: 'Innovation' | 'Fellowship' | 'Youth Leadership' | 'Environmental Excellence';
  description: string;
  selectionCriteria: string;
  verificationUrl?: string;
  badgeText: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  field: string;
  period: string;
  location: string;
  thesis?: string;
  highlights: string[];
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
  year: number;
  location: string;
  certificateId?: string;
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  scope: string;
  initiatives: string[];
  communityImpact: string;
}

export interface MediaPublication {
  id: string;
  title: string;
  type: 'Speech' | 'Article' | 'Policy Brief' | 'Interview' | 'Press';
  publisher: string;
  date: string;
  url: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  featured: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'conferences' | 'fieldwork' | 'speaking' | 'community';
  imageUrl: string;
  caption: string;
  year: number;
  location: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  organization: string;
  category: 'Speaking Keynote' | 'Policy Advisory' | 'Youth Programme' | 'Partnership & Research' | 'Media & Press';
  subject: string;
  message: string;
  date: string;
  status: 'new' | 'read' | 'replied' | 'archived';
}

export interface PageSectionConfig {
  id: string;
  name: string;
  isEnabled: boolean;
  order: number;
  customHeading?: string;
  customSubtitle?: string;
}

export interface SiteSettings {
  siteName: string;
  metaTitle: string;
  metaDescription: string;
  contactEmail: string;
  announcement: {
    enabled: boolean;
    text: string;
    linkUrl: string;
    badge: string;
  };
  enablePublicInquiries: boolean;
}
