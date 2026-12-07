export const CALENDLY_URL = 'https://calendly.com/vikramtheartist/30min';

export interface NavItem {
  label: string;
  path: string;
  external?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', path: '/services/' },
  { label: 'Pricing', path: '/pricing/' },
  { label: 'Works', path: '/works/' },
  { label: 'AI Adoption', path: '/ai-adoption/' },
  { label: 'About', path: '/about/' },
];

export const FOOTER_LINK_GROUPS = [
  {
    heading: 'Services',
    links: [
      { label: 'Services Overview', path: '/services/' },
      { label: 'Digital Products', path: '/services/digital-products/' },
      { label: 'Branding Experiences', path: '/services/branding-experiences/' },
      { label: 'Product Adoption', path: '/services/product-adoption/' },
      { label: 'Digital Marketing', path: '/services/digital-marketing/' },
      { label: 'Pricing & Scopes', path: '/pricing/' },
    ],
  },
  {
    heading: 'Studio',
    links: [
      { label: 'Selected Work', path: '/works/' },
      { label: 'AI Adoption', path: '/ai-adoption/' },
      { label: 'About', path: '/about/' },
      { label: 'Dubai & UAE', path: '/locations/dubai/' },
      { label: "Let's talk", path: '/contact/' },
    ],
  },
];

export interface ServiceCardItem {
  id: string;
  number: string;
  stage: string;
  headlineLine1: string;
  headlineLine2: string;
  capabilities: Array<{
    label: string;
    icon:
      | 'sparkle'
      | 'layers'
      | 'pen'
      | 'launch'
      | 'cube'
      | 'trend'
      | 'users'
      | 'code'
      | 'megaphone';
  }>;
  motif: 'early-stage' | 'growth' | 'enterprise' | 'digital-marketing';
  bg: string;
  border: string;
  glow: string;
  color: string;
  angle: number;
}

export const BENEFIT_CARDS: ServiceCardItem[] = [
  {
    id: 'card1',
    number: '01',
    stage: 'EARLY STAGE',
    headlineLine1: 'Small beginnings.',
    headlineLine2: 'Extraordinary possibilities.',
    capabilities: [
      { label: 'Product Strategy', icon: 'trend' },
      { label: 'MVP Design', icon: 'layers' },
      { label: 'Brand Identity', icon: 'pen' },
    ],
    motif: 'early-stage',
    bg: 'linear-gradient(155deg, rgba(28, 22, 62, 0.96) 0%, rgba(12, 11, 26, 0.98) 100%)',
    border: '1px solid rgba(139, 92, 246, 0.42)',
    glow: 'rgba(139, 92, 246, 0.28)',
    color: '#ffffff',
    angle: -5,
  },
  {
    id: 'card2',
    number: '02',
    stage: 'GROWTH',
    headlineLine1: 'Good products.',
    headlineLine2: 'Greater experiences.',
    capabilities: [
      { label: 'Product Redesign', icon: 'cube' },
      { label: 'Design Systems', icon: 'layers' },
      { label: 'Growth Experiences', icon: 'launch' },
    ],
    motif: 'growth',
    bg: 'linear-gradient(155deg, rgba(66, 15, 62, 0.96) 0%, rgba(18, 10, 28, 0.98) 100%)',
    border: '1px solid rgba(217, 70, 239, 0.46)',
    glow: 'rgba(217, 70, 239, 0.28)',
    color: '#ffffff',
    angle: 4.5,
  },
  {
    id: 'card3',
    number: '03',
    stage: 'ENTERPRISE',
    headlineLine1: 'Complex challenges.',
    headlineLine2: 'Human-centred design.',
    capabilities: [
      { label: 'Enterprise UX', icon: 'users' },
      { label: 'AI Experiences', icon: 'sparkle' },
      { label: 'Product Adoption', icon: 'code' },
    ],
    motif: 'enterprise',
    bg: 'linear-gradient(155deg, rgba(46, 36, 18, 0.96) 0%, rgba(14, 14, 22, 0.98) 100%)',
    border: '1px solid rgba(250, 204, 21, 0.45)',
    glow: 'rgba(250, 204, 21, 0.22)',
    color: '#ffffff',
    angle: -4,
  },
  {
    id: 'card4',
    number: '04',
    stage: 'DIGITAL MARKETING',
    headlineLine1: 'Bold stories.',
    headlineLine2: 'Built to convert.',
    capabilities: [
      { label: 'Launch Websites', icon: 'launch' },
      { label: 'Campaign Experiences', icon: 'megaphone' },
      { label: 'Conversion UX', icon: 'trend' },
    ],
    motif: 'digital-marketing',
    bg: 'linear-gradient(155deg, rgba(14, 54, 58, 0.96) 0%, rgba(10, 20, 28, 0.98) 100%)',
    border: '1px solid rgba(45, 212, 191, 0.46)',
    glow: 'rgba(45, 212, 191, 0.24)',
    color: '#ffffff',
    angle: 4,
  },
];

