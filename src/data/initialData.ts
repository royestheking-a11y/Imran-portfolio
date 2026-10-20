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

export const initialProfile: Profile = {
  name: "Imran Hossain",
  titles: [
    "Climate Advocate & Youth Leader",
    "President, Environmental Shapers Network (ESN)",
    "UN Climate Delegate (COP27, COP28, UNGA 79)",
    "Sustainability & Environmental Policy Specialist"
  ],
  tagline: "Advancing Climate Action. Empowering the Next Generation.",
  heroHeadline: "Advancing Climate Action. Empowering the Next Generation.",
  heroSubheadline: "Climate leadership, environmental innovation, and youth-led solutions bridging grassroots vulnerability in Bangladesh with multilateral climate diplomacy.",
  bioShort: "Imran Hossain is a prominent climate leader, sustainability advocate, and environmental innovator from Bangladesh. As President of the Environmental Shapers Network (ESN), he leads youth-led climate resilience across 16+ districts, representing youth voices at COP27, COP28, and UNGA 79.",
  bioFull: [
    "Imran Hossain is an international climate leader, sustainability innovator, and social entrepreneur dedicated to building climate-resilient communities across the Global South.",
    "As the Founder & President of Environmental Shapers Network (ESN), he has spearheaded nationwide environmental campaigns, grassroots mobilization, and policy dialogues that have reached over 30,000 beneficiaries and mobilized 2,400+ youth climate leaders across 16+ vulnerable districts in Bangladesh.",
    "On the global stage, Imran has represented youth climate action at the United Nations Framework Convention on Climate Change (UNFCCC) COP27 in Sharm el-Sheikh, COP28 in Dubai, the 79th United Nations General Assembly (UNGA 79) in New York, the UN Summit of the Future, and UNEP OEWG-3.",
    "His work integrates geographic information systems (GIS), circular economy principles, and evidence-based policy research to ensure that climate finance and national adaptation plans reach frontline frontline communities most impacted by rising sea levels and extreme weather."
  ],
  mission: "To institutionalize youth-led climate diplomacy and engineer local nature-based resilience that bridges grassroots communities with high-level multilateral environmental negotiations.",
  vision: "A resilient, net-zero world where frontline communities possess the scientific tools, policy influence, and green economic pathways to thrive against ecological crises.",
  values: [
    {
      title: "Intergenerational Justice",
      desc: "Ensuring youth and future generations hold an active seat in high-stakes climate negotiations and resource allocation."
    },
    {
      title: "Community-Anchored Resilience",
      desc: "Directing climate innovations, scientific mapping, and adaptation strategies directly to frontline delta communities."
    },
    {
      title: "Evidence & Policy Rigour",
      desc: "Grounding policy advocacy in verifiable geospatial data, grassroots monitoring, and sustainable circular economics."
    },
    {
      title: "Inclusive Empowerment",
      desc: "Nurturing decentralized youth leadership across coastal and flood-prone districts to spearhead environmental stewardship."
    }
  ],
  focusAreas: [
    {
      id: "resilience",
      title: "Climate Adaptation & Resilience",
      description: "Developing localized adaptation strategies, mangrove biosensors, and storm-surge protection frameworks for vulnerable coastal zones.",
      icon: "ShieldAlert",
      stats: "16+ Districts Impacted"
    },
    {
      id: "circular",
      title: "Circular Economy & Green Tech",
      description: "Pioneering community-scale circular systems that turn organic waste and agricultural byproducts into viable ecological solutions.",
      icon: "RefreshCw",
      stats: "Zero Waste Pilots"
    },
    {
      id: "plastic",
      title: "Plastic Pollution & Rivers",
      description: "Intervention campaigns and policy advocacy targeting microplastic accumulation in major river systems and urban waterways.",
      icon: "Waves",
      stats: "5+ River Cleanups"
    },
    {
      id: "education",
      title: "Environmental Education",
      description: "Designing climate literacy curricula and training modules implemented across primary and secondary regional schools.",
      icon: "GraduationCap",
      stats: "12,000+ Students"
    },
    {
      id: "youth",
      title: "Youth Climate Leadership",
      description: "Capacity-building masterclasses and advocacy fellowships preparing young negotiators for international climate summits.",
      icon: "Users",
      stats: "2,400+ Trained Leaders"
    }
  ],
  email: "connect@imranhossain.org",
  phone: "+880 1700 000000",
  location: "Dhaka, Bangladesh",
  linkedin: "https://linkedin.com/in/imranhossain-climate",
  twitter: "https://twitter.com/imran_climate",
  instagram: "https://instagram.com/imran.climate",
  github: "https://github.com/imran-esn",
  cvUrl: "#download-profile",
  portraitUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
  secondaryPortraitUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
};

