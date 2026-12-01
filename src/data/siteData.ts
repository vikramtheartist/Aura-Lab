export const NAV_ITEMS = [
  { label: 'Services', path: '/services/' },
  { label: 'Pricing', path: '/pricing/' },
  { label: 'Works', path: '/works/' },
  { label: 'AI Adoption', path: '/ai-adoption/' },
  { label: 'About us', path: '/about/' },
];

export const FOOTER_LINK_GROUPS = [
  {
    heading: 'Capabilities',
    links: [
      { label: 'All Services', path: '/services/' },
      { label: 'Product Design Studio', path: '/services/product-design/' },
      { label: 'AI Product Design', path: '/services/ai-product-design/' },
      { label: 'AI Adoption by Design', path: '/ai-adoption/' },
      { label: 'Pricing & Scopes', path: '/pricing/' },
    ],
  },
  {
    heading: 'Studio & Regions',
    links: [
      { label: 'Selected Work', path: '/works/' },
      { label: 'About Vikram', path: '/about/' },
      { label: 'Dubai & UAE', path: '/locations/dubai/' },
      { label: "Let's talk", path: '/contact/' },
    ],
  },
];

export const RATINGS_LOGOS = [
  { name: 'CSS Design Awards', src: 'https://fancy.design/netcat_files/3/21/CSSDesignAwards.svg' },
  { name: 'Awwwards', src: 'https://fancy.design/netcat_files/3/21/awtest.svg' },
  { name: 'Clutch', src: 'https://fancy.design/netcat_files/3/21/Clutch.svg' },
  { name: 'Trustpilot', src: 'https://fancy.design/netcat_files/3/21/Trustpilol.svg' },
  { name: 'Sortlist', src: 'https://fancy.design/netcat_files/3/21/Sortlist.svg' },
  { name: 'Product Hunt', src: 'https://fancy.design/netcat_files/3/21/Product_hunt.svg' },
  { name: 'Dribbble', src: 'https://fancy.design/netcat_files/3/21/dr.svg' },
];

export interface ServiceCardItem {
  id: string;
  number: string;
  title: string;
  price: string;
  text: string;
  highlights: [string, string, string];
  motif: 'diagnostic' | 'strategy' | 'ai' | 'enterprise' | 'leadership';
  bg: string;
  border: string;
  color: string;
  angle: number;
}

export const BENEFIT_CARDS: ServiceCardItem[] = [
  {
    id: 'card1',
    number: '01',
    title: 'Product & AI Experience Diagnostic',
    price: 'AED 8,000–15,000',
    text: 'A focused assessment of a product, workflow or AI experience to identify usability issues, product opportunities and a clear path forward.',
    highlights: ['Product audit', 'UX opportunities', 'Clear next steps'],
    motif: 'diagnostic',
    bg: '#141414',
    border: '1px solid #2A2A2A',
    color: '#ffffff',
    angle: -6,
  },
  {
    id: 'card2',
    number: '02',
    title: 'Product Discovery & Strategy Sprint',
    price: 'AED 20,000–35,000',
    text: 'Clarify user needs, product direction, priorities and experience strategy before significant engineering investment.',
    highlights: ['User needs', 'Product direction', 'Strategic priorities'],
    motif: 'strategy',
    bg: '#816B79',
    border: '1px solid rgba(255,255,255,0.14)',
    color: '#ffffff',
    angle: 5,
  },
  {
    id: 'card3',
    number: '03',
    title: 'AI Product UX & Prototype Sprint',
    price: 'AED 30,000–55,000',
    text: 'Design and prototype an AI product, feature or complex workflow—from interaction concepts to a validated experience.',
    highlights: ['AI interaction design', 'Workflow concepts', 'Interactive prototype'],
    motif: 'ai',
    bg: '#2E35DE',
    border: '1px solid rgba(255,255,255,0.14)',
    color: '#ffffff',
    angle: -5,
  },
  {
    id: 'card4',
    number: '04',
    title: 'Enterprise Product Transformation Sprint',
    price: 'AED 40,000–75,000',
    text: 'Improve complex enterprise workflows, product experiences or digital platforms through a focused design engagement.',
    highlights: ['Workflow simplification', 'Experience modernization', 'Enterprise product clarity'],
    motif: 'enterprise',
    bg: '#423550',
    border: '1px solid rgba(255,255,255,0.14)',
    color: '#ffffff',
    angle: 4.5,
  },
  {
    id: 'card5',
    number: '05',
    title: 'Fractional Product Design Leadership',
    price: 'AED 25,000–45,000 / month',
    text: 'Founder-led product design direction, strategic guidance, design reviews and collaboration with product and engineering teams.',
    highlights: ['Design direction', 'Strategic reviews', 'Product & engineering alignment'],
    motif: 'leadership',
    bg: '#57268A',
    border: '1px solid rgba(255,255,255,0.14)',
    color: '#ffffff',
    angle: -4,
  },
];

