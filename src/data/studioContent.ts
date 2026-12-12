export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  seoTitle: string;
  tagline: string;
  scope: string;
  description: string;
  aspect: "16:9" | "9:16";
  vimeoId: string;
  isFlagship?: boolean;
  whatWeOffer: string[];
  example?: string;
  howWeWork?: string[];
  keyMessage?: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  category:
    | "Feature Film Support"
    | "Advertising"
    | "Hybrid Films"
    | "Microdramas"
    | "Workflow"
    | "Virtual Production"
    | "VFX";
  format: string;
  aspect: "16:9" | "9:16";
  vimeoId: string;
  challenge: string;
  approach: string;
  liveAction: string;
  digitalCreated: string;
  result: string;
}

export interface StudioReelItem {
  id: string;
  vimeoId: string;
  title: string;
  category: string;
  spec: string;
}

export const STUDIO_SHOWREEL_VIMEO_ID = "1252619206";

export const STUDIO_REEL_GALLERY: StudioReelItem[] = [
  {
    id: "reel-showreel",
    vimeoId: "1252619206",
    title: "Studio Master Showreel",
    category: "Showreel",
    spec: "Live-Action + AI-Enhanced Worlds",
  },
  {
    id: "reel-01",
    vimeoId: "1252620103",
    title: "Live-Action Production Design",
    category: "Feature Film Support",
    spec: "Environment & Set Extension",
  },
  {
    id: "reel-02",
    vimeoId: "1252620150",
    title: "Hybrid Advertising & Commercials",
    category: "Advertising",
    spec: "Commercial Film Integration",
  },
  {
    id: "reel-03",
    vimeoId: "1252620424",
    title: "AI Hybrid Cinema Sequence",
    category: "Hybrid Films",
    spec: "Performance + Digital World",
  },
  {
    id: "reel-04",
    vimeoId: "1252620010",
    title: "Vertical Microdrama Reel",
    category: "Microdramas",
    spec: "Mobile-First Episodic Story",
  },
  {
    id: "reel-05",
    vimeoId: "1252620946",
    title: "Production Workflow Pipeline",
    category: "Workflow",
    spec: "Look Dev & Continuity",
  },
  {
    id: "reel-06",
    vimeoId: "1252620105",
    title: "Virtual Production & Digital Sets",
    category: "Virtual Production",
    spec: "Digital Location Design",
  },
  {
    id: "reel-07",
    vimeoId: "1252620104",
    title: "AI VFX & Environment Enhancement",
    category: "VFX",
    spec: "Set Extension & Compositing",
  },
  {
    id: "reel-08",
    vimeoId: "1252620752",
    title: "Generated Cinematic Worlds",
    category: "Fully AI-Generated",
    spec: "Visual Storytelling Sequence",
  },
  {
    id: "reel-09",
    vimeoId: "1252621559",
    title: "Music Video Visual Direction",
    category: "Music Videos",
    spec: "Performance & Visual Worlds",
  },
  {
    id: "reel-10",
    vimeoId: "1252621487",
    title: "Brand & Product Visual Film",
    category: "Brand Films",
    spec: "Corporate & Explainer Cinema",
  },
];

export interface ApproachStage {
  stage: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/services", hasDropdown: true },
  { label: "OUR WORK", href: "/work" },
  { label: "OUR APPROACH", href: "/approach" },
  { label: "CONTACT", href: "/contact" },
] as const;