export const PRIORITIES = [
  {
    title: 'Digital Products',
    text: 'From product strategy to launch, we design useful, intuitive digital experiences built around real user needs.',
  },
  {
    title: 'Branding Experiences',
    text: 'We shape distinctive brand strategies and identity systems that create recognition, consistency and trust.',
  },
  {
    title: 'Product Adoption',
    text: 'We bridge the gap between product capability and everyday use through behavioural insight and experience design.',
  },
  {
    title: 'Digital Marketing',
    text: 'We create compelling digital experiences and campaigns that help brands communicate, engage and convert.',
  },
];

export const AURALAB_APPROACH_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the business, users, context and opportunity.',
  },
  {
    number: '02',
    title: 'Define',
    description: 'Clarify the challenge, establish direction and prioritise what matters.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Create and refine meaningful product, brand and digital experiences.',
  },
  {
    number: '04',
    title: 'Validate & Grow',
    description: 'Test, improve, launch and support adoption over time.',
  },
];

export const AURALAB_ENGAGEMENT_MODELS = [
  {
    number: '01',
    title: 'Focused Sprints',
    description:
      'Short, outcome-led engagements for discovery, product strategy, experience design and prototyping.',
  },
  {
    number: '02',
    title: 'Design Partnerships',
    description:
      'Ongoing design collaboration for teams that need consistent senior design direction and execution.',
  },
  {
    number: '03',
    title: 'Transformation Engagements',
    description:
      'Strategic design support for complex products, enterprise workflows and adoption challenges.',
  },
];

export type CurrencyCode = 'USD' | 'AED';

export interface PricingServiceOption {
  id:
    | 'diagnostic'
    | 'strategy'
    | 'ai-prototype'
    | 'transformation'
    | 'design-leadership'
    | 'embedded-partnership';
  tabLabel: string;
  number: string;
  title: string;
  price: string;
  priceUsd: string;
  priceAed: string;
  unit?: string;
  description: string;
  highlights: Array<{
    label: string;
    icon: 'scan' | 'flow' | 'spark' | 'layers' | 'compass' | 'target' | 'prototype' | 'shield';
  }>;
  accentHue: string;
}

export function getServicePrice(service: PricingServiceOption, currency: CurrencyCode): string {
  return currency === 'AED' ? service.priceAed : service.priceUsd;
}

export const AURALAB_PRICING_SERVICES: PricingServiceOption[] = [
  {
    id: 'diagnostic',
    tabLabel: 'Diagnostic',
    number: '01',
    title: 'Product / AI Experience Diagnostic',
    price: 'USD 2,200–4,100',
    priceUsd: 'USD 2,200–4,100',
    priceAed: 'AED 8,000–15,000',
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
    tabLabel: 'Strategy Sprint',
    number: '02',
    title: 'Product Discovery & Strategy Sprint',
    price: 'USD 5,500–9,500',
    priceUsd: 'USD 5,500–9,500',
    priceAed: 'AED 20,000–35,000',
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
    tabLabel: 'AI UX Sprint',
    number: '03',
    title: 'AI Product UX / Prototype Sprint',
    price: 'USD 8,200–15,000',
    priceUsd: 'USD 8,200–15,000',
    priceAed: 'AED 30,000–55,000',
    description: 'Design and validate an AI product or copilot experience before development.',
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
    price: 'USD 11,000–20,500',
    priceUsd: 'USD 11,000–20,500',
    priceAed: 'AED 40,000–75,000',
    description: 'Simplify complex enterprise workflows and modernise core digital platforms.',
    highlights: [
      { label: 'Workflow simplification', icon: 'flow' },
      { label: 'System modernisation', icon: 'layers' },
      { label: 'Enterprise UX clarity', icon: 'shield' },
      { label: 'Scalable UI patterns', icon: 'scan' },
    ],
    accentHue: 'rgba(255, 180, 210, 0.14)',
  },
  {
    id: 'design-leadership',
    tabLabel: 'Fractional Leadership',
    number: '05',
    title: 'Fractional Product Design Leadership',
    price: 'USD 6,800–12,300',
    priceUsd: 'USD 6,800–12,300',
    priceAed: 'AED 25,000–45,000',
    unit: '/ month',
    description: 'Founder-led design direction, strategic reviews and engineering team alignment.',
    highlights: [
      { label: 'Product design direction', icon: 'compass' },
      { label: 'Strategic design reviews', icon: 'scan' },
      { label: 'Client engineering alignment', icon: 'layers' },
      { label: 'Design system guidance', icon: 'spark' },
    ],
    accentHue: 'rgba(251, 255, 62, 0.12)',
  },
  {
    id: 'embedded-partnership',
    tabLabel: 'Embedded Partnership',
    number: '06',
    title: 'Embedded Product Design Partnership',
    price: 'Scope-based',
    priceUsd: 'Scope-based',
    priceAed: 'Scope-based',
    description:
      'Ongoing product, brand and adoption execution tailored to product complexity, cadence and timeline.',
    highlights: [
      { label: 'Continuous UX/UI craft', icon: 'layers' },
      { label: 'Product & AI flows', icon: 'spark' },
      { label: 'Adoption iteration', icon: 'flow' },
      { label: 'Developer handoff QA', icon: 'shield' },
    ],
    accentHue: 'rgba(94, 234, 212, 0.14)',
  },
];
