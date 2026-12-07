export type PricingCurrency = 'AED' | 'USD';

export type PricingCategory =
  | 'All Packages'
  | 'Discover'
  | 'Design'
  | 'Grow'
  | 'Adoption 360'
  | 'Brand & Growth';

export interface Adoption360Stage {
  step: string;
  title: string;
  deliverables: string[];
}

export interface PackageOptionalUpgrade {
  title: string;
  priceAed: number;
  highlights: string[];
}

export interface PricingPackageItem {
  id: string;
  slug: string;
  category: Exclude<PricingCategory, 'All Packages'>;
  group?: 'core' | 'launch-amplify';
  name: string;
  positioning: string;
  cardSubtitle: string;
  priceAed: number;
  billingSuffix?: string;
  duration: string;
  cardDuration: string;
  engagementNote?: string;
  featured?: boolean;
  flagshipLabel?: string;
  ambientGlow: string;
  cardBullets: string[];
  highlights: string[];
  fullDeliverables: string[];
  scope: string;
  exclusions: string[];
  ctaLabel: string;
  optionalUpgrade?: PackageOptionalUpgrade;
  aiCapabilities?: string[];
  stages?: Adoption360Stage[];
}

export const AED_TO_USD_RATE = 3.6725;

export const PRICING_CATEGORIES: PricingCategory[] = [
  'All Packages',
  'Discover',
  'Design',
  'Grow',
  'Adoption 360',
  'Brand & Growth',
];

export const LAUNCH_AMPLIFY_GROUP = {
  eyebrow: 'BRAND & GROWTH',
  title: 'LAUNCH & AMPLIFY',
  positioning: 'Build a distinctive brand. Bring it to market. Keep it growing.',
};

/**
 * Formats an AED base price into AED or USD (AED ÷ 3.6725) without mutating
 * the underlying AED source configuration.
 */
export function formatPackagePrice(priceAed: number, currency: PricingCurrency): string {
  if (currency === 'AED') {
    return `AED ${priceAed.toLocaleString('en-US')}`;
  }
  const usdValue = Math.round(priceAed / AED_TO_USD_RATE);
  return `USD ${usdValue.toLocaleString('en-US')}`;
}