export const initialMetrics: ImpactMetric[] = [
  {
    id: "metric-districts",
    label: "Vulnerable Districts",
    value: "16+",
    numericVal: 16,
    suffix: "+",
    attribution: "Direct field interventions across Bangladesh via ESN",
    iconName: "MapPin",
    order: 1
  },
  {
    id: "metric-initiatives",
    label: "Flagship Initiatives",
    value: "20+",
    numericVal: 20,
    suffix: "+",
    attribution: "Climate adaptation, afforestation & plastic mitigation projects",
    iconName: "Compass",
    order: 2
  },
  {
    id: "metric-beneficiaries",
    label: "Community Beneficiaries",
    value: "30,000+",
    numericVal: 30000,
    suffix: "+",
    attribution: "Documented participants in community resilience programmes",
    iconName: "HeartHandshake",
    order: 3
  },
  {
    id: "metric-leaders",
    label: "Youth Climate Leaders",
    value: "2,400+",
    numericVal: 2400,
    suffix: "+",
    attribution: "Trained and mobilized across grassroots chapters",
    iconName: "Users",
    order: 4
  }
];

export const initialExperiences: Experience[] = [
  {
    id: "exp-esn-president",
    role: "President & Founder",
    organization: "Environmental Shapers Network (ESN)",
    location: "Dhaka, Bangladesh",
    period: "2021 — Present",
    isCurrent: true,
    description: "Leading one of Bangladesh's premier youth-driven climate resilience and environmental action networks, coordinating provincial coordinators and national policy campaigns.",
    responsibilities: [
      "Overseeing strategic development, donor relations, and high-impact climate initiatives across 16+ districts.",
      "Leading youth delegations to multilateral climate negotiations, ensuring representation in global climate frameworks.",
      "Spearheading partnerships with international civil society organizations, government ministries, and universities."
    ],
    keyOutcomes: [
      "Mobilized 2,400+ active youth climate fellows.",
      "Delivered adaptation and relief solutions reaching 30,000+ frontline residents.",
      "Established 12 active regional student advocacy chapters."
    ],
    category: "esn",
    order: 1
  },
  {
    id: "exp-cvf-fellow",
    role: "Climate Vulnerable Forum (CVF) Youth Fellow",
    organization: "Climate Vulnerable Forum & V20",
    location: "Global / Hybrid",
    period: "2023 — 2024",
    isCurrent: false,
    description: "Conducted high-level policy analysis on Loss and Damage finance and debt-for-climate swaps alongside international economists and youth leaders.",
    responsibilities: [
      "Authored youth policy inputs for CVF-V20 ministerial meetings ahead of COP28.",
      "Facilitated south-south climate knowledge exchanges between South Asia and Pacific Island delegations.",
      "Contributed to the CVF Youth Climate Statement presented to world leaders."
    ],
    keyOutcomes: [
      "Published policy recommendations integrated into youth negotiation trackers.",
      "Engaged directly with special envoys on vulnerability index metrics."
    ],
    category: "fellowship",
    order: 2
  },
  {
    id: "exp-ypf-lead",
    role: "Lead Climate Policy Analyst",
    organization: "Youth Policy Forum (YPF)",
    location: "Dhaka, Bangladesh",
    period: "2022 — 2023",
    isCurrent: false,
    description: "Spearheaded research and policy synthesis on Bangladesh's National Adaptation Plan (NAP) and Mujib Climate Prosperity Plan.",
    responsibilities: [
      "Convened bilateral stakeholder dialogues between youth representatives and parliamentary standing committees.",
      "Published comprehensive analytical briefs on renewable energy transition and urban green infrastructure."
    ],
    keyOutcomes: [
      "Co-drafted 3 policy briefs cited in national environmental parliamentary reviews.",
      "Facilitated national pre-COP policy consultation rounds."
    ],
    category: "policy",
    order: 3
  },
  {
    id: "exp-brac-consultant",
    role: "Environmental Programme Specialist",
    organization: "BRAC Climate Change Programme",
    location: "Khulna & Cox's Bazar, Bangladesh",
    period: "2021 — 2022",
    isCurrent: false,
    description: "Supported community-led disaster preparedness, saline-tolerant agriculture pilots, and solar mini-grid community assessments.",
    responsibilities: [
      "Analyzed GIS flood risk overlays for vulnerable coastal settlements.",
      "Monitored field implementation of community mangrove regeneration corridors."
    ],
    keyOutcomes: [
      "Enhanced localized early-warning response protocols across 8 unions.",
      "Delivered climate vulnerability mapping for coastal vulnerable clusters."
    ],
    category: "corporate",
    order: 4
  }
];