export const PRIORITIES = [
  {
    title: 'Speed',
    text: 'Our priority is to do the project quickly, but at the same time pay attention to the quality of the final result.',
    video: 'https://fancy.design/netcat_files/3/25/Animation_red_2_1_1_.mp4',
    poster: 'https://fancy.design/netcat_files/3/25/8a4a465437e6094ebdfd78c07a82152b',
  },
  {
    title: 'Creativity',
    text: 'An important feature that we adhere to in our work, to bring to the project atypical solutions.',
    video: 'https://fancy.design/netcat_files/3/25/Animation_Yellow_2_1_1_.mp4',
    poster: 'https://fancy.design/netcat_files/3/25/7ce2f09a91789ec1bf24e5113609db9c',
  },
  {
    title: 'Reasonableness',
    text: "There are no random elements in our design for beauty. The main idea is a functional design that must first and foremost solve the user's problem.",
    video: 'https://fancy.design/netcat_files/3/25/Animation_blue_2_1_1_.mp4',
    poster: 'https://fancy.design/netcat_files/3/25/81b013b3379bf886a9c083d24f08c69c',
  },
];

export const BENTO_PAGES = [
  {
    title: 'Services',
    subtitle: 'widest range of design services',
    path: '/services',
    img: 'https://fancy.design/static/img/other-pages/services-hor.webp',
  },
  {
    title: 'Pricing',
    subtitlePrefix: 'try a week for ',
    highlight: '$2,490',
    path: '/pricing',
    img: 'https://fancy.design/static/img/other-pages/pricing-hor.webp',
  },
  {
    title: 'Works',
    subtitle: 'the portfolio speaks for itself',
    path: '/works',
    img: 'https://fancy.design/static/img/other-pages/works-hor.webp',
  },
  {
    title: 'About us',
    subtitle: 'team, Awards, Testimonials',
    path: '/about',
    img: 'https://fancy.design/static/img/other-pages/about-us-hor.webp',
  },
];

export interface ServiceDetail {
  slug: string;
  name: string;
  lead: string;
  offers: { title: string; text: string }[];
}

export interface AuraLabServicePillar {
  number: string;
  title: string;
  description: string;
  tags: string[];
  outcome: string;
  isSignature?: boolean;
}

export const AURALAB_SERVICE_PILLARS: AuraLabServicePillar[] = [
  {
    number: '01',
    title: 'Product Strategy & Discovery',
    description: 'Find the right problem before building the wrong product.',
    tags: [
      'Product discovery',
      'UX audits',
      'Opportunity mapping',
      'Product direction',
      'User journey analysis',
    ],
    outcome:
      'Clear priorities, a sharper product direction and a roadmap grounded in user and business needs.',
  },
  {
    number: '02',
    title: 'AI Product Experience',
    description: 'Make intelligent technology feel intuitive, useful and human.',
    tags: [
      'AI product UX',
      'Copilots and agents',
      'Human–AI interaction',
      'AI workflow design',
      'Prototyping and validation',
    ],
    outcome:
      'AI experiences that solve real user problems and fit naturally into the way people work.',
    isSignature: true,
  },
  {
    number: '03',
    title: 'Digital Product Design',
    description: 'Create clear, coherent digital products across every important interaction.',
    tags: [
      'UX and UI design',
      'Product flows',
      'Interaction design',
      'Design systems',
      'Prototyping',
      'Design validation',
    ],
    outcome: 'Digital products that are easier to understand, use and evolve.',
  },
  {
    number: '04',
    title: 'Enterprise Experience Transformation',
    description: 'Simplify complex workflows and modernise experiences at scale.',
    tags: [
      'Enterprise UX',
      'Workflow redesign',
      'Platform modernisation',
      'Complex product experiences',
      'Adoption improvement',
    ],
    outcome:
      'More coherent enterprise experiences that reduce friction for users and product teams.',
  },
  {
    number: '05',
    title: 'Branding',
    description:
      'Brand systems built to hold up at every stage, from first launch through rebrand and beyond.',
    tags: [
      'Brand Identity Design',
      'Logo Design',
      'Brand Guidelines',
      'Visual Identity Systems',
      'Rebranding',
      'Brand Messaging & Voice',
      'Brand Collateral',
    ],
    outcome:
      'A cohesive, distinctive brand system ready to scale across every product, touchpoint and market.',
  },
  {
    number: '06',
    title: 'Motion',
    description:
      'Motion that brings the brand to life, from UI micro-interactions to full campaign videos.',
    tags: [
      'Logo Animation',
      'UI Animations & Micro-interactions',
      'Lottie Animations',
      'Explainer Videos',
      'Social Media Animations',
      'Video Editing & Post-Production',
      'Product Demo Videos',
      'Website Scroll Animations',
    ],
    outcome:
      'Expressive motion systems and product storytelling that elevate clarity, engagement and brand recall.',
  },
];

export const AURALAB_ONGOING_PARTNERSHIP = {
  eyebrow: 'ONGOING PARTNERSHIP',
  title: 'Fractional Product Design Leadership',
  description:
    'Senior product design direction and ongoing execution—without the overhead of building a full in-house design team.',
  tags: [
    'Product design leadership',
    'Product direction',
    'Design reviews',
    'Team collaboration',
    'Continuous improvement',
  ],
  outcome: 'Consistent senior design guidance and product momentum over time.',
};

