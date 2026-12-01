import type {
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
  heroBgImage: "/cover.avif", // User authentic delegation photo
  bioShort: "Imran Hossain is a prominent climate leader, sustainability advocate, and environmental innovator from Bangladesh. As President of the Environmental Shapers Network (ESN), he leads youth-led climate resilience across 16+ districts, representing youth voices at COP27, COP28, and UNGA 79.",
  bioFull: [
    "Imran Hossain is an international climate leader, sustainability innovator, and social entrepreneur dedicated to building climate-resilient communities across the Global South.",
    "As the Founder & President of Environmental Shapers Network (ESN), he has spearheaded nationwide environmental campaigns, grassroots mobilization, and policy dialogues that have reached over 30,000 beneficiaries and mobilized 2,400+ youth climate leaders across 16+ vulnerable districts in Bangladesh.",
    "On the global stage, Imran has represented youth climate action at the United Nations Framework Convention on Climate Change (UNFCCC) COP27 in Sharm el-Sheikh, COP28 in Dubai, the 79th United Nations General Assembly (UNGA 79) in New York, the UN Summit of the Future, and UNEP OEWG-3 in Geneva.",
    "His work integrates geographic information systems (GIS), circular economy principles, and evidence-based policy research to ensure that climate finance and national adaptation plans reach frontline delta communities most impacted by rising sea levels and extreme weather."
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
  portraitUrl: "/cover.avif",
  secondaryPortraitUrl: "/aboutme.avif",
  aboutImages: [
    {
      url: "/aboutme.avif",
      caption: "Imran Hossain - Climate negotiator, environmental innovator & youth leader."
    },
    {
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop",
      caption: "Fieldwork along vulnerable coastal embankments and mangrove nursery sites."
    },
    {
      url: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=1000&auto=format&fit=crop",
      caption: "High-level dialogues during UNGA 79 and Summit of the Future in New York."
    }
  ]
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
    description: "One of only 12 CVF Youth Fellows selected from 7,265 applicants across 64 climate-vulnerable countries, conducting high-level policy analysis on Loss and Damage finance and debt-for-climate swaps.",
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

// Complete verified 27 Global Representations categorized into distinct post types in order
export const initialEngagements: GlobalEngagement[] = [
  // 1. Speaking on Climate Adaptation and Resilience in South Asia- CEPCA 2024, Ottawa, Canada
  {
    id: "eng-cepca-ottawa-speaking",
    slug: "speaking-climate-adaptation-south-asia-cepca-ottawa",
    title: "Speaking on Climate Adaptation and Resilience in South Asia — CEPCA 2024, Ottawa, Canada",
    forum: "Canada-East Asia/South Asia Policy Conference (CEPCA)",
    category: "Speaking & Keynote",
    year: 2024,
    dates: "2024",
    location: "Ottawa, Canada",
    role: "Keynote Speaker & Bangladesh Representative",
    summary: "Representing Bangladesh, I shared perspectives on the urgent need to strengthen climate adaptation and resilience across South Asia—one of the world's most climate-vulnerable regions. Drawing on Bangladesh's experience in addressing floods, cyclones, river erosion, sea-level rise, and other climate-induced challenges, I highlighted the importance of locally led adaptation, disaster risk reduction, ecosystem restoration, and climate-resilient development.",
    officialNarrative: "Representing Bangladesh, I shared perspectives on the urgent need to strengthen climate adaptation and resilience across South Asia—one of the world's most climate-vulnerable regions. Drawing on Bangladesh's experience in addressing floods, cyclones, river erosion, sea-level rise, and other climate-induced challenges, I highlighted the importance of locally led adaptation, disaster risk reduction, ecosystem restoration, and climate-resilient development.\n\nDuring the session, I emphasized that Bangladesh's progress in community-based adaptation and climate resilience offers valuable lessons for regional cooperation. I advocated for stronger collaboration among governments, researchers, civil society, the private sector, and youth to accelerate innovative and evidence-based solutions. As a representative from Bangladesh, I reinforced the importance of amplifying the voices of climate-vulnerable communities and promoting inclusive partnerships that support sustainable development, environmental resilience, and collective climate action across South Asia.",
    highlights: [
      "Represented Bangladesh addressing regional climate vulnerability across South Asia.",
      "Presented practical community-based adaptation and disaster risk reduction models.",
      "Advocated for inclusive partnerships spanning governments, researchers, civil society, and youth."
    ],
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1000&auto=format&fit=crop",
    badge: "CEPCA 2024",
    featured: true
  },

  // 2. Climate Adaptation Team | CEPCA 2024, Ottawa, Canada
  {
    id: "eng-cepca-adaptation-team",
    slug: "climate-adaptation-team-cepca-ottawa",
    title: "Climate Adaptation Team | CEPCA 2024, Ottawa, Canada",
    forum: "CEPCA International Taskforce",
    category: "Fellowship & Delegation",
    year: 2024,
    dates: "2024",
    location: "Ottawa, Canada",
    role: "Climate Adaptation Specialist & Working Group Member",
    summary: "Collaborated with an international team of climate adaptation professionals, researchers, and emergency management experts at the Canadian Emergency Preparedness and Climate Adaptation (CEPCA) Convention 2024.",
    officialNarrative: "It was a privilege to collaborate with an international team of climate adaptation professionals, researchers, and emergency management experts at the Canadian Emergency Preparedness and Climate Adaptation (CEPCA) Convention 2024. Together, we exchanged knowledge and explored innovative approaches to climate resilience, disaster risk reduction, resilient infrastructure, and sustainable adaptation. This experience reinforced the importance of international collaboration, multidisciplinary partnerships, and shared learning in developing practical solutions that strengthen communities and address the growing impacts of climate change.",
    highlights: [
      "Exchanged knowledge on resilient infrastructure and disaster risk reduction with Canadian & global experts.",
      "Explored multidisciplinary adaptation solutions for climate-stressed frontline territories.",
      "Strengthened international peer partnerships across emergency management and climate science."
    ],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
    badge: "CEPCA Team",
    featured: true
  },

  // 3. Speaking at the Summit of the Future | Advancing Climate Action for South Asia
  {
    id: "eng-summit-future-advancing",
    slug: "speaking-summit-of-the-future-south-asia",
    title: "Speaking at the Summit of the Future | Advancing Climate Action for South Asia",
    forum: "United Nations Summit of the Future",
    category: "Speaking & Keynote",
    year: 2024,
    dates: "September 2024",
    location: "UN Headquarters, New York, USA",
    role: "Youth Speaker & Delegate",
    summary: "Speaking at the United Nations Summit of the Future was a meaningful opportunity to represent the voices of Bangladeshi youth and highlight the urgent need for stronger climate action across South Asia.",
    officialNarrative: "Speaking at the United Nations Summit of the Future was a meaningful opportunity to represent the voices of Bangladeshi youth and highlight the urgent need for stronger climate action across South Asia. I shared the realities faced by climate-vulnerable communities in Bangladesh, where floods, cyclones, river erosion, and sea-level rise continue to threaten lives, livelihoods, and ecosystems.\n\nMy message emphasized that climate action must be inclusive, science-based, and locally led, with young people playing an active role in shaping policies and delivering solutions. I called for greater investment in climate adaptation, resilience, nature-based solutions, and regional cooperation to protect vulnerable communities and accelerate sustainable development.\n\nRepresenting Bangladesh at this global platform reinforced my commitment to ensuring that youth voices are included in international climate dialogue and that the experiences of climate-vulnerable countries help shape a more resilient, just, and sustainable future for South Asia and the world.",
    highlights: [
      "Represented Bangladeshi youth realities before global ambassadors at UN Headquarters.",
      "Advocated for science-based, locally led adaptation and nature-based solutions.",
      "Called for increased capital investment in climate resilience and regional cooperation across South Asia."
    ],
    image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=1000&auto=format&fit=crop",
    badge: "Summit of the Future",
    featured: true
  },

  // 4. Representation at the 79th United Nations General Assembly (UNGA 79) | Climate Action in South Asia
  {
    id: "eng-unga79-representation",
    slug: "representation-unga-79-south-asia",
    title: "Representation at the 79th United Nations General Assembly (UNGA 79) | Climate Action in South Asia",
    forum: "79th United Nations General Assembly (UNGA 79)",
    category: "UN Conference",
    year: 2024,
    dates: "September 2024",
    location: "New York, USA",
    role: "Official Youth Delegate",
    summary: "Representing Bangladesh as part of the delegation at the 79th United Nations General Assembly (UNGA 79) contributing to global dialogue on climate action, sustainable development, and regional resilience.",
    officialNarrative: "Representing Bangladesh as part of the delegation at the 79th United Nations General Assembly (UNGA 79) was a profound opportunity to contribute to global dialogue on climate action, sustainable development, and regional resilience. Together with fellow delegates, we brought forward the voices and lived experiences of South Asia's climate-vulnerable communities, highlighting the urgent challenges posed by floods, cyclones, river erosion, sea-level rise, biodiversity loss, and climate-induced displacement.\n\nOur engagement emphasized the need for ambitious climate action, equitable climate finance, locally led adaptation, nature-based solutions, and strengthened regional cooperation to safeguard communities and ecosystems across South Asia. We also advocated for meaningful youth participation in global climate governance, recognizing young people as essential partners in shaping innovative, sustainable, and inclusive climate solutions.",
    highlights: [
      "Elevated South Asian coastal realities at high-level UNGA 79 deliberations in New York.",
      "Championed equitable climate finance and nature-based solutions for delta ecosystems.",
      "Advocated for formal youth inclusion in global climate governance frameworks."
    ],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
    badge: "UNGA 79",
    featured: true
  },

  // 5. Speaking on Climate Adaptation and Loss & Damage | Summit of the Future
  {
    id: "eng-summit-future-loss-damage",
    slug: "speaking-climate-adaptation-loss-damage-summit-future",
    title: "Speaking on Climate Adaptation and Loss & Damage | Summit of the Future",
    forum: "UN Summit of the Future Action Days",
    category: "Speaking & Keynote",
    year: 2024,
    dates: "September 2024",
    location: "New York, USA",
    role: "Panelist & Climate Speaker",
    summary: "Speaking on one of the most urgent challenges facing climate-vulnerable countries: Climate adaptation and Loss & Damage, drawing on frontline realities of Bangladesh.",
    officialNarrative: "Summit of the Future provided an opportunity to speak on one of the most urgent challenges facing climate-vulnerable countries- Climate adaptation and Loss & Damage. Drawing on the experiences of Bangladesh, I highlighted how rising sea levels, river erosion, extreme weather events, and climate-induced displacement continue to affect the lives and livelihoods of millions of people.\n\nI emphasized that adaptation is no longer a choice but a necessity. Strengthening community resilience requires increased investment in locally led adaptation, resilient infrastructure, ecosystem restoration, and early warning systems. At the same time, I called for stronger international support to address Loss & Damage, ensuring that countries and communities facing irreversible climate impacts receive timely, equitable, and accessible financial and technical assistance.\n\nThe discussion reinforced my commitment to advocating for climate justice, equitable resource allocation, and international cooperation that delivers meaningful support to the world's most vulnerable communities.",
    highlights: [
      "Addressed high-level panel on non-economic loss, displacement, and adaptation finance.",
      "Called for accessible, grant-based financing mechanisms for frontline vulnerable states.",
      "Stressed that climate adaptation is an immediate humanitarian and developmental imperative."
    ],
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
    badge: "Loss & Damage",
    featured: true
  },

  // 6. Speaking at the Science -Policy Forum, Geneva | Global Action on Plastic Pollution
  {
    id: "eng-science-policy-geneva",
    slug: "speaking-science-policy-forum-geneva-plastics",
    title: "Speaking at the Science–Policy Forum, Geneva | Global Action on Plastic Pollution",
    forum: "UNEP Science–Policy Forum",
    category: "Speaking & Keynote",
    year: 2024,
    dates: "June 2024",
    location: "Geneva, Switzerland",
    role: "Representative, Major Groups and Stakeholders",
    summary: "Contributing to international discussions on global action against plastic pollution across its entire lifecycle at the Science–Policy Forum in Geneva.",
    officialNarrative: "It was a privilege to speak at the Science–Policy Forum in Geneva, contributing to international discussions on one of the world's most pressing environmental challenges- plastic pollution. As a representative of the Major Groups and Stakeholders, I highlighted the urgent need for ambitious, science-based, and legally binding actions to address plastic pollution across its entire life cycle.\n\nDuring my intervention, I emphasized that plastic pollution is not only an environmental issue but also a threat to human health, biodiversity, marine ecosystems, climate resilience, and sustainable development. I called for stronger global cooperation to reduce plastic production, promote circular economy solutions, strengthen waste management systems, and accelerate innovation in sustainable alternatives.\n\nI also stressed the importance of ensuring meaningful youth participation and civil society engagement in international environmental negotiations, ensuring that grassroots realities and future generations' interests are reflected in global policy frameworks.",
    highlights: [
      "Spoke on legally binding global instruments to curb lifecycle plastic pollution.",
      "Highlighted impacts on human health, marine ecosystems, and delta resilience.",
      "Championed circular economy solutions and grassroots stakeholder integration."
    ],
    image: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?q=80&w=1000&auto=format&fit=crop",
    badge: "Geneva Plastics",
    featured: true
  },

  // 7. UNEP OEWG-3 Science–Policy Forum
  {
    id: "eng-unep-oewg3",
    slug: "unep-oewg3-geneva",
    title: "UNEP OEWG-3 Science–Policy Forum",
    forum: "United Nations Environment Programme (UNEP)",
    category: "UN Conference",
    year: 2024,
    dates: "June 2024",
    location: "Geneva, Switzerland",
    role: "Representative, Children and Youth Major Group",
    summary: "The third session of the open-ended working group (OEWG-3) under the United Nations Environment Programme (UNEP) in Geneva was a valuable opportunity to engage in global discussions on strengthening the science–policy interface for the sound management of chemicals, waste, and pollution.",
    officialNarrative: "The third session of the open-ended working group (OEWG-3) under the United Nations Environment Programme (UNEP) in Geneva was a valuable opportunity to engage in global discussions on strengthening the science–policy interface for the sound management of chemicals, waste, and pollution.\n\nRepresenting the Children and Youth Major Group, I contributed to discussions on the importance of science-based policymaking, environmental governance, pollution prevention, and meaningful youth participation in international decision-making. The forum highlighted the need for stronger collaboration between governments, scientists, civil society, and young people to transform scientific evidence into effective environmental policies and actions.\n\nThis experience reinforced my commitment to advancing evidence-based environmental solutions, international cooperation, and youth leadership in addressing global environmental challenges and building a healthier, more sustainable future for present and future generations.",
    highlights: [
      "Contributed to global discussions on science-based policymaking and environmental governance.",
      "Represented the Children and Youth Major Group on chemicals, waste, and pollution prevention.",
      "Advocated for stronger collaboration between governments, scientists, and youth leaders."
    ],
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
    badge: "UNEP OEWG-3",
    featured: true
  },

  // 8. Climate Reality Leadership Corps Training | Representing Bangladesh
  {
    id: "eng-climate-reality-corps",
    slug: "climate-reality-leadership-corps-training-bangladesh",
    title: "Climate Reality Leadership Corps Training | Representing Bangladesh",
    forum: "The Climate Reality Project (Founded by Al Gore)",
    category: "Fellowship & Delegation",
    year: 2023,
    dates: "2023",
    location: "Global / Hybrid",
    role: "Certified Climate Reality Leader & Delegate",
    summary: "Completed rigorous international training representing Bangladesh in climate science communication, strategic campaigning, and public mobilization led by former US Vice President Al Gore.",
    officialNarrative: "Completed rigorous international training in climate science communication, strategic campaigning, and public mobilization led by former US Vice President Al Gore. As a representative from Bangladesh, I engaged in deep-dive strategic analysis of delta vulnerability, clean energy acceleration, and grassroots climate storytelling.",
    highlights: [
      "Certified as a Climate Reality Leader to conduct grassroots public climate masterclasses.",
      "Engaged in advanced workshops on renewable energy transition economics and grassroots mobilization."
    ],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop",
    badge: "Climate Reality",
    featured: false
  },

  // 9. Climate Reality Leadership Corps Training | Learning, Leadership & Climate Action
  {
    id: "eng-climate-reality-action",
    slug: "climate-reality-learning-leadership-action",
    title: "Climate Reality Leadership Corps Training | Learning, Leadership & Climate Action",
    forum: "Climate Reality Global Network",
    category: "Fellowship & Delegation",
    year: 2023,
    dates: "2023",
    location: "Global",
    role: "Alumni Leader & Mentor",
    summary: "Facilitated south-south peer exchange on accelerating decentralized renewable energy adoption in deltaic agrarian communities.",
    officialNarrative: "Facilitated south-south peer exchange on accelerating decentralized renewable energy adoption in deltaic agrarian communities. Strengthened leadership methodologies, peer mentorship frameworks, and localized advocacy toolkits across South Asia.",
    highlights: [
      "Trained 50+ young peer climate advocates across South Asia.",
      "Developed presentation toolkits tailored to regional flood and salinity risk."
    ],
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop",
    badge: "Peer Mentorship",
    featured: false
  },

  // 10. Speaking on Climate Action Challenges in Bangladesh's Local Communities
  {
    id: "eng-speaking-local-challenges",
    slug: "speaking-climate-action-challenges-bangladesh-communities",
    title: "Speaking on Climate Action Challenges in Bangladesh's Local Communities",
    forum: "South Asian Climate Resilience Dialogues",
    category: "Speaking & Keynote",
    year: 2023,
    dates: "2023",
    location: "Dhaka & International Virtual",
    role: "Keynote Speaker",
    summary: "Keynote examining real-world obstacles in coastal embankments, climate displacement, and practical barriers to accessing adaptation finance at the grassroots level.",
    officialNarrative: "Keynote examining real-world obstacles in coastal embankments, climate displacement, and practical barriers to accessing adaptation finance at the grassroots level. Drew on extensive fieldwork across haor and coastal delta districts to present concrete policy interventions.",
    highlights: [
      "Detailed the micro-level realities of seasonal floods and coastal saline intrusion.",
      "Discussed how community-led innovations overcome bureaucratic funding delays."
    ],
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1000&auto=format&fit=crop",
    badge: "Keynote Address",
    featured: false
  },

  // 11. Commonwealth Secretariat at COP27
  {
    id: "eng-commonwealth-cop27",
    slug: "commonwealth-secretariat-cop27",
    title: "Commonwealth Secretariat at COP27",
    forum: "Commonwealth Secretariat / UNFCCC",
    category: "UN Conference",
    year: 2022,
    dates: "November 2022",
    location: "Sharm el-Sheikh, Egypt",
    role: "Bangladesh Representative & Delegate",
    summary: "Joining fellow youth leaders, policymakers, researchers, and climate advocates from across the Commonwealth at COP27 was a valuable opportunity to strengthen international collaboration on climate action.",
    officialNarrative: "Joining fellow youth leaders, policymakers, researchers, and climate advocates from across the Commonwealth at COP27 was a valuable opportunity to strengthen international collaboration on climate action. Together, we exchanged knowledge, shared experiences, and explored practical solutions to address the growing impacts of climate change on vulnerable communities.\n\nAs a participant from Bangladesh, I contributed to discussions on the challenges facing local communities, including floods, cyclones, river erosion, salinity intrusion, and climate-induced displacement. I emphasised the importance of community-led adaptation, climate justice, resilient livelihoods, and meaningful youth participation in shaping effective climate policies and sustainable solutions.\n\nThis collective engagement reflected the Commonwealth's shared commitment to building resilient communities, advancing inclusive climate action, and strengthening partnerships that support a more sustainable and climate-resilient future for all member states.",
    highlights: [
      "Presented field evidence on floods, river erosion, and salinity intrusion in Bangladesh.",
      "Emphasized community-led adaptation and climate-induced displacement safeguards.",
      "Co-developed youth policy demands for 56 Commonwealth member states."
    ],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
    badge: "Commonwealth COP27",
    featured: true
  },

  // 12. Speaking on Climate Action Challenges in South Asia
  {
    id: "eng-speaking-south-asia",
    slug: "speaking-climate-action-challenges-south-asia",
    title: "Speaking on Climate Action Challenges in South Asia",
    forum: "Regional Environmental Leadership Colloquium",
    category: "Speaking & Keynote",
    year: 2023,
    dates: "2023",
    location: "Regional Platform",
    role: "Invited Speaker",
    summary: "Regional intervention focusing on cross-border glacier melt, monsoon unpredictability, and joint air pollution and plastic waste frameworks across South Asia.",
    officialNarrative: "Regional intervention focusing on cross-border glacier melt, monsoon unpredictability, and joint air pollution and plastic waste frameworks across South Asia. Addressed common vulnerabilities and advocated for multilateral cooperation.",
    highlights: [
      "Called for cross-border scientific data sharing for early warning systems.",
      "Advocated for regional youth taskforces in SAARC and BIMSTEC."
    ],
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
    badge: "Regional Summit",
    featured: false
  },

  // 13. Youth Negotiator – Bangladesh Government Youth Delegation
  {
    id: "eng-govt-delegation",
    slug: "youth-negotiator-bangladesh-government-delegation",
    title: "Youth Negotiator – Bangladesh Government Youth Delegation",
    forum: "Ministry of Environment, Forest and Climate Change (MoEFCC)",
    category: "Bilateral & Ministerial",
    year: 2023,
    dates: "2023",
    location: "Dhaka & International",
    role: "Youth Negotiator",
    summary: "Selected as an official youth negotiator within the national delegation, tracking negotiations on adaptation finance and technology transfer.",
    officialNarrative: "Selected as an official youth negotiator within the national delegation, tracking negotiations on adaptation finance and technology transfer. Represented national youth perspectives in pre-COP strategy meetings and inter-ministerial reviews.",
    highlights: [
      "Supported delegation background briefings on youth-centric climate indicators.",
      "Tracked Article 7 adaptation communications and global goal on adaptation.",
      "Bridged civil society recommendations with ministerial negotiating tracks."
    ],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
    badge: "Official Negotiator",
    featured: true
  },

  // 14. Bangladesh Youth Representative at COP28
  {
    id: "eng-youth-rep-cop28",
    slug: "bangladesh-youth-representative-cop28",
    title: "Bangladesh Youth Representative at COP28",
    forum: "UN Framework Convention on Climate Change",
    category: "UN Conference",
    year: 2023,
    dates: "November — December 2023",
    location: "Expo City, Dubai, UAE",
    role: "Official Bangladesh Youth Representative",
    summary: "Representing Bangladesh at COP28 was a significant milestone in my journey as a youth leader and climate advocate, engaging global policymakers and fellow youth representatives.",
    officialNarrative: "Representing Bangladesh at COP28 was a significant milestone in my journey as a youth leader and climate advocate. I had the opportunity to engage with global policymakers, experts, and fellow youth representatives to discuss innovative solutions for climate resilience, sustainable development, and inclusive governance. Through meaningful dialogue and collaboration, I contributed youth perspectives to international discussions on climate action and the Sustainable Development Goals. This experience strengthened my commitment to advancing evidence-based policy, empowering young people, and building partnerships that create lasting environmental and social impact. I remain dedicated to driving positive change through leadership, collaboration, and meaningful global engagement.",
    highlights: [
      "Contributed official youth inputs to multilateral adaptation and finance negotiations.",
      "Engaged with international ministers and delegations on coastal vulnerability.",
      "Advocated for rapid operationalization of the Loss and Damage Fund."
    ],
    image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=1000&auto=format&fit=crop",
    badge: "COP28 Representative",
    featured: true
  },

  // 15. International Media Interview – Climate Negotiations
  {
    id: "eng-international-media",
    slug: "international-media-interview-negotiations",
    title: "International Media Interview – Climate Negotiations",
    forum: "UN Climate Summits Press & Broadcast",
    category: "Media & Interview",
    year: 2023,
    dates: "COP27 & COP28",
    location: "Sharm el-Sheikh & Dubai",
    role: "Spokesperson & Climate Negotiator Observer",
    summary: "Interviews to international media during UN climate conferences, amplifying Bangladesh's priorities and the collective voice of the Global South on climate negotiations.",
    officialNarrative: "Interviews to international media during UN climate conferences, amplifying Bangladesh's priorities and the collective voice of the Global South on climate negotiations. Advocated for equitable Loss and Damage financing, increased Climate Finance, and stronger support for adaptation and resilience in climate-vulnerable countries. Highlighted the disproportionate impacts of climate change on frontline communities while promoting climate justice, inclusive decision-making, and ambitious global action under the Paris Agreement.",
    highlights: [
      "Interviewed by leading global environmental correspondents and press corps.",
      "Advocated for equitable Loss & Damage finance mechanisms.",
      "Amplified frontline coastal voices from the Bay of Bengal."
    ],
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop",
    badge: "Media Interview",
    featured: true
  },

  // 16. Youth Negotiator – Global Goal on Adaptation (GGA) & Loss and Damage
  {
    id: "eng-gga-negotiator",
    slug: "youth-negotiator-gga-loss-damage",
    title: "Youth Negotiator – Global Goal on Adaptation (GGA) & Loss and Damage",
    forum: "UNFCCC Negotiating Tracks",
    category: "UN Conference",
    year: 2023,
    dates: "2023",
    location: "Dubai, UAE",
    role: "Thematic Negotiator Observer",
    summary: "Tracking and formulating youth policy inputs for the UAE Framework for Global Climate Resilience (GGA) and the Loss & Damage Transitional Committee outcomes.",
    officialNarrative: "Tracking and formulating youth policy inputs for the UAE Framework for Global Climate Resilience (GGA) and the Loss & Damage Transitional Committee outcomes. Formulated substantive language proposals on regional disaster indicators.",
    highlights: [
      "Analyzed targets across water security, ecosystem resilience, and infrastructure.",
      "Advocated for explicit youth and indigenous rights integration in GGA metrics.",
      "Co-authored negotiation synthesis briefs for Least Developed Countries (LDCs)."
    ],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    badge: "GGA Track",
    featured: false
  },

  // 17. Speaker – Coastal Youth Voices Side Event | UN-COP27
  {
    id: "eng-coastal-youth-cop27",
    slug: "coastal-youth-voices-side-event-cop27",
    title: "Speaker – Coastal Youth Voices Side Event | UN-COP27",
    forum: "Official COP27 Side Event, Blue Zone",
    category: "Speaking & Keynote",
    year: 2022,
    dates: "November 2022",
    location: "Sharm el-Sheikh, Egypt",
    role: "Panelist & Youth Voice",
    summary: "Organized and spoke at the official side event dedicated to amplifying lived experiences from coastal delta youth confronting cyclone surges and salinity.",
    officialNarrative: "Organized and spoke at the official side event dedicated to amplifying lived experiences from coastal delta youth confronting cyclone surges and salinity. Engaged ministers and international NGO leaders on rapid-deployment community grants.",
    highlights: [
      "Showcased documentary photo evidence of cyclone aftermath in Satkhira.",
      "Engaged in dialogue with European and island state ministers on adaptation loss."
    ],
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
    badge: "COP27 Side Event",
    featured: true
  },

  // 18. Bilateral Meeting with the Prime Minister of the Netherlands
  {
    id: "eng-bilateral-netherlands",
    slug: "bilateral-meeting-pm-netherlands",
    title: "Bilateral Meeting with the Prime Minister of the Netherlands",
    forum: "High-Level Bilateral Delegation",
    category: "Bilateral & Ministerial",
    year: 2022,
    dates: "November 2022",
    location: "Sharm el-Sheikh, Egypt",
    role: "Youth Delegate & Policy Contributor",
    summary: "High-level bilateral exchange on delta coalition governance, water management technologies, and Dutch-Bangladeshi adaptation knowledge exchange.",
    officialNarrative: "High-level bilateral exchange with Prime Minister Mark Rutte of the Netherlands on delta coalition governance, nature-based water management technologies, and Dutch-Bangladeshi knowledge exchange for frontline delta defense.",
    highlights: [
      "Discussed mutual delta management challenges and saline barrier engineering.",
      "Advocated for Dutch support in youth climate technology incubators in Bangladesh.",
      "Presented community mangrove protection findings directly to leadership."
    ],
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1000&auto=format&fit=crop",
    badge: "Head of State Meeting",
    featured: true
  },

  // 19. Climate Youth Engagement - Global Youth Forum
  {
    id: "eng-global-youth-forum",
    slug: "climate-youth-engagement-global-forum",
    title: "Climate Youth Engagement — Global Youth Forum (198 Countries)",
    forum: "Global Youth Climate Assembly",
    category: "Fellowship & Delegation",
    year: 2023,
    dates: "2023",
    location: "International / Hybrid",
    role: "Youth Envoy from Bangladesh",
    summary: "Discussed and actively engaged with youth representatives from 198 countries, fostering dialogue on global climate action, sustainable development, and youth leadership.",
    officialNarrative: "Discussed and actively engaged with youth representatives from 198 countries, fostering dialogue on global climate action, sustainable development, and youth leadership. Contributed to discussions on climate adaptation, climate finance, Loss and Damage, and the implementation of the Paris Agreement while exchanging knowledge and best practices across regions. Strengthened international collaboration by building partnerships with youth leaders, policymakers, UN representatives, and civil society organizations, advocating for inclusive, youth-led, and science-based climate solutions that address the priorities of the Global South and accelerate collective action toward a resilient and sustainable future.",
    highlights: [
      "Convened with delegates representing 198 countries across 5 continents.",
      "Co-drafted global youth statement on Paris Agreement Article 6 & Adaptation.",
      "Established South Asian youth coalition for Loss and Damage accountability."
    ],
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop",
    badge: "198 Nations Envoy",
    featured: true
  },

  // 20. Parliamentary meeting with the Egyptian Climate Ministry
  {
    id: "eng-parliamentary-egypt",
    slug: "parliamentary-meeting-egyptian-ministry",
    title: "Parliamentary Meeting with the Egyptian Climate Ministry",
    forum: "COP27 Ministerial Inter-parliamentary Dialogue",
    category: "Bilateral & Ministerial",
    year: 2022,
    dates: "November 2022",
    location: "Sharm el-Sheikh, Egypt",
    role: "Youth Envoy",
    summary: "Bilateral consultative session with Egyptian COP27 host ministry officials on youth inclusivity in National Adaptation Plans (NAPs) and African-Asian south-south cooperation.",
    officialNarrative: "Bilateral consultative session with Egyptian COP27 host ministry officials on youth inclusivity in National Adaptation Plans (NAPs) and African-Asian south-south cooperation. Discussed regional climate resilience and youth mobilization mechanisms.",
    highlights: [
      "Consulted with Egyptian environment ministry leadership on host-presidency priorities.",
      "Shared ESN youth mobilization methodologies with Middle East & North Africa delegations.",
      "Promoted joint coastal resilience knowledge transfer."
    ],
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1000&auto=format&fit=crop",
    badge: "Ministerial Dialogue",
    featured: false
  },

  // 21. Youth Collaboration for Environmental Advocacy and Renewable Energy Adoption
  {
    id: "eng-youth-collab-renewable",
    slug: "youth-collaboration-environmental-advocacy-renewable-energy",
    title: "Youth Collaboration for Environmental Advocacy and Renewable Energy Adoption",
    forum: "Clean Energy Youth Coalition",
    category: "Fellowship & Delegation",
    year: 2023,
    dates: "2023",
    location: "Dhaka, Bangladesh",
    role: "Co-Convener",
    summary: "Convened clean energy innovators and student engineers to advocate for rooftop solar incentives, smart grid pilots, and just energy transitions.",
    officialNarrative: "Convened clean energy innovators and student engineers to advocate for rooftop solar incentives, smart grid pilots, and just energy transitions in coastal and urban communities across Bangladesh.",
    highlights: [
      "Formulated policy recommendations submitted to energy regulatory bodies.",
      "Facilitated university workshops on solar mini-grids for remote river islands."
    ],
    image: "",
    badge: "Clean Energy",
    featured: false
  },

  // 22. Speaking on Climate Justice at COP28
  {
    id: "eng-climate-justice-cop28",
    slug: "speaking-climate-justice-cop28",
    title: "Speaking on Climate Justice at COP28",
    forum: "UNFCCC COP28 Plenary / Pavilion",
    category: "Speaking & Keynote",
    year: 2023,
    dates: "December 2023",
    location: "Dubai, UAE",
    role: "Keynote Speaker",
    summary: "Speaking on the international stage about climate justice, advocating for equitable and inclusive climate action for the world's most vulnerable communities.",
    officialNarrative: "At the 28th United Nations Climate Change Conference (COP28), I had the privilege of speaking on the international stage about climate justice, advocating for equitable and inclusive climate action for the world's most vulnerable communities. My intervention highlighted the disproportionate impacts of climate change on developing countries, particularly coastal and climate-vulnerable regions, while calling for stronger commitments to climate finance, adaptation, and loss and damage.\n\nDrawing on my experience working with youth, local communities, and environmental organisations in Bangladesh, I emphasised the importance of meaningful youth participation in climate decision-making and the need to ensure that frontline voices are represented in global policy discussions. My contribution reinforced the principle that climate justice is not only an environmental issue but also a matter of human rights, social equity, and sustainable development.\n\nSpeaking at COP28 strengthened my commitment to advancing evidence-based, inclusive, and locally led climate solutions through international collaboration, policy advocacy, and youth leadership.",
    highlights: [
      "High-profile address on human rights, climate justice, and equity for developing states.",
      "Demanded predictable climate finance for coastal communities.",
      "Highlighted grassroots models developed across Bangladesh's coastal belt."
    ],
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1000&auto=format&fit=crop",
    badge: "Keynote Speech",
    featured: true
  },

  // 23. Speaking health Challenges Facing Women in Coastal Bangladesh
  {
    id: "eng-speaking-health-women",
    slug: "speaking-health-challenges-women-coastal-bangladesh",
    title: "Speaking on Health Challenges Facing Women in Coastal Bangladesh",
    forum: "Gender & Climate Nexus Forum",
    category: "Speaking & Keynote",
    year: 2023,
    dates: "2023",
    location: "International Platform",
    role: "Invited Keynote Speaker",
    summary: "Elevating the intersection of saltwater intrusion, reproductive health crises, and water collection burdens on coastal rural women.",
    officialNarrative: "Keynote presentation elevating the intersection of saltwater intrusion, reproductive health crises, and daily water collection burdens on coastal rural women in southwest Bangladesh. Urged development partners to allocate dedicated gender-responsive adaptation grants.",
    highlights: [
      "Presented epidemiological data on hypertension and preeclampsia caused by drinking saline water.",
      "Demanded gender-responsive climate adaptation budgets for community desalination filters."
    ],
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop",
    badge: "Gender & Climate",
    featured: true
  },

  // 24. Empowering Coastal Youth for Climate Action and Resilience
  {
    id: "eng-empowering-coastal-youth",
    slug: "empowering-coastal-youth-climate-action",
    title: "Empowering Coastal Youth for Climate Action and Resilience",
    forum: "National Youth Climate Assembly",
    category: "Speaking & Keynote",
    year: 2023,
    dates: "2023",
    location: "Khulna, Bangladesh",
    role: "Lead Speaker & Facilitator",
    summary: "Keynote address inspiring 600+ young student delegates to transition from passive awareness to active community disaster monitoring and ecosystem restoration.",
    officialNarrative: "Keynote address inspiring 600+ young student delegates to transition from passive awareness to active community disaster monitoring and ecosystem restoration across vulnerable coastal unions.",
    highlights: [
      "Launched the Coastal Youth Volunteer Cadre across 8 unions.",
      "Conducted GIS mangrove health monitoring workshop."
    ],
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop",
    badge: "Youth Leadership",
    featured: false
  },

  // 25. Representing Bangladesh's Coastal Communities on the Global Stage
  {
    id: "eng-representing-coastal-communities",
    slug: "representing-bangladesh-coastal-communities-global-stage",
    title: "Representing Bangladesh's Coastal Communities on the Global Stage",
    forum: "Multilateral Climate Assemblies",
    category: "UN Conference",
    year: 2023,
    dates: "2022 — 2024",
    location: "Global Summits",
    role: "International Climate Delegate",
    summary: "Consistently bringing authentic, verified grassroots narratives from coastal villages of Satkhira, Bagerhat, and Barguna to high-level international negotiation rooms.",
    officialNarrative: "Consistently bringing authentic, verified grassroots narratives from coastal villages of Satkhira, Bagerhat, and Barguna to high-level international negotiation rooms. Grounding high-level diplomatic policy in frontline delta reality.",
    highlights: [
      "Represented frontline community testimonials across UN and ministerial forums.",
      "Insisted on direct locally led adaptation mechanisms in multilateral fund governance."
    ],
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop",
    badge: "Grassroots Representation",
    featured: false
  },

  // 26. Representing Bangladesh on the Global Stage
  {
    id: "eng-cvf-global-stage",
    slug: "representing-bangladesh-cvf-fellow",
    title: "Representing Bangladesh on the Global Stage",
    forum: "Climate Vulnerable Forum (CVF) & V20",
    category: "Fellowship & Delegation",
    year: 2023,
    dates: "2023 — 2024",
    location: "Global / Multi-country",
    role: "CVF Youth Fellow (Selected 12 of 7,265 Applicants)",
    summary: "As one of only 12 Climate Vulnerable Forum (CVF) Youth Fellows selected from 7,265 applicants across 64 climate-vulnerable countries, I had the opportunity to amplify the voices of communities most affected by climate change.",
    officialNarrative: "Representing Bangladesh on the global stage has been a great honour and responsibility. As one of only 12 Climate Vulnerable Forum (CVF) Youth Fellows selected from 7,265 applicants across 64 climate-vulnerable countries, I had the opportunity to amplify the voices of communities most affected by climate change. The fellowship strengthened my knowledge of climate adaptation, resilience, climate diplomacy, and international policy while enabling me to engage with global experts and decision-makers. I proudly represented Bangladesh by advocating for climate justice, youth leadership, and locally led solutions, ensuring that the experiences and priorities of vulnerable coastal communities contribute to shaping global climate action.",
    highlights: [
      "Top 12 globally selected fellow from 7,265 applicants across 64 countries.",
      "Formulated policy proposals for CVF Climate Prosperity Plans.",
      "Direct engagement with global economists and climate envoys."
    ],
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop",
    badge: "CVF Fellow (12/7,265)",
    featured: true
  },

  // 27. Project Presentation: Empowering Coastal Women Through Sustainable Product Development
  {
    id: "eng-presentation-women-products",
    slug: "presentation-empowering-coastal-women-sustainable-products",
    title: "Project Presentation: Empowering Coastal Women Through Sustainable Product Development",
    forum: "Green Innovation & Livelihoods Showcase",
    category: "Speaking & Keynote",
    year: 2023,
    dates: "2023",
    location: "Dhaka & International Hybrid",
    role: "Project Presenter & Innovator",
    summary: "Comprehensive showcase of upcycling and circular craft initiatives empowering coastal women impacted by salinity, turning natural reed fibers into sustainable export-grade products.",
    officialNarrative: "Comprehensive showcase of upcycling and circular craft initiatives empowering coastal women impacted by salinity, turning natural reed fibers into sustainable export-grade products, strengthening financial independence and climate adaptation resilience.",
    highlights: [
      "Presented economic model for alternative livelihoods in climate-displaced households.",
      "Exhibited upcycled mangrove honey and organic packaging micro-enterprises."
    ],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop",
    badge: "Innovation Showcase",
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
    coverImage: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1000&auto=format&fit=crop",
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
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop",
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
    coverImage: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=1000&auto=format&fit=crop",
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
    coverImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop",
    tags: ["Interview", "ESN", "Community Leadership", "Media"],
    featured: true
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
  { id: "hero", name: "Hero Section", isEnabled: true, order: 1 },
  { id: "metrics", name: "Impact Metrics at a Glance", isEnabled: true, order: 2 },
  { id: "about", name: "About & Core Mission", isEnabled: true, order: 3 },
  { id: "focus", name: "Focus Areas Pathways", isEnabled: true, order: 4 },
  { id: "representation", name: "Global Climate Representation", isEnabled: true, order: 5 },
  { id: "projects", name: "Featured Impact Projects", isEnabled: true, order: 6 },
  { id: "awards", name: "Honors & Distinctions", isEnabled: true, order: 7 },
  { id: "media", name: "Media, Speeches & Publications", isEnabled: true, order: 8 },
  { id: "cta", name: "Collaboration Call-to-Action", isEnabled: true, order: 9 }
];

export const initialSiteSettings: SiteSettings = {
  siteName: "Imran Hossain | Climate Leadership",
  metaTitle: "Imran Hossain — Climate Leader, Policy Advocate & ESN President",
  metaDescription: "Official website and climate leadership portfolio of Imran Hossain. UN delegate (COP27, COP28, UNGA 79), founder of ESN, and environmental innovator.",
  contactEmail: "connect@imranhossain.org",
  announcement: {
    enabled: true,
    text: "UNGA 79 and Summit of the Future · New York, 2024",
    linkUrl: "/global-representation",
    badge: "Global Update"
  },
  enablePublicInquiries: true
};