export const initialEngagements: GlobalEngagement[] = [
  {
    id: "eng-cop28",
    slug: "cop28-dubai",
    title: "UNFCCC COP28 — Dubai",
    forum: "UN Framework Convention on Climate Change",
    eventType: "UN Climate Summit",
    year: 2023,
    dates: "November 30 — December 12, 2023",
    location: "Expo City, Dubai, UAE",
    role: "Official Youth Delegate & Negotiator Observer",
    summary: "Advocated for the operationalization of the Loss & Damage Fund and demanded direct financing mechanisms for frontline youth-led climate initiatives in vulnerable deltaic nations.",
    highlights: [
      "Delivered intervention at the COP28 Youth & Children Pavilion on local adaptation finance.",
      "Participated in bilateral consultations with the CVF presidency and climate ministers.",
      "Co-organized high-level side event on coastal delta resilience with international youth networks."
    ],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
    badge: "UNFCCC COP28",
    featured: true
  },
  {
    id: "eng-cop27",
    slug: "cop27-sharm-el-sheikh",
    title: "UNFCCC COP27 — Sharm el-Sheikh",
    forum: "UN Framework Convention on Climate Change",
    eventType: "UN Climate Summit",
    year: 2022,
    dates: "November 6 — November 20, 2022",
    location: "Sharm el-Sheikh, Egypt",
    role: "Youth Climate Delegate & Speaker",
    summary: "Represented Bangladeshi grassroots resilience at the historic COP where the formal decision to establish a Loss and Damage Fund was adopted.",
    highlights: [
      "Presented ESN's community-based saline intrusion countermeasures to international observers.",
      "Joined global youth walkout and policy demands advocating for climate justice.",
      "Networked with delegations from 40+ countries to establish South Asian youth climate alliance."
    ],
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
    badge: "UNFCCC COP27",
    featured: true
  },
  {
    id: "eng-unga79",
    slug: "unga-79-newyork",
    title: "UNGA 79 & Summit of the Future",
    forum: "United Nations General Assembly",
    eventType: "General Assembly",
    year: 2024,
    dates: "September 20 — September 27, 2024",
    location: "United Nations HQ, New York, USA",
    role: "Youth Envoy & Civil Society Representative",
    summary: "Participated in high-level dialogues around the Declaration on Future Generations, elevating youth priorities on climate displacement and ecological peacebuilding.",
    highlights: [
      "Participated in interactive dialogue sessions at UN Headquarters during the Summit of the Future.",
      "Championed the integration of climate refugee safeguards in multilateral pacts.",
      "Engaged in climate diplomacy roundtables with UN envoys and philanthropic leaders."
    ],
    image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=1000&auto=format&fit=crop",
    badge: "UNGA 79",
    featured: true
  },
  {
    id: "eng-unep-oewg3",
    slug: "unep-oewg-3",
    title: "UNEP OEWG-3 Global Plastics Treaty",
    forum: "United Nations Environment Programme",
    eventType: "Global Taskforce",
    year: 2023,
    dates: "November 2023",
    location: "Nairobi, Kenya",
    role: "Observer & Youth Policy Contributor",
    summary: "Contributed youth perspectives to the Intergovernmental Negotiating Committee (INC) developing an international legally binding instrument on plastic pollution.",
    highlights: [
      "Shared empirical findings on riverine plastic transport in Bangladesh's Meghna and Padma basins.",
      "Advocated for waste-picker just transition protections in the global treaty framework.",
      "Organized joint youth interventions with Global South civil society delegates."
    ],
    image: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?q=80&w=1000&auto=format&fit=crop",
    badge: "UNEP INC",
    featured: true
  }
];