export const AURALAB_APPROACH_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand users, context and business needs.',
  },
  {
    number: '02',
    title: 'Define',
    description: 'Identify opportunities and prioritise the right problems.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Create product experiences, interaction models and prototypes.',
  },
  {
    number: '04',
    title: 'Validate',
    description: 'Test assumptions, refine the experience and prepare for delivery.',
  },
];

export const AURALAB_ENGAGEMENT_STAGES = [
  {
    stage: 'DIAGNOSTIC',
    description: 'A focused assessment that identifies product opportunities and priorities.',
  },
  {
    stage: 'SPRINT',
    description: 'A time-bound engagement to define, design or prototype a product experience.',
  },
  {
    stage: 'PARTNERSHIP',
    description: 'Ongoing product design leadership and execution.',
  },
];

export const DIGITAL_SERVICES: ServiceDetail[] = [
  {
    slug: 'identity',
    name: 'Identity',
    lead: 'We build recognizable, flexible brand systems—from distinctive wordmarks and visual language to complete brand guidelines ready to scale across every touchpoint.',
    offers: [
      { title: 'Logo & Visual Mark', text: 'Bespoke brand marks, wordmarks, and geometric icons engineered for instant recognition across digital and physical media.' },
      { title: 'Brand Guidelines', text: 'Comprehensive rules for typography, color palettes, grid systems, and imagery so your team stays visually consistent.' },
      { title: 'Marketing & Brand Collateral', text: 'Branded templates, launch graphics, merch concepts, and social assets tailored to your identity system.' },
    ],
  },
  {
    slug: 'uxui-design',
    name: 'UX/UI Design',
    lead: 'We turn complex workflows into intuitive, conversion-driven digital interfaces grounded in user research, clear hierarchy, and polished design systems.',
    offers: [
      { title: 'User Flows & Wireframing', text: 'Information architecture, user journeys, and structural prototypes focused on eliminating friction before visual styling.' },
      { title: 'Interface & Design Systems', text: 'Pixel-accurate Figma component libraries with tokens, responsive breakpoints, and interactive states ready for handoff.' },
      { title: 'SaaS & Dashboard Redesign', text: 'Modernizing legacy web apps and data-heavy panels for clarity, speed, and visual delight.' },
    ],
  },
  {
    slug: 'mobile-app-design',
    name: 'App Design',
    lead: 'Native iOS and Android product design crafted for effortless thumb-zone ergonomics, fluid micro-interactions, and standout App Store presence.',
    offers: [
      { title: 'iOS & Android UI', text: 'Platform-native patterns fused with custom brand personality for fintech, AI, consumer, and Web3 apps.' },
      { title: 'Interactive Prototypes', text: 'Clickable high-fidelity flows for stakeholder testing, investor demos, and developer clarity.' },
      { title: 'App Store Visuals', text: 'High-converting screenshot sets and launch graphics built to maximize install rates.' },
    ],
  },
  {
    slug: 'web-design',
    name: 'Web Design',
    lead: 'Flagship marketing websites, product launches, and interactive storytelling experiences built to command attention and convert visitors into customers.',
    offers: [
      { title: 'Landing & Promo Pages', text: 'High-impact hero narratives, custom art direction, and conversion-focused layouts tailored to your product.' },
      { title: 'Multi-Page Corporate Sites', text: 'Scalable website architectures across product, pricing, case studies, and company pages.' },
      { title: 'Responsive Breakpoints', text: 'Fluid layouts meticulously adapted across desktop, tablet, and mobile viewports.' },
    ],
  },
  {
    slug: 'animation',
    name: 'Animation',
    lead: 'Purposeful motion design—from subtle UI micro-interactions and Lottie loaders to full product promo videos and scroll choreography.',
    offers: [
      { title: 'UI & Web Motion', text: 'Interactive prototypes, scroll-triggered transitions, and custom Lottie/Rive animations for apps and sites.' },
      { title: 'Product Promo Videos', text: 'Dynamic launch reels and feature explainers that communicate value in seconds.' },
      { title: 'Logo & Icon Reveals', text: 'Signature animated brand moments for splash screens, headers, and social announcements.' },
    ],
  },
  {
    slug: '3d',
    name: '3D',
    lead: 'Bespoke Cinema 4D and physically-based 3D renders, tactile glass/chrome objects, and looping hero animations that elevate your brand beyond flat graphics.',
    offers: [
      { title: 'Custom 3D Hero Scenes', text: 'Bespoke abstract sculptures, product renders, and looping WebM/MP4 hero visuals.' },
      { title: '3D Icon & Asset Packs', text: 'Cohesive isometric or perspective 3D illustrations crafted for landing pages and product onboarding.' },
      { title: 'Animated 3D Loops', text: 'Seamless motion loops optimized for fast web playback without sacrificing fidelity.' },
    ],
  },
  {
    slug: 'illustration',
    name: 'Illustration',
    lead: 'Custom editorial, vector, and character illustrations that give your product an unmistakable voice and break away from generic stock imagery.',
    offers: [
      { title: 'Editorial & Hero Art', text: 'Distinctive custom artwork tailored to product announcements, articles, and hero sections.' },
      { title: 'Spot & Empty-State Graphics', text: 'Delightful onboarding, empty-state, and success illustrations integrated into your UI.' },
      { title: 'Custom Iconography', text: 'Cohesive custom icon families matching your brand stroke weight and geometry.' },
    ],
  },
  {
    slug: 'pitch-deck',
    name: 'Presentation',
    lead: 'Investor-ready pitch decks, keynote presentations, and sales narratives structured to make complex metrics and visions effortless to back.',
    offers: [
      { title: 'Seed & Series Pitch Decks', text: 'Storyline refinement, sharp data visualization, and custom slide layouts built to win conviction.' },
      { title: 'Keynote & Sales Decks', text: 'Reusable modular templates in Figma, Pitch, or Keynote for recurring enterprise storytelling.' },
      { title: 'Data & Metric Graphics', text: 'Clear charts, architecture diagrams, and competitive matrices designed for rapid scanning.' },
    ],
  },
  {
    slug: 'social-media-visuals',
    name: 'Social Media Visuals',
    lead: 'Scroll-stopping launch banners, X/LinkedIn carousels, and Product Hunt kits built to keep every public announcement visually cohesive.',
    offers: [
      { title: 'Launch & Campaign Kits', text: 'Coordinated visual assets for Product Hunt, X, LinkedIn, and Instagram announcements.' },
      { title: 'Reusable Social Templates', text: 'Editable Figma frame systems for quotes, feature drops, hiring posts, and case highlights.' },
      { title: 'Motion Loops for Social', text: 'Short animated teasers formatted for feeds and stories.' },
    ],
  },
  {
    slug: 'mvp',
    name: 'MVP Design',
    lead: 'Rapid, high-conviction product design for early-stage teams that need to ship a credible V1 fast without sacrificing craft or usability.',
    offers: [
      { title: 'Core Feature Scoping', text: 'Prioritizing the essential screens and flows needed to validate your hypothesis with real users.' },
      { title: '48-Hour Iteration Loops', text: 'Fast daily/48-hour design drops so engineering can build in parallel without bottlenecks.' },
      { title: 'Launch Landing + App', text: 'Unified V1 product UI paired with a crisp waitlist or launch website.' },
    ],
  },
];