export const PRICING_PACKAGES: PricingPackageItem[] = [
  {
    id: 'discover',
    slug: 'discover',
    category: 'Discover',
    group: 'core',
    name: 'DISCOVER',
    positioning: 'Understand where your product stands and what needs to improve.',
    cardSubtitle: 'Product & adoption diagnostic',
    priceAed: 4900,
    duration: '1–2 weeks',
    cardDuration: '1–2 weeks',
    engagementNote: 'Fixed-scope diagnostic sprint',
    ambientGlow: 'rgba(170, 224, 62, 0.24)',
    cardBullets: [
      'Assess & identify opportunities',
      'Map adoption journey',
      'Prioritise next steps',
    ],
    highlights: [
      'ADOPT framework assessment',
      'Product adoption journey review',
      'Stakeholder discovery',
      'Analytics and funnel review',
      'Adoption friction mapping',
      'Prioritised opportunity report',
    ],
    fullDeliverables: [
      'ADOPT framework assessment',
      'Product adoption journey review',
      'Stakeholder discovery',
      'Analytics and funnel review',
      'Adoption friction mapping',
      'Prioritised opportunity report',
    ],
    optionalUpgrade: {
      title: 'User Research',
      priceAed: 3000,
      highlights: [
        'Up to 5 user interviews',
        'User needs and motivations',
        'Research-backed insights',
      ],
    },
    scope:
      'Focused product and adoption audit combining behavioural evaluation, funnel analysis and stakeholder context into a prioritised action report.',
    exclusions: [
      'UI/UX screen redesign and interactive prototyping are not included unless scoped into Design or Adoption 360.',
      'Software engineering and analytics instrumentation implementation are excluded.',
    ],
    ctaLabel: 'Start with Discover',
  },
  {
    id: 'design',
    slug: 'design',
    category: 'Design',
    group: 'core',
    name: 'DESIGN',
    positioning: 'Turn product requirements and user insights into intuitive experiences.',
    cardSubtitle: 'UX/UI design, end to end',
    priceAed: 14900,
    duration: '2–4 weeks',
    cardDuration: '2–4 weeks',
    engagementNote: 'End-to-end UX/UI design sprint',
    ambientGlow: 'rgba(162, 92, 232, 0.28)',
    cardBullets: [
      'Run discovery & define experience',
      'Design, prototype & validate',
      'Deliver a ready-to-build design system',
    ],
    highlights: [
      'Product discovery workshop',
      'User journey mapping',
      'Research — up to 5 participants',
      'UX architecture and wireframes',
      'Up to 12 key screens & prototype',
      'Basic design system & developer handoff',
    ],
    fullDeliverables: [
      'Product discovery workshop',
      'User journey mapping',
      'Research — up to 5 participants',
      'UX architecture and wireframes',
      'Up to 12 key screens',
      'High-fidelity UI design',
      'Interactive prototype',
      'Usability validation',
      'Basic design system',
      'Developer handoff',
    ],
    aiCapabilities: [
      'Conversational UX',
      'Human-AI interaction',
      'Agent workflows',
    ],
    scope:
      'Complete product experience design from discovery workshop and research through validated high-fidelity UI, foundational components and engineering handoff.',
    exclusions: [
      'Screens beyond 12 key screens or additional product modules are scoped separately.',
      'Front-end/back-end software engineering and production build are excluded.',
    ],
    ctaLabel: 'Start Designing',
  },
  {
    id: 'grow',
    slug: 'grow',
    category: 'Grow',
    group: 'core',
    name: 'GROW',
    positioning: 'Continuously improve product experience, activation and adoption.',
    cardSubtitle: 'Drive adoption and product impact',
    priceAed: 9900,
    billingSuffix: '/ month',
    duration: 'Initial commitment: 3 months',
    cardDuration: 'Ongoing (3 months+)',
    engagementNote: 'Defined monthly engagement with agreed capacity',
    ambientGlow: 'rgba(196, 86, 178, 0.26)',
    cardBullets: [
      'Improve experience & activation',
      'Run growth initiatives',
      'Track and share impact',
    ],
    highlights: [
      'Monthly adoption review',
      'Prioritised growth initiatives',
      'Onboarding optimisation',
      'Continuous UX/UI improvements',
      'Feature and journey enhancements',
      'Monthly insights report',
    ],
    fullDeliverables: [
      'Monthly adoption review',
      'Prioritised growth initiatives',
      'Onboarding optimisation',
      'Continuous UX/UI improvements',
      'Feature and journey enhancements',
      'Up to 8 designed social posts',
      'Lifecycle communication recommendations',
      'Monthly insights report',
    ],
    scope:
      'Defined monthly product growth partnership with agreed monthly capacity across continuous UX/UI refinement, activation initiatives and adoption reporting.',
    exclusions: [
      'Defined monthly engagement with agreed capacity; larger net-new product builds are scoped separately.',
      'Software engineering, paid media spend and platform implementation are excluded.',
    ],
    ctaLabel: 'Grow with AuraLab',
  },
  {
    id: 'adoption-360',
    slug: 'adoption-360',
    category: 'Adoption 360',
    group: 'core',
    name: 'ADOPTION 360',
    positioning: 'From product friction to product adoption.',
    cardSubtitle: 'From product friction to product adoption',
    priceAed: 24900,
    duration: '4–6 weeks',
    cardDuration: '4–6 weeks',
    engagementNote: '4-stage flagship transformation sprint',
    featured: true,
    flagshipLabel: 'Flagship AuraLab Package',
    ambientGlow: 'rgba(223, 252, 83, 0.22)',
    cardBullets: [
      'Diagnose friction via ADOPT & user interviews',
      'Strategise high-impact adoption roadmap',
      'Design & validate up to 12 key screens',
    ],
    highlights: [
      '01 Diagnose — ADOPT assessment, interviews & friction analysis',
      '02 Strategise — Opportunity mapping & improvement roadmap',
      '03 Design — Up to 3 journeys, 12 screens & prototype',
      '04 Validate — Usability validation, iteration & KPI framework',
    ],
    fullDeliverables: [
      'Stage 01 — Diagnose: ADOPT assessment, product journey review, stakeholder workshop, analytics review, up to 5 user interviews, friction analysis',
      'Stage 02 — Strategise: Adoption opportunity mapping, prioritised initiatives, experience improvement roadmap',
      'Stage 03 — Design: Up to 3 priority user journeys, up to 12 key screens, UX/UI design, interactive prototype, basic design system',
      'Stage 04 — Validate: Usability validation, design iteration, adoption KPI framework',
    ],
    stages: [
      {
        step: '01',
        title: 'DIAGNOSE',
        deliverables: [
          'ADOPT assessment',
          'Product journey review',
          'Stakeholder workshop',
          'Analytics review',
          'Up to 5 user interviews',
          'Friction analysis',
        ],
      },
      {
        step: '02',
        title: 'STRATEGISE',
        deliverables: [
          'Adoption opportunity mapping',
          'Prioritised initiatives',
          'Experience improvement roadmap',
        ],
      },
      {
        step: '03',
        title: 'DESIGN',
        deliverables: [
          'Up to 3 priority user journeys',
          'Up to 12 key screens',
          'UX/UI design',
          'Interactive prototype',
          'Basic design system',
        ],
      },
      {
        step: '04',
        title: 'VALIDATE',
        deliverables: [
          'Usability validation',
          'Design iteration',
          'Adoption KPI framework',
        ],
      },
    ],
    scope:
      'AuraLab’s flagship end-to-end engagement connecting behavioural diagnostics, strategic prioritisation, experience redesign and measurable adoption validation.',
    exclusions: [
      'Software engineering and production implementation are excluded unless separately scoped.',
    ],
    ctaLabel: 'Explore Adoption 360',
  },
  {
    id: 'brand-starter',
    slug: 'brand-starter',
    category: 'Brand & Growth',
    group: 'launch-amplify',
    name: 'BRAND STARTER',
    positioning: 'Establish a sharp visual identity ready for launch.',
    cardSubtitle: 'Essential visual identity system',
    priceAed: 4900,
    duration: '1–2 weeks',
    cardDuration: '1–2 weeks',
    engagementNote: 'Focused identity foundation',
    ambientGlow: 'rgba(170, 224, 62, 0.2)',
    cardBullets: [
      'Logo variations, colours & typography',
      'Mini brand guidelines',
      'Launch-ready social profile assets',
    ],
    highlights: [
      'Logo and variations',
      'Brand colours',
      'Typography',
      'Mini brand guidelines',
      'Social profile assets',
    ],
    fullDeliverables: [
      'Logo and variations',
      'Brand colours',
      'Typography',
      'Mini brand guidelines',
      'Social profile assets',
    ],
    scope:
      'Essential brand identity package covering core mark variations, colour palette, type pairing, concise usage rules and launch-ready social avatars/covers.',
    exclusions: [
      'Website UX/UI design, copywriting and print production are excluded.',
    ],
    ctaLabel: 'Build My Brand',
  },
  {
    id: 'brand-digital-launch',
    slug: 'brand-digital-launch',
    category: 'Brand & Growth',
    group: 'launch-amplify',
    name: 'BRAND & DIGITAL LAUNCH',
    positioning: 'Position your brand and launch a high-clarity digital presence.',
    cardSubtitle: 'Identity & up to 5-page web UX/UI',
    priceAed: 12900,
    duration: '3–4 weeks',
    cardDuration: '3–4 weeks',
    engagementNote: 'Identity + website UX/UI sprint',
    ambientGlow: 'rgba(162, 92, 232, 0.22)',
    cardBullets: [
      'Brand positioning, identity & guidelines',
      'Website UX/UI — up to 5 pages',
      'Social templates & developer handoff',
    ],
    highlights: [
      'Brand positioning',
      'Logo and visual identity',
      'Brand guidelines',
      'Website UX/UI — up to 5 pages',
      'Social templates',
      'Launch creative direction',
    ],
    fullDeliverables: [
      'Brand positioning',
      'Logo and visual identity',
      'Brand guidelines',
      'Website UX/UI — up to 5 pages',
      'Social templates',
      'Launch creative direction',
      'Developer handoff',
    ],
    scope:
      'Combined brand identity and flagship web UX/UI sprint taking new or evolving companies from positioning through launch-ready visual direction and handoff.',
    exclusions: [
      'Website development excluded.',
    ],
    ctaLabel: 'Launch My Brand',
  },
  {
    id: 'growth-marketing',
    slug: 'growth-marketing',
    category: 'Brand & Growth',
    group: 'launch-amplify',
    name: 'GROWTH MARKETING',
    positioning: 'Sustain consistent market presence with strategic creative output.',
    cardSubtitle: 'Monthly content & social creative',
    priceAed: 4900,
    billingSuffix: '/ month',
    duration: 'Monthly retainer',
    cardDuration: 'Monthly retainer',
    engagementNote: 'Monthly content & creative capacity',
    ambientGlow: 'rgba(196, 86, 178, 0.22)',
    cardBullets: [
      'Content strategy & monthly calendar',
      'Up to 8 social posts & 2 short-form edits',
      'Captions, copy & monthly reporting',
    ],
    highlights: [
      'Content strategy',
      'Monthly content calendar',
      'Up to 8 social posts',
      'Up to 2 short-form edits using supplied footage',
      'Captions and copy',
      'Monthly reporting',
    ],
    fullDeliverables: [
      'Content strategy',
      'Monthly content calendar',
      'Up to 8 social posts',
      'Up to 2 short-form edits using supplied footage',
      'Captions and copy',
      'Monthly reporting',
    ],
    scope:
      'Ongoing monthly content planning, social creative design, short-form editing from supplied footage, copywriting and monthly performance reporting.',
    exclusions: [
      'Media spend excluded.',
      'On-site video production/filming is excluded (uses client-supplied footage).',
    ],
    ctaLabel: 'Grow My Brand',
  },
  {
    id: 'product-adoption-campaigns',
    slug: 'product-adoption-campaigns',
    category: 'Brand & Growth',
    group: 'launch-amplify',
    name: 'PRODUCT ADOPTION CAMPAIGNS',
    positioning: 'Turn feature awareness into user activation and recurring habit.',
    cardSubtitle: 'Activation & lifecycle adoption campaigns',
    priceAed: 7900,
    billingSuffix: '/ month',
    duration: 'Monthly retainer',
    cardDuration: 'Monthly retainer',
    engagementNote: 'Monthly adoption & lifecycle creative',
    ambientGlow: 'rgba(128, 224, 176, 0.2)',
    cardBullets: [
      'Onboarding & lifecycle email content',
      'Activation campaigns & product education',
      'Adoption creatives & monthly review',
    ],
    highlights: [
      'Onboarding communication',
      'Activation campaign design',
      'Lifecycle email content',
      'Product education',
      'Adoption creatives',
      'Monthly adoption review',
    ],
    fullDeliverables: [
      'Onboarding communication',
      'Activation campaign design',
      'Lifecycle email content',
      'Product education',
      'Adoption creatives',
      'Monthly adoption review',
    ],
    scope:
      'Dedicated monthly adoption communications and campaign design aligning onboarding touchpoints, product education and lifecycle messaging with usage goals.',
    exclusions: [
      'Platform implementation and media spend excluded.',
    ],
    ctaLabel: 'Improve Adoption',
  },
];