export const initialProjects: Project[] = [
  {
    id: "proj-mangrove-shield",
    slug: "delta-mangrove-shield",
    title: "Coastal Mangrove Shield & Bio-dyke Initiative",
    tagline: "Community-driven biosheild restoration along vulnerable embankments.",
    coverImage: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop",
    objective: "To mitigate storm surges and tidal erosion by planting 150,000 saline-resistant mangrove saplings along fragile riverbanks, integrating local women into nursery guardianship.",
    role: "Project Director & Lead Strategist",
    location: "Satkhira & Bagerhat, Sundarbans Periphery",
    status: "Scale-Up",
    timeframe: "2022 — 2025",
    beneficiaries: "14,500 coastal residents",
    outcomes: [
      "Restored 42 hectares of degraded mangrove buffer zones.",
      "Reduced soil embankment erosion by an estimated 38% along pilot villages.",
      "Trained 180 women in sustainable nursery propagation and seedling micro-enterprises."
    ],
    partners: ["Forest Department", "ESN Grassroots Chapters", "Local Union Parishads"],
    tags: ["Climate Adaptation", "Nature-based Solutions", "Coastal Resilience", "GIS Mapping"],
    featured: true
  },
  {
    id: "proj-clean-rivers",
    slug: "clean-rivers-circular-hubs",
    title: "Riverine Plastic Interceptor & Circular Hubs",
    tagline: "Preventing marine plastic leakage through community interceptors.",
    coverImage: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?q=80&w=1000&auto=format&fit=crop",
    objective: "To stem the flow of single-use plastics entering the Bay of Bengal by establishing floating trash traps and youth-operated sorting micro-hubs in urban canal outlets.",
    role: "Initiator & Coordinator",
    location: "Dhaka & Chattogram Waterways",
    status: "Ongoing",
    timeframe: "2023 — Present",
    beneficiaries: "8,000+ urban and downstream inhabitants",
    outcomes: [
      "Diverted over 65 metric tons of plastic waste from entering major estuaries.",
      "Partnered with local recyclers to convert collected HDPE/PET into upcycled school desks.",
      "Mobilized 450 student volunteers across monthly intercept audits."
    ],
    partners: ["City Corporations", "Youth Foundation of Bangladesh", "ESN Green Labs"],
    tags: ["Circular Economy", "Plastic Pollution", "Clean Water", "Youth Action"],
    featured: true
  },
  {
    id: "proj-climate-schools",
    slug: "schools-climate-resilience",
    title: "Climate Shapers in Classrooms",
    tagline: "Empowering 100+ schools with climate science and disaster readiness.",
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop",
    objective: "To integrate experiential environmental education, weather monitoring stations, and emergency climate drill training into regional secondary schools.",
    role: "Curriculum Lead & Founder",
    location: "Rangpur, Sylhet & Barishal Districts",
    status: "Completed",
    timeframe: "2021 — 2023",
    beneficiaries: "12,000+ Students & 300 Teachers",
    outcomes: [
      "Instituted 45 school environmental clubs that manage micro-gardens and rainwater collection.",
      "Published open-access climate curriculum approved by local educational boards.",
      "Trained student first-responder teams for rapid seasonal flood assistance."
    ],
    partners: ["UNICEF Youth Network", "Ministry of Education local directors", "British Council Alumni"],
    tags: ["Environmental Education", "Youth Empowerment", "Disaster Readiness"],
    featured: true
  }
];