export const DEV_COPY_TAGS = [
  'Webflow',
  'React',
  'HTML/CSS',
  'Node.js/TS',
  'Content Design',
  'Creative Writing',
  'PR & Communications',
  'Content Marketing',
];

export interface PricingServiceOption {
  id: 'diagnostic' | 'strategy' | 'ai-prototype' | 'transformation' | 'design-leadership';
  tabLabel: string;
  number: string;
  title: string;
  price: string;
  unit?: string;
  description: string;
  highlights: Array<{
    label: string;
    icon: 'scan' | 'flow' | 'spark' | 'layers' | 'compass' | 'target' | 'prototype' | 'shield';
  }>;
  accentHue: string;
}

export const AURALAB_PRICING_SERVICES: PricingServiceOption[] = [
  {
    id: 'diagnostic',
    tabLabel: 'Diagnostic',
    number: '01',
    title: 'Product & AI Experience Diagnostic',
    price: 'AED 8,000–15,000',
    description: 'Assess usability, workflow friction and AI opportunities with a clear path forward.',
    highlights: [
      { label: 'Product & UX audit', icon: 'scan' },
      { label: 'Workflow friction map', icon: 'flow' },
      { label: 'AI opportunity lens', icon: 'spark' },
      { label: 'Actionable next steps', icon: 'target' },
    ],
    accentHue: 'rgba(255, 227, 168, 0.14)',
  },
  {
    id: 'strategy',
    tabLabel: 'Strategy',
    number: '02',
    title: 'Product Discovery & Strategy Sprint',
    price: 'AED 20,000–35,000',
    description: 'Clarify user needs, product direction and priorities before engineering investment.',
    highlights: [
      { label: 'User & task clarity', icon: 'compass' },
      { label: 'Product direction', icon: 'target' },
      { label: 'Experience architecture', icon: 'layers' },
      { label: 'Strategic priorities', icon: 'flow' },
    ],
    accentHue: 'rgba(215, 196, 255, 0.16)',
  },
  {
    id: 'ai-prototype',
    tabLabel: 'AI Prototype',
    number: '03',
    title: 'AI Product UX & Prototype Sprint',
    price: 'AED 30,000–55,000',
    description: 'Design and validate an AI product experience before development.',
    highlights: [
      { label: 'AI interaction design', icon: 'spark' },
      { label: 'UX flows and key screens', icon: 'flow' },
      { label: 'Interactive prototype', icon: 'prototype' },
      { label: 'Experience validation', icon: 'shield' },
    ],
    accentHue: 'rgba(130, 177, 255, 0.16)',
  },
  {
    id: 'transformation',
    tabLabel: 'Transformation',
    number: '04',
    title: 'Enterprise Product Transformation Sprint',
    price: 'AED 40,000–75,000',
    description: 'Simplify complex enterprise workflows and modernize core digital platforms.',
    highlights: [
      { label: 'Workflow simplification', icon: 'flow' },
      { label: 'System modernization', icon: 'layers' },
      { label: 'Enterprise UX clarity', icon: 'shield' },
      { label: 'Scalable UI patterns', icon: 'scan' },
    ],
    accentHue: 'rgba(255, 180, 210, 0.14)',
  },
  {
    id: 'design-leadership',
    tabLabel: 'Design Leadership',
    number: '05',
    title: 'Fractional Product Design Leadership',
    price: 'AED 25,000–45,000',
    unit: '/ month',
    description: 'Founder-led design direction, strategic reviews and engineering alignment.',
    highlights: [
      { label: 'Product design direction', icon: 'compass' },
      { label: 'Strategic design reviews', icon: 'scan' },
      { label: 'Engineering alignment', icon: 'layers' },
      { label: 'Design system guidance', icon: 'spark' },
    ],
    accentHue: 'rgba(251, 255, 62, 0.12)',
  },
];

