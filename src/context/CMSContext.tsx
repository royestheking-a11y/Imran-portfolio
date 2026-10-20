import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Profile,
  ImpactMetric,
  Experience,
  GlobalEngagement,
  Project,
  Award,
  EducationItem,
  TrainingItem,
  LeadershipItem,
  MediaPublication,
  GalleryItem,
  ContactInquiry,
  PageSectionConfig,
  SiteSettings
} from '../types';
import {
  initialProfile,
  initialMetrics,
  initialExperiences,
  initialEngagements,
  initialProjects,
  initialAwards,
  initialEducation,
  initialTraining,
  initialLeadership,
  initialPublications,
  initialGallery,
  initialInquiries,
  initialPageSections,
  initialSiteSettings
} from '../data/initialData';

interface CMSContextType {
  profile: Profile;
  metrics: ImpactMetric[];
  experiences: Experience[];
  engagements: GlobalEngagement[];
  projects: Project[];
  awards: Award[];
  education: EducationItem[];
  training: TrainingItem[];
  leadership: LeadershipItem[];
  publications: MediaPublication[];
  gallery: GalleryItem[];
  inquiries: ContactInquiry[];
  sections: PageSectionConfig[];
  settings: SiteSettings;

  updateProfile: (profile: Partial<Profile>) => void;
  updateMetric: (id: string, metric: Partial<ImpactMetric>) => void;
  