export const initialAwards: Award[] = [
  {
    id: "award-best-innovation",
    slug: "best-innovation-award-climate",
    title: "Best Innovation Award for Climate Action",
    issuer: "National Youth Climate Assembly & Ministry of Youth and Sports",
    year: 2023,
    category: "Innovation",
    description: "Awarded for exceptional community innovation in developing community-based mangrove restoration bio-fences that combine nature-based infrastructure with localized GIS risk mapping.",
    selectionCriteria: "Evaluated by a national panel of climate scientists, civil society leaders, and government specialists on criteria of scalability, cost efficiency, and grassroots impact.",
    verificationUrl: "https://example.org/verify-award-esn",
    badgeText: "National Distinction"
  },
  {
    id: "award-cvf-fellowship",
    slug: "cvf-youth-fellowship-honour",
    title: "Climate Vulnerable Forum Youth Fellowship",
    issuer: "Global Center on Adaptation & CVF-V20 Secretariat",
    year: 2023,
    category: "Fellowship",
    description: "Selected among hundreds of candidates across 58 climate-vulnerable member states to contribute to global climate prosperity plans and multilateral youth policy negotiations.",
    selectionCriteria: "Competitive global review based on past leadership track record, policy analysis capability, and verified grassroots community intervention results.",
    badgeText: "Global Fellowship"
  },
  {
    id: "award-youth-champion",
    slug: "environmental-youth-champion-award",
    title: "Outstanding Environmental Youth Leadership Award",
    issuer: "South Asian Environmental Youth Summit",
    year: 2022,
    category: "Youth Leadership",
    description: "Recognizing outstanding mobilization of over 2,000 young leaders across 16 districts to tackle plastic pollution, coastal reforestation, and community disaster preparedness.",
    selectionCriteria: "Assessed on measurable regional impact, volunteer retention, and collaborative inter-district environmental interventions.",
    badgeText: "Regional Honor"
  }
];

export const initialEducation: EducationItem[] = [
  {
    id: "edu-bachelors",
    degree: "Bachelor of Science in Environmental Science & Disaster Management",
    institution: "Premier University of Bangladesh",
    field: "Environmental Science, GIS & Geospatial Modeling",
    period: "2018 — 2022",
    location: "Dhaka, Bangladesh",
    thesis: "Geospatial Assessment of Saltwater Intrusion and Community Coping Capacities in Southwestern Coastal Bangladesh.",
    highlights: [
      "Graduated with High Honors (Dean's Merit List).",
      "Founded university Environmental Science Club & Geospatial Study Circle.",
      "Published undergraduate conference paper on coastal embankment vulnerability."
    ]
  }
];

export const initialTraining: TrainingItem[] = [
  {
    id: "tr-unfccc-diplomacy",
    title: "Multilateral Environmental Agreements & Climate Diplomacy Masterclass",
    provider: "UNITAR & UNFCCC Secretariat",
    year: 2023,
    location: "Online / Geneva",
    certificateId: "UNITAR-CLIM-2023-882"
  },
  {
    id: "tr-gis-remote-sensing",
    title: "Advanced Geospatial Analysis for Flood Disaster Modeling",
    provider: "Asian Disaster Preparedness Center (ADPC)",
    year: 2022,
    location: "Bangkok / Hybrid",
    certificateId: "ADPC-GIS-412"
  },
  {
    id: "tr-circular-economy",
    title: "Circular Economy Design Principles & Systems Thinking",
    provider: "Ellen MacArthur Foundation Youth Network",
    year: 2022,
    location: "Online / UK",
    certificateId: "EMF-CE-2022"
  }
];