export interface ReviewItem {
  author: string;
  company: string;
  avatar: string;
  quote?: string;
  video?: string;
}

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    author: 'David Yalland',
    company: 'Clay',
    avatar: 'https://fancy.design/netcat_files/7/12/h_aa33a189efe994a4540a5047f8e7f6a9',
    quote:
      "Working with the FANCY team has been an excellent experience for us at Clay. They integrated seamlessly into our team and feel like a genuine extension of our own in-house product team. Their design team is multidisciplinary and adept at managing deliverables across all our platforms—from handling large-scale design projects to refining small icons and executing animation and motion work. What's been most valuable is their consistent high standard of visual design, the pace at which they turn around priority tickets, and their comprehensive delivery, which includes not just the UI but also the asset packs needed to move the design into development. We appreciate the team and the significant role they play in our business.",
  },
  {
    author: 'Akihiro Suzuki',
    company: 'Nexa AI Solutions',
    avatar: 'https://fancy.design/netcat_files/7/12/h_ea67f99fccdf0abdd4219a7b16da481a',
    quote:
      "This team provides innovative and modern designs that you simply won't find in Japan. Every design they propose is incredibly cool and surpasses all expectations in creativity. The delivery of designs is prompt, and they are always quick to respond to messages, making it extremely easy to work with them. They are truly the best design team ever.",
  },
  {
    author: 'Marizan Chandrasegar',
    company: 'xix3D',
    avatar: 'https://fancy.design/netcat_files/7/12/h_67b6963999228b63443ce0e155943236',
    video: 'https://fancy.design/netcat_files/7/12/h_6a499e3eed95972e925effe52047d9fa',
  },
  {
    author: 'Farah Karabeg',
    company: 'Reno',
    avatar: 'https://fancy.design/netcat_files/7/12/h_37433a1adff94c7c26e86e3cc2d2c04e',
    quote:
      'It is always a pleasure to collaborate with FANCY. The team is pragmatic, understands input quickly and implements it efficiently. The entire collaboration process is hassle-free and the output is truly world-class. We wholeheartedly recommend FANCY.',
  },
  {
    author: 'Cesar Li',
    company: 'Etail Depot',
    avatar: 'https://fancy.design/netcat_files/7/12/h_c2684eb782bf12337f13516b67991542',
    quote:
      "FANCY's design work is truly exceptional, especially their 3D and animation capabilities. Choosing their team was one of the best decisions we've made for our project.",
  },
  {
    author: 'Siddhi Bhansali',
    company: 'Atlys',
    avatar: 'https://fancy.design/netcat_files/7/12/h_e52f28b9dc1240a4a8d68e29bba1301b',
    quote:
      "It’s been a pleasure working with the FANCY Team. Their high-quality work truly stand out. Every project we've collaborated on, they’ve been open and responsive to feedback, making the process seamless. Their professionalism and creative expertise has been invaluable, and I’d recommend others to work with FANCY for exceptionally clean, informative, and fresh designs!",
  },
  {
    author: 'Ilyjah Churchill-Holland',
    company: 'Cryptsync',
    avatar: 'https://fancy.design/netcat_files/7/12/h_d5abcb92535d9f6cc1b6d6613c83a9a0',
    quote:
      "FANCY is, without a doubt, a world-class design team. I engaged their services for my website and social media marketing materials, and they surpassed every expectation. To sum up my experience: communication was exceptional, creativity and design were truly outstanding, and their animation work set a new standard in quality. They implemented every instruction flawlessly, capturing my vision with perfect precision. If you're in need of top-tier designers, I wholeheartedly believe FANCY is the best in the business. I fully intend to rely on them for all my company's future design needs—they are simply unparalleled.",
  },
  {
    author: 'Noor Alasadi',
    company: 'Lisan',
    avatar: 'https://fancy.design/netcat_files/7/12/h_8906472bf3cf11456628e02f9055a3f5',
    quote: 'The team here are true artists. We enjoyed every single second working with them. Their work is pure magic!',
  },
];

export interface WorkItem {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  tagline: string;
  services: string[];
  typography: string;
  palette: string[];
  mediaType: 'video' | 'image';
  mediaUrl: string;
  gallery: { type: 'image' | 'video'; url: string }[];
  elements?: { label: string; video: string }[];
}