  addExperience: (exp: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  deleteExperience: (id: string) => void;

  addEngagement: (item: Omit<GlobalEngagement, 'id'>) => void;
  updateEngagement: (id: string, item: Partial<GlobalEngagement>) => void;
  deleteEngagement: (id: string) => void;

  addProject: (item: Omit<Project, 'id'>) => void;
  updateProject: (id: string, item: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addAward: (item: Omit<Award, 'id'>) => void;
  updateAward: (id: string, item: Partial<Award>) => void;
  deleteAward: (id: string) => void;

  addEducation: (item: Omit<EducationItem, 'id'>) => void;
  updateEducation: (id: string, item: Partial<EducationItem>) => void;
  deleteEducation: (id: string) => void;

  addTraining: (item: Omit<TrainingItem, 'id'>) => void;
  updateTraining: (id: string, item: Partial<TrainingItem>) => void;
  deleteTraining: (id: string) => void;

  addLeadership: (item: Omit<LeadershipItem, 'id'>) => void;
  updateLeadership: (id: string, item: Partial<LeadershipItem>) => void;
  deleteLeadership: (id: string) => void;

  addPublication: (item: Omit<MediaPublication, 'id'>) => void;
  updatePublication: (id: string, item: Partial<MediaPublication>) => void;
  deletePublication: (id: string) => void;

  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, item: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;

  submitInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'date' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: ContactInquiry['status']) => void;
  deleteInquiry: (id: string) => void;

  toggleSection: (id: string) => void;
  reorderSection: (id: string, direction: 'up' | 'down') => void;
  updateSectionTitle: (id: string, title: string) => void;

  updateSettings: (settings: Partial<SiteSettings>) => void;
  resetAllToDefault: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonString: string) => boolean;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

const STORAGE_KEY = 'imran_cms_v2_data';

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<Profile>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_profile`);
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [metrics, setMetrics] = useState<ImpactMetric[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_metrics`);
    return saved ? JSON.parse(saved) : initialMetrics;
  });

  const [experiences, setExperiences] = useState<Experience[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_experiences`);
    return saved ? JSON.parse(saved) : initialExperiences;
  });

  const [engagements, setEngagements] = useState<GlobalEngagement[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_engagements`);
    return saved ? JSON.parse(saved) : initialEngagements;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_projects`);
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [awards, setAwards] = useState<Award[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_awards`);
    return saved ? JSON.parse(saved) : initialAwards;
  });

  const [education, setEducation] = useState<EducationItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_education`);
    return saved ? JSON.parse(saved) : initialEducation;
  });

  const [training, setTraining] = useState<TrainingItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_training`);
    return saved ? JSON.parse(saved) : initialTraining;
  });

  const [leadership, setLeadership] = useState<LeadershipItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_leadership`);
    return saved ? JSON.parse(saved) : initialLeadership;
  });

  const [publications, setPublications] = useState<MediaPublication[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_publications`);
    return saved ? JSON.parse(saved) : initialPublications;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_gallery`);
    return saved ? JSON.parse(saved) : initialGallery;
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_inquiries`);
    return saved ? JSON.parse(saved) : initialInquiries;
  });

  const [sections, setSections] = useState<PageSectionConfig[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_sections`);
    return saved ? JSON.parse(saved) : initialPageSections;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_settings`);
    return saved ? JSON.parse(saved) : initialSiteSettings;
  });

  // Persist each slice
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_profile`, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_metrics`, JSON.stringify(metrics));
  }, [metrics]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_experiences`, JSON.stringify(experiences));
  }, [experiences]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_engagements`, JSON.stringify(engagements));
  }, [engagements]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_projects`, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_awards`, JSON.stringify(awards));
  }, [awards]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_education`, JSON.stringify(education));
  }, [education]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_training`, JSON.stringify(training));
  }, [training]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_leadership`, JSON.stringify(leadership));
  }, [leadership]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_publications`, JSON.stringify(publications));
  }, [publications]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_gallery`, JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_inquiries`, JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_sections`, JSON.stringify(sections));
  }, [sections]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_settings`, JSON.stringify(settings));
  }, [settings]);

  // Actions
  const updateProfile = (data: Partial<Profile>) => {
    setProfile(prev => ({ ...prev, ...data }));
  };

  const updateMetric = (id: string, data: Partial<ImpactMetric>) => {
    setMetrics(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  };

  const addExperience = (exp: Omit<Experience, 'id'>) => {
    const newExp: Experience = { ...exp, id: `exp-${Date.now()}` };
    setExperiences(prev => [newExp, ...prev]);
  };

  const updateExperience = (id: string, exp: Partial<Experience>) => {
    setExperiences(prev => prev.map(e => e.id === id ? { ...e, ...exp } : e));
  };

  const deleteExperience = (id: string) => {
    setExperiences(prev => prev.filter(e => e.id !== id));
  };

  const addEngagement = (item: Omit<GlobalEngagement, 'id'>) => {
    const newItem: GlobalEngagement = { ...item, id: `eng-${Date.now()}` };
    setEngagements(prev => [newItem, ...prev]);
  };

  const updateEngagement = (id: string, item: Partial<GlobalEngagement>) => {
    setEngagements(prev => prev.map(e => e.id === id ? { ...e, ...item } : e));
  };

  const deleteEngagement = (id: string) => {
    setEngagements(prev => prev.filter(e => e.id !== id));
  };

  const addProject = (item: Omit<Project, 'id'>) => {
    const newItem: Project = { ...item, id: `proj-${Date.now()}` };
    setProjects(prev => [newItem, ...prev]);
  };

  const updateProject = (id: string, item: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...item } : p));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const addAward = (item: Omit<Award, 'id'>) => {
    const newItem: Award = { ...item, id: `award-${Date.now()}` };
    setAwards(prev => [newItem, ...prev]);
  };

  const updateAward = (id: string, item: Partial<Award>) => {
    setAwards(prev => prev.map(a => a.id === id ? { ...a, ...item } : a));
  };

  const deleteAward = (id: string) => {
    setAwards(prev => prev.filter(a => a.id !== id));
  };

  const addEducation = (item: Omit<EducationItem, 'id'>) => {
    const newItem: EducationItem = { ...item, id: `edu-${Date.now()}` };
    setEducation(prev => [newItem, ...prev]);
  };

  const updateEducation = (id: string, item: Partial<EducationItem>) => {
    setEducation(prev => prev.map(e => e.id === id ? { ...e, ...item } : e));
  };

  const deleteEducation = (id: string) => {
    setEducation(prev => prev.filter(e => e.id !== id));
  };

  const addTraining = (item: Omit<TrainingItem, 'id'>) => {
    const newItem: TrainingItem = { ...item, id: `tr-${Date.now()}` };
    setTraining(prev => [newItem, ...prev]);
  };

  const updateTraining = (id: string, item: Partial<TrainingItem>) => {
    setTraining(prev => prev.map(t => t.id === id ? { ...t, ...item } : t));
  };

  const deleteTraining = (id: string) => {
    setTraining(prev => prev.filter(t => t.id !== id));
  };

  const addLeadership = (item: Omit<LeadershipItem, 'id'>) => {
    const newItem: LeadershipItem = { ...item, id: `lead-${Date.now()}` };
    setLeadership(prev => [newItem, ...prev]);
  };

  const updateLeadership = (id: string, item: Partial<LeadershipItem>) => {
    setLeadership(prev => prev.map(l => l.id === id ? { ...l, ...item } : l));
  };

  const deleteLeadership = (id: string) => {
    setLeadership(prev => prev.filter(l => l.id !== id));
  };

  const addPublication = (item: Omit<MediaPublication, 'id'>) => {
    const newItem: MediaPublication = { ...item, id: `pub-${Date.now()}` };
    setPublications(prev => [newItem, ...prev]);
  };

  const updatePublication = (id: string, item: Partial<MediaPublication>) => {
    setPublications(prev => prev.map(p => p.id === id ? { ...p, ...item } : p));
  };

  const deletePublication = (id: string) => {
    setPublications(prev => prev.filter(p => p.id !== id));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = { ...item, id: `gal-${Date.now()}` };
    setGallery(prev => [newItem, ...prev]);
  };

  const updateGalleryItem = (id: string, item: Partial<GalleryItem>) => {
    setGallery(prev => prev.map(g => g.id === id ? { ...g, ...item } : g));
  };

  const deleteGalleryItem = (id: string) => {
    setGallery(prev => prev.filter(g => g.id !== id));
  };

  const submitInquiry = (inquiry: Omit<ContactInquiry, 'id' | 'date' | 'status'>) => {
    const newInq: ContactInquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'new'
    };
    setInquiries(prev => [newInq, ...prev]);
  };

  const updateInquiryStatus = (id: string, status: ContactInquiry['status']) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  };

  const deleteInquiry = (id: string) => {
    setInquiries(prev => prev.filter(i => i.id !== id));
  };

  const toggleSection = (id: string) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, isEnabled: !s.isEnabled } : s));
  };

  const reorderSection = (id: string, direction: 'up' | 'down') => {
    setSections(prev => {
      const idx = prev.findIndex(s => s.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;

      const newArr = [...prev];
      const temp = newArr[idx];
      newArr[idx] = newArr[targetIdx];
      newArr[targetIdx] = temp;

      return newArr.map((sec, i) => ({ ...sec, order: i + 1 }));
    });
  };

  const updateSectionTitle = (id: string, title: string) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, customHeading: title } : s));
  };

  const updateSettings = (data: Partial<SiteSettings>) => {
    setSettings(prev => ({ ...prev, ...data }));
  };

  const resetAllToDefault = () => {
    setProfile(initialProfile);
    setMetrics(initialMetrics);
    setExperiences(initialExperiences);
    setEngagements(initialEngagements);
    setProjects(initialProjects);
    setAwards(initialAwards);
    setEducation(initialEducation);
    setTraining(initialTraining);
    setLeadership(initialLeadership);
    setPublications(initialPublications);
    setGallery(initialGallery);
    setInquiries(initialInquiries);
    setSections(initialPageSections);
    setSettings(initialSiteSettings);

    localStorage.removeItem(`${STORAGE_KEY}_profile`);
    localStorage.removeItem(`${STORAGE_KEY}_metrics`);
    localStorage.removeItem(`${STORAGE_KEY}_experiences`);
    localStorage.removeItem(`${STORAGE_KEY}_engagements`);
    localStorage.removeItem(`${STORAGE_KEY}_projects`);
    localStorage.removeItem(`${STORAGE_KEY}_awards`);
    localStorage.removeItem(`${STORAGE_KEY}_education`);
    localStorage.removeItem(`${STORAGE_KEY}_training`);
    localStorage.removeItem(`${STORAGE_KEY}_leadership`);
    localStorage.removeItem(`${STORAGE_KEY}_publications`);
    localStorage.removeItem(`${STORAGE_KEY}_gallery`);
    localStorage.removeItem(`${STORAGE_KEY}_inquiries`);
    localStorage.removeItem(`${STORAGE_KEY}_sections`);
    localStorage.removeItem(`${STORAGE_KEY}_settings`);
  };

  const exportDataJSON = () => {
    const data = {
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
      settings
    };
    return JSON.stringify(data, null, 2);
  };

  const importDataJSON = (jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      if (data.profile) setProfile(data.profile);
      if (data.metrics) setMetrics(data.metrics);
      if (data.experiences) setExperiences(data.experiences);
      if (data.engagements) setEngagements(data.engagements);
      if (data.projects) setProjects(data.projects);
      if (data.awards) setAwards(data.awards);
      if (data.education) setEducation(data.education);
      if (data.training) setTraining(data.training);
      if (data.leadership) setLeadership(data.leadership);
      if (data.publications) setPublications(data.publications);
      if (data.gallery) setGallery(data.gallery);
      if (data.inquiries) setInquiries(data.inquiries);
      if (data.sections) setSections(data.sections);
      if (data.settings) setSettings(data.settings);
      return true;
    } catch (err) {
      console.error("Failed to import CMS data:", err);
      return false;
    }
  };

  return (
    <CMSContext.Provider
      value={{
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
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        toggleSection,
        reorderSection,
        updateSectionTitle,
        updateSettings,
        resetAllToDefault,
        exportDataJSON,
        importDataJSON
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};