export const initialLeadership: LeadershipItem[] = [
  {
    id: "lead-vbd",
    organization: "Volunteer for Bangladesh (VBD)",
    role: "District Environmental Action Lead",
    period: "2019 — 2021",
    scope: "Coordinated volunteer brigades across national disaster relief and urban tree plantation campaigns.",
    initiatives: [
      "Led emergency relief and clean water packet distribution during Super Cyclone Amphan.",
      "Co-managed the 'Million Trees Challenge' urban school planting drives."
    ],
    communityImpact: "Delivered food and dry hygiene rations to 3,500 flood-affected families."
  },
  {
    id: "lead-rongtuli",
    organization: "Rongtuli Youth Foundation",
    role: "Advisory Board Member & Youth Mentor",
    period: "2020 — Present",
    scope: "Providing strategic direction for grassroots youth empowerment, mental health, and educational development.",
    initiatives: [
      "Established community libraries in 6 coastal rural hubs.",
      "Mentored 60+ underprivileged high school students in higher education applications."
    ],
    communityImpact: "Benefited 4,000+ rural youths with digital literacy and environmental awareness."
  },
  {
    id: "lead-unicef",
    organization: "UNICEF Bangladesh Youth Climate Taskforce",
    role: "National Youth Consultation Contributor",
    period: "2022 — 2023",
    scope: "Elevated children's climate vulnerability metrics to inter-agency review committees.",
    initiatives: [
      "Co-drafted youth declaration on Children's Climate Risk Index (CCRI).",
      "Organized multi-stakeholder consultations ahead of World Children's Day."
    ],
    communityImpact: "Advocated for child-centric climate adaptation budgets in 3 municipal town halls."
  }
];

export const initialPublications: MediaPublication[] = [
  {
    id: "pub-cop28-loss-damage",
    title: "Loss & Damage: Why Frontline Delta Youth Must Hold the Keys to Climate Finance",
    type: "Article",
    publisher: "The Daily Climate Monitor",
    date: "December 2023",
    url: "#article-cop28",
    excerpt: "An incisive analysis of the historic COP28 decision, detailing why decentralized governance is essential to keep loss and damage funds from getting trapped in bureaucratic bottlenecks.",
    tags: ["Climate Finance", "COP28", "Loss and Damage", "Policy"],
    featured: true
  },
  {
    id: "pub-salinity-policy-brief",
    title: "Coastal Saline Intrusion and Agriculture: Policy Pathways for Southwest Bangladesh",
    type: "Policy Brief",
    publisher: "Youth Policy Forum Insights",
    date: "August 2023",
    url: "#policy-brief-salinity",
    excerpt: "Synthesizing GIS spatial data with grassroots farmer surveys to recommend targeted subsidies for saline-tolerant paddy varieties and community rainwater catchment reservoirs.",
    tags: ["Agriculture", "Climate Adaptation", "Policy Brief", "GIS"],
    featured: true
  },
  {
    id: "pub-unga-keynote",
    title: "Intergenerational Equity in the Anthropocene: Youth Address at the Summit of the Future",
    type: "Speech",
    publisher: "UN Web TV & Youth Assembly Archives",
    date: "September 2024",
    url: "#unga-speech",
    excerpt: "Keynote address advocating for the rights of future generations, legally binding plastic reduction treaties, and immediate operationalization of climate migration safety nets.",
    tags: ["Speech", "UNGA 79", "Multilateralism", "Youth Envoy"],
    featured: true
  },
  {
    id: "pub-dw-interview",
    title: "How Young Activists in Bangladesh Are Outsmarting Floods and Rising Seas",
    type: "Interview",
    publisher: "International Environmental Digest",
    date: "January 2024",
    url: "#interview-dw",
    excerpt: "Feature interview discussing the origin story of Environmental Shapers Network and the transition from climate protests to engineering community adaptation solutions.",
    tags: ["Interview", "ESN", "Community Leadership", "Media"],
    featured: false
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Addressing Delegates at COP28 Pavilion",
    category: "speaking",
    imageUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200&auto=format&fit=crop",
    caption: "Presenting community climate adaptation data at the COP28 Youth Pavilion in Dubai, UAE.",
    year: 2023,
    location: "Dubai, United Arab Emirates"
  },
  {
    id: "gal-2",
    title: "Mangrove Sapling Planting Drive",
    category: "fieldwork",
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop",
    caption: "Guiding youth volunteers planting 2,000 mangrove saplings along the coastal embankment in Satkhira.",
    year: 2023,
    location: "Satkhira, Bangladesh"
  },
  {
    id: "gal-3",
    title: "United Nations General Assembly 79th Session",
    category: "conferences",
    imageUrl: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=1200&auto=format&fit=crop",
    caption: "At the UN Headquarters during the Summit of the Future plenary session.",
    year: 2024,
    location: "New York, USA"
  },
  {
    id: "gal-4",
    title: "Community Water Interceptor Review",
    category: "community",
    imageUrl: "https://images.unsplash.com/photo-1621451537084-482c73073a0f?q=80&w=1200&auto=format&fit=crop",
    caption: "Inspecting canal plastic interceptor traps with municipal volunteers in Chattogram.",
    year: 2024,
    location: "Chattogram, Bangladesh"
  },
  {
    id: "gal-5",
    title: "UNEP INC OEWG-3 Plenary",
    category: "conferences",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
    caption: "Youth observer delegations during bilateral treaty negotiations on plastic pollution in Nairobi.",
    year: 2023,
    location: "Nairobi, Kenya"
  },
  {
    id: "gal-6",
    title: "School Environmental Workshop",
    category: "community",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    caption: "Interactive climate science demonstration for secondary school students in Barishal.",
    year: 2023,
    location: "Barishal, Bangladesh"
  }
];