export const WORKS_DATA: WorkItem[] = [
  {
    slug: 'ineco-mobile',
    title: 'Ineco Bank Mobile App',
    category: 'UX/UI Design',
    client: 'Ineco Bank',
    year: '2026',
    tagline: 'Mobile application for the leading bank of Armenia',
    services: ['UX/UI Design', 'App Design', 'Animation', '3D', 'Illustration'],
    typography: 'SF Pro',
    palette: ['#04A95D', '#3B7DF8'],
    mediaType: 'video',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/Car_loan_test_2_1_.mp4',
    gallery: [
      { type: 'image', url: 'https://fancy.design/netcat_files/multifile/496/14/Ineco_Image01.webp' },
      { type: 'image', url: 'https://fancy.design/netcat_files/multifile/496/14/Image02.webp' },
      { type: 'image', url: 'https://fancy.design/netcat_files/multifile/496/14/Image03.webp' },
      { type: 'image', url: 'https://fancy.design/netcat_files/multifile/496/14/Image04.webp' },
      { type: 'image', url: 'https://fancy.design/netcat_files/multifile/496/14/Image05.webp' },
    ],
  },
  {
    slug: 'seekprotocol-mobile-app',
    title: 'SeekProtocol',
    category: 'App Design',
    client: 'SeekProtocol',
    year: '2026',
    tagline: 'Mobile App Design',
    services: ['UX/UI Design', 'App Design', 'Animation', '3D', 'Illustration'],
    typography: 'SF Pro',
    palette: ['#D04CFB', '#049EFD', '#02EAA9'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/2026_08_04_09.48.16.jpg',
    gallery: [
      { type: 'image', url: 'https://fancy.design/netcat_files/multifile/496/13/6b584938_7ede_4b26_83b7_fd3ebefa361e_41822220.png' },
      { type: 'video', url: 'https://fancy.design/netcat_files/multifile/496/13/c4d527548694fa1bf5f56705d4cb19fb.mp4' },
      { type: 'video', url: 'https://fancy.design/netcat_files/multifile/496/13/bde75f1c9f7489fe8263aa70f36dcce0.mp4' },
      { type: 'video', url: 'https://fancy.design/netcat_files/multifile/496/13/1993430aeac9a7a38d37575b45dd7204.mp4' },
    ],
    elements: [
      { label: 'Logo', video: 'https://fancy.design/netcat_files/10/20/5194152d6e6336320208e8d976e40aa9.mp4' },
      { label: 'Loader', video: 'https://fancy.design/netcat_files/10/20/efb22533077888224530dec240bb54bc.mp4' },
    ],
  },
  {
    slug: 'bullo-landing',
    title: 'Bullo',
    category: 'Web Design',
    client: 'Bullo',
    year: '2025',
    tagline: 'High-energy landing experience & visual identity',
    services: ['Web Design', '3D', 'Animation', 'Illustration'],
    typography: 'Sherika',
    palette: ['#FF31AB', '#FBFF3E', '#141414'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/original_4ec99fe4a759027453a22d4560019c82_1_1.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/original_4ec99fe4a759027453a22d4560019c82_1_1.png' }],
  },
  {
    slug: 'aiaf-web',
    title: 'AI Agent Factory',
    category: 'Web Design',
    client: 'AI Agent Factory',
    year: '2025',
    tagline: 'Autonomous agent platform website & 3D visuals',
    services: ['Web Design', 'UX/UI Design', '3D'],
    typography: 'Inter',
    palette: ['#7B61FF', '#121218', '#FFFFFF'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/Snimok_ekrana_2025_11_19_v_12.02.59.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/Snimok_ekrana_2025_11_19_v_12.02.59.png' }],
  },
  {
    slug: 'exito-ai-trading',
    title: 'Exito',
    category: 'Web Design',
    client: 'Exito',
    year: '2025',
    tagline: 'AI Trading platform & high-contrast web identity',
    services: ['Web Design', 'UX/UI Design', 'Animation'],
    typography: 'Sherika',
    palette: ['#00FFA3', '#0D0E12'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/itsyaify.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/itsyaify.png' }],
  },
  {
    slug: 'nexa-ai-solution',
    title: 'Nexa AI Solutions',
    category: 'Web Design',
    client: 'Nexa AI Solutions',
    year: '2025',
    tagline: 'Next-gen enterprise AI web flagship for Japan',
    services: ['Web Design', '3D', 'Animation'],
    typography: 'Plus Jakarta Sans',
    palette: ['#3B7DF8', '#090B14', '#A78BFA'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/vqw42.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/vqw42.png' }],
  },
  {
    slug: 'cosmic-website',
    title: 'Cosmic',
    category: 'Web Design',
    client: 'Cosmic',
    year: '2025',
    tagline: 'Futuristic headless platform & interactive site',
    services: ['Web Design', 'UX/UI Design', '3D'],
    typography: 'Inter',
    palette: ['#2E35DE', '#111116'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/image_743.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/image_743.png' }],
  },
  {
    slug: 'tradexelance-webdesign',
    title: 'TradeXcellence',
    category: 'Web Design',
    client: 'TradeXcellence',
    year: '2025',
    tagline: 'Fintech institutional trading web experience',
    services: ['Web Design', 'UX/UI Design', 'Illustration'],
    typography: 'Inter',
    palette: ['#04A95D', '#101418'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/vasdfas.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/vasdfas.png' }],
  },
  {
    slug: 'xix3d-website',
    title: 'xix3D',
    category: 'Web Design',
    client: 'xix3D',
    year: '2025',
    tagline: 'Immersive 3D creative studio web platform',
    services: ['Web Design', '3D', 'Animation'],
    typography: 'Sherika',
    palette: ['#AB88F4', '#FF30AB', '#0B0B0F'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/image_742.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/image_742.png' }],
  },
  {
    slug: 'telegram-wallet',
    title: 'Telegram Wallet',
    category: 'App Design',
    client: 'Telegram Wallet',
    year: '2024',
    tagline: 'Seamless crypto payments inside Telegram',
    services: ['App Design', 'UX/UI Design', '3D'],
    typography: 'SF Pro',
    palette: ['#32B6F8', '#FFFFFF', '#111827'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/dfasimage_735.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/dfasimage_735.png' }],
  },
  {
    slug: 'blendr-website',
    title: 'Blendr',
    category: 'Web Design',
    client: 'Blendr',
    year: '2024',
    tagline: 'Decentralized GPU compute network site',
    services: ['Web Design', '3D', 'Identity'],
    typography: 'Inter',
    palette: ['#FBFF3E', '#FF31AB', '#0A0A0C'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/Frame_1991425668.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/Frame_1991425668.png' }],
  },
  {
    slug: 'quantum-website',
    title: 'Quantum',
    category: 'Web Design',
    client: 'Quantum',
    year: '2024',
    tagline: 'Next-generation enterprise tech web experience',
    services: ['Web Design', 'UX/UI Design', 'Animation'],
    typography: 'Sherika',
    palette: ['#049EFD', '#141414'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/image_741.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/image_741.png' }],
  },
  {
    slug: 'argus-vpn-mobile',
    title: 'Argus VPN',
    category: 'App Design',
    client: 'Argus VPN',
    year: '2024',
    tagline: 'Cross-platform privacy & VPN mobile app',
    services: ['App Design', 'UX/UI Design', '3D'],
    typography: 'SF Pro',
    palette: ['#2E35DE', '#02EAA9', '#0B0F19'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/dfasimage_732.png',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/dfasimage_732.png' }],
  },
  {
    slug: 'argus-vpn',
    title: 'Argus VPN',
    category: 'Web Design',
    client: 'Argus VPN',
    year: '2024',
    tagline: 'Flagship VPN web platform & 3D brand system',
    services: ['Web Design', '3D', 'Animation'],
    typography: 'Sherika',
    palette: ['#2E35DE', '#02EAA9', '#0B0F19'],
    mediaType: 'image',
    mediaUrl: 'https://fancy.design/netcat_files/10/18/h_b61425e20a7a6c048e0ddb230c7dbaf2',
    gallery: [{ type: 'image', url: 'https://fancy.design/netcat_files/10/18/h_b61425e20a7a6c048e0ddb230c7dbaf2' }],
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Alex Bender',
    role: '3D & Animation God',
    video: 'https://fancy.design/netcat_files/7/9/h_3073c0a20144764933d9cceee0524730',
    links: [
      { label: 'Dribbble', url: 'https://dribbble.com/AlexBender' },
      { label: 'X', url: 'https://x.com/helloAlexBender' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/ibender' },
    ],
  },
  {
    name: 'R. Qule',
    role: 'UI Wizard',
    video: 'https://fancy.design/netcat_files/7/9/h_706e571350c7d5f246c46c1bba37dee5',
    links: [
      { label: 'Dribbble', url: 'https://dribbble.com/HugeArt' },
      { label: 'X', url: 'https://x.com/RuslanFANCY' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ruslan-fancy/' },
    ],
  },
  {
    name: 'Peter Fil',
    role: 'UX Monster',
    video: 'https://fancy.design/netcat_files/7/9/h_408730a31d1f867ead3152106ad18875',
    links: [
      { label: 'Dribbble', url: 'https://dribbble.com/wewillfancy' },
      { label: 'X', url: 'https://x.com/wewillfancy' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kozadoev/' },
    ],
  },
];

export const AWARDS_LIST = [
  { title: 'Interaction Design Awards', year: '2014 — 23', views: '415K views', video: 'https://fancy.design/netcat_files/7/10/h_5a2c6b08ebba55ff907f02df65ff620e' },
  { title: 'Experience Design Awards', year: '2018 — 23', views: '284K views', video: 'https://fancy.design/netcat_files/7/10/h_58cc0d9655c6e78b0c5973b2de207807' },
  { title: 'Impressive Design Awards', year: '2019', views: '121K views', video: 'https://fancy.design/netcat_files/7/10/h_62272e5dfcf877e45f4f6d2f8792fd3e' },
  { title: 'Best Adaptive Website', year: '2015', views: 'Design Award', video: 'https://fancy.design/netcat_files/7/10/h_7b2db65b4156f3cb4e73df02203f4cb5' },
  { title: 'Awwwards Honorable Mention', year: '2023', views: 'Awwwards', video: 'https://fancy.design/netcat_files/7/10/h_89a67d1b642362d6cb5b368f9e410d7e' },
  { title: 'CSSDA Special Kudos', year: '2023', views: 'CSS Design Awards', video: 'https://fancy.design/netcat_files/7/10/h_4710903a4b38697c52a30e0185aaef3d' },
  { title: 'CSSDA Innovation Design', year: '2023', views: 'CSS Design Awards', video: 'https://fancy.design/netcat_files/7/10/h_95a8bf08a69d52e278462739d193d6de' },
  { title: 'CSSDA UI Design', year: '2023', views: 'CSS Design Awards', video: 'https://fancy.design/netcat_files/7/10/h_e04da4f35c5c8e356d2326f37ddffbb0' },
  { title: 'CSSDA UX Design', year: '2023', views: 'CSS Design Awards', video: 'https://fancy.design/netcat_files/7/10/h_7b2db65b4156f3cb4e73df02203f4cb5' },
  { title: 'Top Dribbble Team', year: '2023', views: '42M views', video: 'https://fancy.design/netcat_files/7/10/h_5a2c6b08ebba55ff907f02df65ff620e' },
  { title: 'Best Entertainment Website Shortlist', year: '2024', views: 'Industry Recognition', video: 'https://fancy.design/netcat_files/7/10/h_58cc0d9655c6e78b0c5973b2de207807' },
  { title: 'Awwwards Honorable Mention', year: '2025', views: 'Awwwards', video: 'https://fancy.design/netcat_files/7/10/h_89a67d1b642362d6cb5b368f9e410d7e' },
  { title: 'Awwwards Site of the Day', year: '2025', views: 'Site of the Day', video: 'https://fancy.design/netcat_files/7/10/h_62272e5dfcf877e45f4f6d2f8792fd3e' },
  { title: 'Dribbble Select: Top Web Design Agency', year: '2026', views: 'Dribbble Select', video: 'https://fancy.design/netcat_files/7/10/h_4710903a4b38697c52a30e0185aaef3d' },
];

export const FAQ_TABS = [
  {
    id: 'common',
    label: 'Common',
    items: [
      {
        q: 'What reasons are there for not hiring a full-time designer?',
        a: "To begin with, hiring a full-time senior-level designer can be quite costly, with an annual expense exceeding $100,000, not to mention the additional expenses for benefits. Moreover, finding available designers of such caliber can be challenging. Additionally, there might be instances when you don't have a consistent workload to keep a designer occupied, resulting in wasted expenses for unutilized time. By opting for our monthly plan, you gain the flexibility to pause and resume your subscription according to your needs. This way, you only pay for the services of a designer when you have tasks available for them, ensuring cost-effectiveness and efficient resource allocation.",
      },
      {
        q: 'What design types are you able to create?',
        a: 'For a comprehensive list of our design services, please explore our Works and Services pages.',
      },
      {
        q: 'How does the onboarding process for signing up for a subscription work?',
        a: 'Once you have made the decision to subscribe, we will arrange an onboarding call to gain a deeper understanding of your business and design requirements. During this call, we will guide you through the design process and assist you in uploading your brand assets. Following that, we will assign a designer from our team who best matches your needs. You will receive access to your personalized design dashboard, where you can promptly begin by providing your first design brief.',
      },
      {
        q: 'Which tools do you utilize for design creation?',
        a: 'The designs are created using the following software programs:',
        bullets: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Adobe After Effects', 'Cinema 4D'],
      },
      {
        q: 'What does the term "Unlimited Design Tasks" entail?',
        a: "At FANCY, we don't impose charges based on hours or projects. When you subscribe to our design service, you have the freedom to submit as many design tasks as you need. We will then process these tasks sequentially, one after the other.",
      },
      {
        q: 'What if I have just one design request?',
        a: "If you have only one design request, you can simply pause your subscription once it's completed and reactivate it when you have additional design needs in the future. This way, you can make the most of your subscription without letting any remaining time go to waste.",
      },
    ],
  },
  {
    id: 'process',
    label: 'Work process',
    items: [
      {
        q: 'When can I expect to receive the initial drafts?',
        a: 'Typically, you can expect to receive the initial drafts within 48 hours for most design tasks. However, for more complex assignments like a landing page design, we may divide the work into partial deliverables to ensure timely progress. Rest assured that we will keep you informed about the progress at all times.',
      },
      {
        q: 'How many revision requests am I entitled to?',
        a: 'You can submit as many revision requests as you need, as long as your subscription remains active.',
      },
      {
        q: 'What is the maximum number of tasks I can assign simultaneously?',
        a: 'You can have one active task at any given time.',
      },
      {
        q: 'How many design assets will I receive?',
        a: 'The number of design assets you will receive depends on the complexity of the task. Our designer will provide you with daily updates on the progress of your task.',
      },
    ],
  },
  {
    id: 'suspension',
    label: 'Suspension',
    items: [
      {
        q: 'Is it possible to cancel my subscription?',
        a: 'Absolutely! We do not have lengthy contract periods. Your subscription will be automatically renewed on a monthly basis. If you wish to cancel, you have the flexibility to do so by providing a notice at least 7 days before the end of the payment cycle.',
      },
      {
        q: 'If you are not satisfied with the service, are refunds provided?',
        a: 'Please note that no refunds will be issued due to the high-quality nature of our work.',
      },
    ],
  },
];