export const ABOUT_COPY = {
  headline: "Where filmmaking meets the next generation of production.",
  paragraphs: [
    "We are a creative film and production studio exploring new possibilities at the intersection of storytelling, live-action filmmaking and artificial intelligence. We believe technology is most powerful when it serves a clear creative vision.",
    "Our work spans AI-enhanced production design for live-action films, AI hybrid advertising, cinematic films, microdramas, virtual production, AI-assisted workflows and visual effects. We bring together creative direction, screen storytelling, production-design thinking, live-action production and AI-assisted workflows to develop visual experiences with purpose and cinematic coherence.",
    "We do not believe every project should be made entirely with AI. Some stories need real actors, practical locations and physical sets. Others need digitally created environments or a carefully designed hybrid approach. Our role is to find the right combination for the story and the production.",
  ],
  belief: "Storytelling comes first. Technology follows.",
  vision:
    "To help filmmakers create more ambitious visual experiences without losing the craft, clarity and emotional power of cinema.",
  whyWorkWithUs: [
    {
      title: "Filmmaker’s perspective",
      description: "Story, performance and visual language lead every decision.",
    },
    {
      title: "Hybrid production thinking",
      description: "Combine live-action, AI, digital production design and conventional VFX.",
    },
    {
      title: "Visual ambition",
      description: "Explore environments and elements that may be difficult to produce physically.",
    },
    {
      title: "Practical collaboration",
      description: "Work with existing directors, producers, production houses and post teams.",
    },
    {
      title: "Human creative control",
      description: "AI supports the process; filmmakers approve the creative decisions.",
    },
    {
      title: "Production realism",
      description:
        "Recommend savings or efficiencies only where the project scope and execution support them.",
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "ai-enhanced-production-design",
    title: "AI-Enhanced Production Design for Live-Action Films",
    seoTitle: "AI-Enhanced Production Design for Live-Action Films",
    tagline: "Build the world. Preserve the performance. Make the impossible feel photographed.",
    scope:
      "Feature-film environments, digital sets, creatures, animals and seamless live-action integration",
    description:
      "We partner with filmmakers, directors and producers to expand the visual world of live-action films using AI-assisted creation and established film-production techniques. From vast environments and period architecture to extraordinary creatures and photoreal animals, we help design, create and integrate visual elements that serve the scene—not distract from it. Every enhancement is developed around the story, production design, camera perspective, lighting direction, lens language and atmosphere of the original footage. The aim is a cohesive cinematic image that feels as though it belongs in the film from the beginning.",
    aspect: "16:9",
    vimeoId: "1252620103",
    isFlagship: true,
    whatWeOffer: [
      "AI-assisted creation and enhancement of large-scale environments, landscapes and locations",
      "Digital set extensions for palaces, cities, villages, interiors, battlefields and complex spaces",
      "Creature, animal and fantasy-character concept development and visual creation",
      "Period, historical, futuristic and imaginary production-design elements",
      "Environment replacement, background enhancement and scene expansion",
      "Lighting, atmosphere, perspective and camera-angle matching for visual integration",
      "AI-assisted VFX elements, compositing support and finishing with the production team",
      "Shot- or sequence-specific visual problem-solving during production and post-production",
    ],
    example:
      "Imagine a live-action scene shot on a controlled location. The story requires an enormous ancient city beyond the walls, distant armies on the horizon and a mythical creature moving through the environment. We help develop the visual world and integrate the digital elements so scale, perspective, lighting, atmosphere and camera movement feel consistent with the photographed scene.",
    howWeWork: [
      "Understand the screenplay, scene intention, director’s vision and production constraints.",
      "Review available footage, location/set references, camera information and lighting conditions.",
      "Develop the visual design for the environment, creature or enhancement in line with the film’s production design.",
      "Choose the appropriate combination of AI generation, 2D/3D assets, compositing and conventional VFX.",
      "Create, test and refine the elements against the actual shot or agreed visual references.",
      "Integrate, review and finish the work for continuity across the sequence.",
    ],
    keyMessage:
      "You do not need to rebuild an entire world to make a scene feel bigger. Bring us the scene, the challenge or the visual you are trying to achieve. We will explore how AI-assisted production design and VFX can help realise it—while respecting the film’s creative language.",
  },
  {
    number: "02",
    slug: "ai-hybrid-advertising-commercial-films",
    title: "AI Hybrid Advertising & Commercial Films",
    seoTitle: "AI Hybrid Advertising & Commercial Film Production",
    tagline: "Big ideas. Bigger visual possibilities. Smarter production.",
    scope: "TVCs, digital ads, product films and brand campaigns",
    description:
      "AI Hybrid Advertising combines traditional filmmaking with AI-assisted creation to produce visually ambitious campaigns. We bring together real actors, product cinematography, live-action footage, digital environments, CGI and visual effects—choosing the right method for each shot.",
    aspect: "16:9",
    vimeoId: "1252620150",
    whatWeOffer: [
      "AI hybrid TV commercials and brand films",
      "Digital advertisements and social campaigns",
      "Product films and product visualisation",
      "Luxury, lifestyle, fashion and beauty campaigns",
      "Automotive, food and beverage commercials",
      "Real estate, architecture and infrastructure films",
      "Campaign films, teasers, launch films and cut-downs",
    ],
    example:
      "Film a real product or performer in a controlled environment, then build a distinctive world around them—a surreal landscape, futuristic city or atmospheric architectural space—where it serves the campaign idea.",
    howWeWork: [
      "Develop the concept, script and creative treatment.",
      "Decide what should be filmed physically and what can be created or enhanced digitally.",
      "Shoot actors, products and essential live-action footage.",
      "Create digital environments and visual elements.",
      "Integrate through editing, compositing and VFX.",
      "Complete colour, sound and final delivery.",
    ],
  },
  {
    number: "03",
    slug: "ai-hybrid-films",
    title: "AI Hybrid Films",
    seoTitle: "AI Hybrid Films — Short Films, Feature Films & Web Series",
    tagline: "Real performances. Expansive worlds. One coherent cinematic vision.",
    scope: "Short films, feature films and web series",
    description:
      "We combine conventional filmmaking with AI-generated and digitally enhanced visual elements. Real actors, physical production and cinematography can work alongside digital locations, sets, landscapes, creatures, crowds and visual effects. The goal is to help filmmakers realise ambitious visual concepts while keeping narrative, performance and directorial intent in control.",
    aspect: "16:9",
    vimeoId: "1252620424",
    whatWeOffer: [
      "AI hybrid feature films and short films",
      "Web series and episodic fiction",
      "Historical, period and mythology-inspired stories",
      "Science-fiction, fantasy and adventure films",
      "Complex environment and action-sequence enhancement",
      "Digital crowds, locations and set extensions",
      "AI-assisted post-production and scene creation",
    ],
    example:
      "An epic story may require an ancient capital, a vast landscape and a world beyond the practical location. Live-action performances can be captured on a suitable set or location, while selected digital elements expand the world and are integrated through VFX and finishing.",
  },
  {
    number: "04",
    slug: "ai-microdramas-vertical-series",
    title: "AI Microdramas & Vertical Series",
    seoTitle: "AI Microdramas & Vertical Series | AI Hybrid Film Studio",
    tagline: "Short episodes. Powerful hooks. Stories that keep viewers watching.",
    scope: "Mobile-first episodic fiction and branded microdramas",
    description:
      "Microdramas are compact, episodic stories designed primarily for mobile-first viewing. We develop and produce vertical fiction with strong characters, fast-moving conflict, emotional turns and compelling episode endings. AI-assisted workflows can support visual development, recurring environments and production variations.",
    aspect: "9:16",
    vimeoId: "1252620010",
    whatWeOffer: [
      "AI-generated and AI hybrid microdrama series",
      "Vertical fiction and episodic series",
      "Romance, thriller, suspense, crime and mystery",
      "Family and relationship dramas",
      "Fantasy and science-fiction stories",
      "Branded microdramas, original concepts and trailers",
      "Character and environment continuity",
      "Vertical promotional content",
    ],
  },
  {
    number: "05",
    slug: "ai-film-video-production-workflows",
    title: "AI Film & Video Production Workflows",
    seoTitle: "AI Film & Video Production Workflow Services",
    tagline: "A smarter creative pipeline—from the first brief to the final master.",
    scope: "AI workflow design and execution for repeatable, production-ready content",
    description:
      "We design and execute structured AI-assisted workflows for filmmakers, production houses, agencies and content teams. Rather than relying on one tool or one-click generation, we build a practical process around the project’s creative goals, visual style, shot requirements, continuity needs and delivery formats. The workflow can combine human-led creative decisions with the right AI image, video, audio and post-production tools.",
    aspect: "16:9",
    vimeoId: "1252620946",
    whatWeOffer: [
      "Workflow planning for AI-assisted films, advertisements and social content",
      "Tool and model selection based on shot type, visual demands and production constraints",
      "Script-to-shot breakdown, visual references and style development",
      "Character, wardrobe, prop and location continuity systems",
      "Image-to-video, text-to-video and shot-generation workflows",
      "Batch generation, version tracking, review and approval stages",
      "Editing, upscaling, cleanup, colour, sound and delivery workflows",
      "Reusable workflow documentation for in-house teams and repeat projects",
    ],
    example:
      "An agency needs a repeatable way to create a campaign in multiple formats. We establish the visual direction, prepare consistent references, define generation and review stages, organise versions and build a finishing workflow for widescreen, vertical and platform-specific outputs.",
    howWeWork: [
      "Understand the brief, audience, story and delivery requirements.",
      "Map the production into creative, generation, review and finishing stages.",
      "Select suitable tools and define reference, prompting and continuity methods.",
      "Create test shots and approve the visual direction before scaling up.",
      "Generate and curate shots with human review at defined checkpoints.",
      "Edit, finish, quality-check and deliver approved masters.",
    ],
  },
  {
    number: "06",
    slug: "virtual-production-digital-environments",
    title: "Virtual Production & Digital Environments",
    seoTitle: "Virtual Production & Digital Environments | AI Hybrid Film Studio",
    tagline: "Create worlds beyond physical locations.",
    scope: "Virtual sets, digital locations and environment extensions",
    description:
      "Virtual production brings physical filmmaking and digital environments together. Depending on the project, the workflow may include real-time 3D environments, game engines, digital sets, green-screen production, LED stages and AI-assisted environment creation. LED-stage production is arranged as a partner-delivered capability through suitable facilities or partners.",
    aspect: "16:9",
    vimeoId: "1252620105",
    whatWeOffer: [
      "Virtual set and environment development",
      "Digital location creation and visualisation",
      "AI-generated cinematic environments",
      "Green-screen environment replacement",
      "Digital set and location extensions",
      "Virtual location scouting and production planning",
      "Background and landscape creation",
      "LED-stage environment content and preparation through suitable facilities or partners",
      "Digital environment integration and finishing",
    ],
  },
  {
    number: "07",
    slug: "ai-vfx-environment-enhancement",
    title: "AI VFX & Environment Enhancement",
    seoTitle: "AI VFX, Digital Set Extensions & Environment Enhancement",
    tagline: "Enhance the frame. Expand the world.",
    scope: "Background creation, set extensions, compositing and visual effects",
    description:
      "AI-assisted VFX combines generative tools with conventional visual-effects techniques to enhance footage, create visual elements and transform environments. Elements are reviewed and integrated through compositing, editing and finishing.",
    aspect: "16:9",
    vimeoId: "1252620104",
    whatWeOffer: [
      "Environment and background enhancement",
      "Background replacement and cleanup",
      "Digital set and location extensions",
      "AI-assisted CGI elements and compositing",
      "Digital crowd and background enhancement",
      "Sky, weather and atmospheric effects",
      "Object removal and scene cleanup",
      "Historical and period-environment enhancement",
      "Visual enhancement and AI-assisted post-production",
    ],
  },
  {
    number: "08",
    slug: "fully-ai-generated-film-production",
    title: "Fully AI-Generated Film Production",
    seoTitle: "Fully AI-Generated Film Production | AI Hybrid Film Studio",
    tagline: "Entirely new cinematic worlds, created from imagination.",
    scope: "AI-generated short films, trailers and cinematic sequences",
    description:
      "For projects suited to a predominantly generated approach, we use AI image and video workflows, creative direction, character and world development, editing and sound design to create cinematic content without conventional live-action shooting for every scene.",
    aspect: "16:9",
    vimeoId: "1252620752",
    whatWeOffer: [
      "Fully AI-generated short films and fiction",
      "AI cinematic trailers and promotional films",
      "Fantasy, science-fiction and historical concepts",
      "AI-generated characters and environments",
      "AI-generated film sequences",
      "AI-assisted animation and cinematic visual stories",
    ],
    howWeWork: [
      "Develop the concept, story and creative direction.",
      "Establish character, world and visual-style references.",
      "Generate and refine shots using suitable AI workflows.",
      "Review continuity, motion and visual quality.",
      "Edit, finish sound and colour, and deliver the final film.",
    ],
  },
  {
    number: "09",
    slug: "music-videos-cinematic-visual-content",
    title: "Music Videos & Cinematic Visual Content",
    seoTitle: "Music Videos & Cinematic Visual Content | AI Hybrid Film Studio",
    tagline: "Give the music a world of its own.",
    scope: "Music videos, artist promos, lyric videos and visualisers",
    description:
      "We create distinctive music videos and artist content by combining live-action performance, AI-generated visuals, cinematic environments and creative post-production.",
    aspect: "16:9",
    vimeoId: "1252621559",
    whatWeOffer: [
      "AI hybrid and fully AI-generated music videos",
      "Artist promotional films",
      "Lyric videos and visualisers",
      "Album and single launch films",
      "Cinematic teasers and performance-based videos",
      "Digital promotional content and visual sequences",
    ],
  },
  {
    number: "10",
    slug: "corporate-explainer-brand-films",
    title: "Corporate, Explainer & Brand Films",
    seoTitle: "Corporate, Explainer & Brand Films | AI Hybrid Film Studio",
    tagline: "Make complex ideas clear. Make your brand memorable.",
    scope: "Corporate profiles, product films and explainers",
    description:
      "We help organisations communicate products, services, vision and identity through professionally produced films. AI-assisted production can support visual explanations, product environments and cinematic sequences while keeping the communication clear and audience-focused.",
    aspect: "16:9",
    vimeoId: "1252621487",
    whatWeOffer: [
      "Corporate profile and brand films",
      "Product demonstration films and explainers",
      "Technology and SaaS films",
      "Real estate, architecture and infrastructure films",
      "Industrial and manufacturing films",
      "Internal communication and training films",
      "Investor presentation films",
      "AI-assisted motion graphics and visualisation",
    ],
  },
];

export const PORTFOLIO_FILTERS = [
  "All",
  "Feature Film Support",
  "Advertising",
  "Hybrid Films",
  "Microdramas",
  "Workflow",
  "Virtual Production",
  "VFX",
] as const;

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "cs-ancient-citadel",
    title: "Beyond the Courtyard — Period Set Expansion",
    category: "Feature Film Support",
    format: "Feature Film Sequence · 2.39:1",
    aspect: "16:9",
    vimeoId: "1252620103",
    challenge:
      "A live-action historical scene was filmed on a controlled physical courtyard, but the script required an expansive ancient capital and distant movement beyond the walls.",
    approach:
      "Matched camera focal length, afternoon sun angle, and atmospheric haze from the production plate before building layered digital architecture.",
    liveAction: "Principal actors, foreground stone walls, practical props, and dolly camera move.",
    digitalCreated: "Distant citadel skyline, atmospheric depth layers, and horizon scale extension.",
    result:
      "Cohesive wide establishing shots integrated into the live-action edit without rebuilding physical sets.",
  },
  {
    id: "cs-luxury-campaign",
    title: "Monolith Horizon — Hybrid Brand Commercial",
    category: "Advertising",
    format: "Commercial Film · 16:9 & 9:16",
    aspect: "16:9",
    vimeoId: "1252620150",
    challenge:
      "Deliver an international-scale automotive and product environment within a tight studio shoot window.",
    approach:
      "Captured hero product and talent under controlled studio lighting, then built bespoke brutalist and desert environments around the reflections.",
    liveAction: "Studio-lit talent performance and high-speed product cinematography.",
    digitalCreated:
      "Architectural desert landscapes, sky replacement, and atmospheric light integration.",
    result: "Mastered across widescreen TVC and vertical social cut-downs with consistent visual language.",
  },
  {
    id: "cs-vertical-thriller",
    title: "Midnight Signal — Vertical Microdrama Pilot",
    category: "Microdramas",
    format: "Vertical Series · 9:16",
    aspect: "9:16",
    vimeoId: "1252620010",
    challenge:
      "Maintain recurring nocturnal city locations and character continuity across fast-paced 90-second mobile episodes.",
    approach:
      "Designed a repeatable character-and-location continuity workflow combining live performance plates with controlled digital environments.",
    liveAction: "Close-up actor performances and dialogue coverage.",
    digitalCreated: "Recurring rain-slicked skyline backdrops and atmospheric transitions.",
    result: "Mobile-first episodic pilot ready for rapid multi-episode production.",
  },
  {
    id: "cs-hybrid-short",
    title: "The Last Observatory — Sci-Fi Hybrid Short",
    category: "Hybrid Films",
    format: "Short Film · 2.39:1",
    aspect: "16:9",
    vimeoId: "1252620424",
    challenge:
      "Realise an ambitious sci-fi interior and exterior planetary vista while keeping intimate human drama at the centre.",
    approach:
      "Protected natural actor lighting on a minimal practical set and extended the observatory dome and exterior horizon digitally.",
    liveAction: "Two-hander dialogue scenes, practical console props, and handheld camera work.",
    digitalCreated: "Orbital dome extension, exterior terrain, and composited atmospheric lighting.",
    result: "Seamless blend of human performance and speculative world-building.",
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    stage: "01",
    title: "STORY & CREATIVE INTENT",
    description:
      "Understand the brief, screenplay, audience, scene objective and filmmaker’s vision.",
  },
  {
    stage: "02",
    title: "VISUAL DEVELOPMENT",
    description:
      "Establish the look, production-design language, references, characters, environments and shot requirements.",
  },
  {
    stage: "03",
    title: "PRODUCTION STRATEGY",
    description:
      "Decide what should be captured practically, created with AI, built in 2D/3D or completed through VFX.",
  },
  {
    stage: "04",
    title: "LIVE-ACTION & AI CREATION",
    description:
      "Capture live-action elements where required and create selected digital environments, assets and sequences.",
  },
  {
    stage: "05",
    title: "INTEGRATION & FINISHING",
    description:
      "Combine elements through editing, compositing, VFX, colour grading, sound design and quality control.",
  },
  {
    stage: "06",
    title: "FINAL DELIVERY",
    description:
      "Deliver approved masters and platform versions in the formats agreed for cinema, OTT, television and digital.",
  },
];