export const initialInquiries: ContactInquiry[] = [
  {
    id: "inq-101",
    name: "Dr. Helena Vance",
    email: "h.vance@climateresearch.ox.ac.uk",
    organization: "Global Resilience Institute, Oxford",
    category: "Policy Advisory",
    subject: "Invitation: Keynote Speaker for South Asia Climate Adaptation Panel",
    message: "Dear Imran, We have followed your commendable leadership at COP28 and UNGA 79. We would be honored to invite you as a distinguished speaker for our international symposium on coastal vulnerability this November.",
    date: "2026-10-18T14:32:00Z",
    status: "new"
  },
  {
    id: "inq-102",
    name: "Tariqul Islam",
    email: "tariqul@undp.org",
    organization: "UNDP Regional Bureau for Asia and the Pacific",
    category: "Partnership & Research",
    subject: "Youth Environmental Shapers Network Partnership Exploration",
    message: "Greetings Imran. We would like to schedule a coordination call regarding expanding your community biosheild methodology to other climate-vulnerable coastal corridors.",
    date: "2026-10-14T09:15:00Z",
    status: "read"
  }
];

export const initialPageSections: PageSectionConfig[] = [
  { id: "hero", name: "Hero Section", isEnabled: true, order: 1, customHeading: "Advancing Climate Action. Empowering the Next Generation." },
  { id: "metrics", name: "Impact Metrics at a Glance", isEnabled: true, order: 2, customHeading: "Measurable Grassroots & Multilateral Impact" },
  { id: "about", name: "About & Core Mission", isEnabled: true, order: 3, customHeading: "Climate Leadership Grounded in Grassroots Reality" },
  { id: "focus", name: "Focus Areas Pathways", isEnabled: true, order: 4, customHeading: "Strategic Pillars of Action" },
  { id: "representation", name: "Global Climate Representation", isEnabled: true, order: 5, customHeading: "Multilateral Advocacy & UN Representation" },
  { id: "projects", name: "Featured Impact Projects", isEnabled: true, order: 6, customHeading: "Field Case Studies & Innovations" },
  { id: "awards", name: "Honors & Distinctions", isEnabled: true, order: 7, customHeading: "Verified Awards & Fellowships" },
  { id: "media", name: "Media, Speeches & Publications", isEnabled: true, order: 8, customHeading: "Insights, Speeches & Policy Briefs" },
  { id: "cta", name: "Collaboration Call-to-Action", isEnabled: true, order: 9, customHeading: "Partner With Imran Hossain" }
];

export const initialSiteSettings: SiteSettings = {
  siteName: "Imran Hossain | Climate Leadership",
  metaTitle: "Imran Hossain — Climate Leader, Policy Advocate & ESN President",
  metaDescription: "Official website and climate leadership portfolio of Imran Hossain. UN delegate (COP27, COP28, UNGA 79), founder of ESN, and environmental innovator.",
  contactEmail: "connect@imranhossain.org",
  announcement: {
    enabled: true,
    text: "Just Concluded: Youth representation at UNGA 79 & Summit of the Future in New York.",
    linkUrl: "/global-representation",
    badge: "Global Update"
  },
  enablePublicInquiries: true
};