export const SUPPORTING_CAPABILITIES = [
  {
    title: "AI Character & Digital Human Creation",
    description:
      "Character development, consistent digital identities, digital presenters and virtual brand ambassadors.",
  },
  {
    title: "AI Animation & Motion Design",
    description:
      "AI-assisted animation, 2D/3D visual content, explainers, motion posters and title sequences.",
  },
  {
    title: "Content Adaptation & Localisation",
    description:
      "Multi-language voiceovers, dubbing support, subtitles, regional-language versions and format adaptation.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What is AI-enhanced production design for live-action films?",
    answer:
      "It is the use of AI-assisted creation alongside production design, cinematography and VFX to develop or enhance environments, digital sets, creatures, animals and other visual elements in a live-action film. The elements are designed to fit the scene’s story, camera perspective, lighting and visual style.",
  },
  {
    question: "Can you work on an existing live-action film?",
    answer:
      "Yes. Subject to footage quality, available references and technical feasibility, we can assess selected shots or sequences for environment enhancement, set extensions, creature or animal elements, background replacement and visual-effects integration.",
  },
  {
    question: "Can you create large environments, historical sets or fantasy worlds?",
    answer:
      "We can help develop and create digital environments and set extensions for historical, period, futuristic, fantasy and other cinematic worlds. The approach depends on the intended look, shot requirements and production pipeline.",
  },
  {
    question: "Can you create creatures and realistic animals?",
    answer:
      "We can assist with AI-supported creature and animal visual development and shot creation. The final method—AI generation, 2D/3D assets, animation, compositing or a hybrid approach—depends on the scene and quality requirements.",
  },
  {
    question: "How do you make an AI-generated environment look like it was filmed on set?",
    answer:
      "We plan around the photographed scene: camera angle and movement, lens perspective, lighting direction, scale, shadows, atmosphere, colour and depth. The result is reviewed and refined through compositing and finishing so the elements feel coherent with the live-action plate.",
  },
  {
    question: "What is AI Hybrid Filmmaking?",
    answer:
      "It combines traditional film production with AI-generated or AI-assisted elements. A project may include real actors, physical cinematography, digital environments, AI-generated assets and conventional VFX in the same film.",
  },
  {
    question: "How is hybrid filmmaking different from fully AI-generated films?",
    answer:
      "Hybrid filmmaking combines live-action footage with digital or AI-generated elements. Fully AI-generated films rely predominantly on generated imagery and video rather than conventional live-action photography for every scene.",
  },
  {
    question: "What do you mean by AI Film & Video Production Workflows?",
    answer:
      "We design structured processes for using AI across development, visual design, shot creation, continuity checks, editing, finishing and delivery. The workflow is selected to suit the project rather than relying on one tool for every task.",
  },
  {
    question: "Can AI reduce production costs?",
    answer:
      "It may reduce selected requirements such as travel, location use, set construction or certain visual-effects tasks in suitable projects. Actual savings depend on the creative brief, production plan, technical requirements and quality expectations. We do not promise a fixed percentage.",
  },
  {
    question: "Do you provide virtual production or LED-stage shoots?",
    answer:
      "We provide digital environment development and virtual-production planning. Access to LED-stage facilities and specialist on-set services can be arranged through suitable partners where required.",
  },
  {
    question: "Do you work with production houses and independent filmmakers?",
    answer:
      "Yes. We can collaborate with producers, directors, production houses, agencies, brands and independent filmmakers, including as a specialist partner on selected scenes or sequences.",
  },
  {
    question: "Do you replace the director, production designer or VFX team?",
    answer:
      "No. We support the creative and production team. The director’s vision and the film’s established production design remain the reference points for our work.",
  },
];
