import type { RefMediaAsset } from '../components/services/RefMediaRenderer';

export type ServiceCategorySlug =
  | 'digital-products'
  | 'branding-experiences'
  | 'product-adoption'
  | 'digital-marketing';

export interface CapabilityItem {
  title: string;
  description: string;
}

export interface StickyPhase {
  number: string;
  title: string;
  media: RefMediaAsset;
  description?: string;
  items?: CapabilityItem[];
}

export interface RichTextSegment {
  text: string;
  href?: string;
  internal?: boolean;
}

export interface FaqItemData {
  question: string;
  answer: RichTextSegment[];
}

export interface StudioQuoteData {
  logoPath: string;
  logoAlt: string;
  quote: string;
  author: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  imagePath: string;
}

export interface ServicePillarCard {
  index: string;
  slug: ServiceCategorySlug;
  route: string;
  title: string;
  subtitle: string;
  media: RefMediaAsset;
}

export interface AdoptStageItem {
  letter: string;
  label: string;
  description: string;
}

export interface ServiceCategoryDetail {
  slug: ServiceCategorySlug;
  route: string;
  title: string;
  heroSummary: string;
  heroMedia: RefMediaAsset;
  introWhite: string;
  introMuted: string;
  introMiniMedia: RefMediaAsset;
  introFeatureMedia: RefMediaAsset;
  whatWeDoHeading: string;
  whatWeDoBody: string;
  whatWeDoPhases: StickyPhase[];
  problemsSolved: string[];
  deliverables: string[];
  engagementNote?: string;
  adoptFramework?: {
    eyebrow: string;
    heading: string;
    sequence: string;
    note: string;
    stages: AdoptStageItem[];
  };
  galleryHeading: string;
  gallerySubtitle: string;
  galleryMedia: RefMediaAsset[];
  industriesHeadingWhite: string;
  industriesHeadingMuted: string;
  industriesDescription: string;
  industries: string[];
  relevantWorkSlugs: string[];
  impactCtaHref: string;
  impactCtaLabel: string;
  quote: StudioQuoteData;
  faqs: FaqItemData[];
}

const STUDIO_LOGO_PATH = 'Logo/AuraLab NeonWhite.svg';

export const SERVICES_HERO_MEDIA: RefMediaAsset = {
  type: 'video',
  src: 'Services hero.mp4',
  poster: 'hero-poster.jpg',
  alt: 'AuraLab.Design Services hero visual',
};

export const SERVICES_INTRO_PREVIEW_MEDIA: RefMediaAsset = {
  type: 'video',
  src: 'https://stream.mux.com/4701UEYHetL02KvKozAU93qRFtsAC701n00t/medium.mp4',
  alt: 'Studio services craft preview',
};

export const SERVICE_PILLARS: ServicePillarCard[] = [
  {
    index: '01 /',
    slug: 'digital-products',
    route: '/services/digital-products/',
    title: 'Digital Products',
    subtitle: 'From early ideas to exceptional digital products.',
    media: {
      type: 'video',
      src: 'Service%201.mp4',
      alt: 'Digital Products experience design showcase',
    },
  },
  {
    index: '02 /',
    slug: 'branding-experiences',
    route: '/services/branding-experiences/',
    title: 'Branding Experiences',
    subtitle: 'Build distinctive brands people recognise, remember and trust.',
    media: {
      type: 'video',
      src: 'Service%202.mp4',
      alt: 'Branding Experiences visual identity showcase',
    },
  },
  {
    index: '03 /',
    slug: 'product-adoption',
    route: '/services/product-adoption/',
    title: 'Product Adoption',
    subtitle: 'Turn product capability into everyday value.',
    media: {
      type: 'video',
      src: 'Services%203.mp4',
      alt: 'Product Adoption and AI interaction showcase',
    },
  },
  {
    index: '04 /',
    slug: 'digital-marketing',
    route: '/services/digital-marketing/',
    title: 'Digital Marketing',
    subtitle: 'Create digital experiences that attract, engage and convert.',
    media: {
      type: 'video',
      src: 'Service%204.mp4',
      alt: 'Digital Marketing flagship experience showcase',
    },
  },
];

export const SERVICES_CAPABILITIES_PHASES: StickyPhase[] = [
  {
    number: '01',
    title: 'STRATEGY & RESEARCH',
    media: {
      type: 'video',
      src: 'STRATEGY.mp4',
      objectFit: 'contain',
      objectPosition: 'center center',
      alt: 'Strategy and Research capability showcase',
    },
    items: [
      {
        title: 'Product strategy & discovery',
        description:
          'We use discovery, user research, and experience audits to identify the right problems and give teams clarity on what to design next.',
      },
      {
        title: 'Adoption opportunity mapping',
        description:
          'Using our ADOPT lens, we locate where hesitation, ambiguity, or change resistance limits everyday product usage.',
      },
      {
        title: 'Brand & marketing positioning',
        description:
          'We define what a brand stands for and how campaign narratives turn product capabilities into clear buyer conviction.',
      },
      {
        title: 'Business & user alignment',
        description:
          'We align commercial priorities, roadmaps, and customer mental models before full design scale begins.',
      },
    ],
  },
  {
    number: '02',
    title: 'DESIGN',
    media: {
      type: 'video',
      src: 'STRATEGY.mp4',
      objectFit: 'contain',
      objectPosition: 'center center',
      alt: 'Design capability showcase',
    },
    items: [
      {
        title: 'Digital product UX/UI design',
        description:
          'End-to-end product experience design across SaaS, enterprise platforms, and complex multi-role workflows.',
      },
      {
        title: 'Brand identity systems',
        description:
          'Distinctive visual and verbal identities crafted to hold together seamlessly from flagship web down to in-product UI.',
      },
      {
        title: 'Design systems',
        description:
          'Flexible Figma component libraries and tokenized systems that keep digital experiences coherent as teams scale.',
      },
      {
        title: 'AI adoption & copilot UX',
        description:
          'Human-centered AI interfaces with calibrated trust, transparent reasoning cues, and promptless assistive workflows.',
      },
      {
        title: 'Motion direction & interactive prototyping',
        description:
          'Expressive motion systems, partner-directed sonic guidance, and interactive Figma prototypes tested ahead of engineering build.',
      },
    ],
  },
  {
    number: '03',
    title: 'ADOPTION & GROWTH',
    media: {
      type: 'video',
      src: 'STRATEGY.mp4',
      objectFit: 'contain',
      objectPosition: 'center center',
      alt: 'Adoption and Growth experience showcase',
    },
    items: [
      {
        title: 'Activation & onboarding architecture',
        description:
          'Role-calibrated first-use experiences, contextual enablement, and progressive discovery that accelerate time to value.',
      },
      {
        title: 'High-converting websites & landing systems',
        description:
          'Design-led product marketing sites, launch narratives, and demand-capture UX engineered for conversion clarity.',
      },
      {
        title: 'Campaign & sales enablement visuals',
        description:
          'Modular pitch systems, motion-led product reveals, and launch toolkits that raise credibility at first glance.',
      },
      {
        title: 'Habit-forming & rollout UX',
        description:
          'Organizational rollout experiences, power-user enablement, and workflow nudges that turn adoption into lasting habit.',
      },
    ],
  },
  {
    number: '04',
    title: 'LAUNCH & SCALE',
    media: {
      type: 'video',
      src: 'STRATEGY.mp4',
      objectFit: 'contain',
      objectPosition: 'center center',
      alt: 'Launch and Scale capability showcase',
    },
    items: [
      {
        title: 'MVP validation & handoff readiness',
        description:
          'Interactive prototypes, annotated developer specifications, and visual QA partnership supporting smooth engineering launches.',
      },
      {
        title: 'Brand ops & governance tooling',
        description:
          'Digital brand templates, asset systems, and governance guides allowing growing teams to ship consistently without bottlenecking.',
      },
      {
        title: 'Continuous adoption & conversion optimization',
        description:
          'Ongoing funnel diagnostics, drop-off audits, and release refinements backed by real customer usage behavior.',
      },
    ],
  },
];

export const ALL_INDUSTRIES: Record<string, IndustryItem> = {
  'enterprise-saas': {
    id: 'enterprise-saas',
    title: 'ENTERPRISE & SAAS',
    description:
      'We design complex platforms and workflow systems that help enterprise teams work faster and adopt software with confidence.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924888-fantasy-services-industry-enterprise-saas.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  travel: {
    id: 'travel',
    title: 'TRAVEL',
    description:
      'We design connected planning, booking, and in-trip journeys so travelers move effortlessly in one cohesive experience.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924889-fantasy-services-industry-travel.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  retail: {
    id: 'retail',
    title: 'RETAIL',
    description:
      'We design commerce experiences that make products easier to discover and turn browsing into confident buying.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924890-fantasy-services-industry-retail.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  healthcare: {
    id: 'healthcare',
    title: 'HEALTHCARE',
    description:
      'We make complex healthcare systems clearer and calmer for patients, practitioners, and clinical teams.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924890-fantasy-services-industry-healthcare.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  mobility: {
    id: 'mobility',
    title: 'MOBILITY',
    description:
      'We connect vehicles, services, and digital touchpoints into intuitive interfaces designed for movement.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924891-fantasy-services-industry-mobility.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  spatial: {
    id: 'spatial',
    title: 'SPATIAL',
    description:
      'We design spatial experiences that treat place, movement, and environmental context as part of the interface.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924892-fantasy-services-industry-spatial.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  robotics: {
    id: 'robotics',
    title: 'ROBOTICS',
    description:
      'We design interfaces and human-in-the-loop workflows that help operators understand, direct, and trust autonomous systems.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924893-fantasy-services-industry-robotics.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  wearables: {
    id: 'wearables',
    title: 'WEARABLES',
    description:
      'We turn real-time sensor signals into glanceable wearable experiences that feel immediate, useful, and personal.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924894-fantasy-services-industry-wearables.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  sports: {
    id: 'sports',
    title: 'SPORTS',
    description:
      'We design digital fan experiences bringing live stats, media, and community participation into one unified surface.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924894-fantasy-services-industry-sports.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  entertainment: {
    id: 'entertainment',
    title: 'ENTERTAINMENT',
    description:
      'We design products and content platforms that help audiences discover, watch, listen, and return effortlessly.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924895-fantasy-services-industry-entertainment.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  'financial-services': {
    id: 'financial-services',
    title: 'FINANCIAL SERVICES',
    description:
      'We simplify complex financial workflows, disclosures, and dashboards so customers make high-stakes decisions with clarity.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924895-fantasy-services-industry-financial-services.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
  'consumer-products': {
    id: 'consumer-products',
    title: 'CONSUMER PRODUCTS',
    description:
      'We connect physical devices with companion software supporting discovery, unboxing, onboarding, and everyday habit.',
    imagePath:
      'https://www.datocms-assets.com/157026/1782924896-fantasy-services-industry-consumer-products.jpg?auto=format&fit=max&h=2880&q=95&w=2880',
  },
};

export const SERVICES_INDUSTRIES_ORDER = [
  'enterprise-saas',
  'travel',
  'retail',
  'healthcare',
  'mobility',
  'spatial',
  'robotics',
  'wearables',
  'sports',
  'entertainment',
  'financial-services',
  'consumer-products',
];

export const SERVICES_STUDIO_QUOTE: StudioQuoteData = {
  logoPath: STUDIO_LOGO_PATH,
  logoAlt: 'AuraLab.Design studio mark',
  quote:
    'Make complex technology clear, useful and adopted. Shaped through 18+ years across Microsoft, Google, McKinsey & Company and Oracle, every engagement brings senior product thinking directly to your roadmap.',
  author: 'Vikram, Founder at AuraLab.Design',
};

export const SERVICES_OVERVIEW_FAQS: FaqItemData[] = [
  {
    question: 'Digital Products, Branding Experiences, Product Adoption, Digital Marketing: how do they work together?',
    answer: [
      { text: 'Four integrated practices designed to work independently or together: ' },
      { text: 'Digital Products', href: '/services/digital-products/', internal: true },
      { text: ' shapes core software usability, ' },
      { text: 'Branding Experiences', href: '/services/branding-experiences/', internal: true },
      { text: ' makes your identity unmistakable, ' },
      { text: 'Product Adoption', href: '/services/product-adoption/', internal: true },
      { text: ' turns first use into daily habit using ADOPT, and ' },
      { text: 'Digital Marketing', href: '/services/digital-marketing/', internal: true },
      { text: ' aligns flagship web conversion with real product value.' },
    ],
  },
  {
    question: 'Does AuraLab write production code or manage software development?',
    answer: [
      {
        text: 'No. AuraLab.Design focuses exclusively on strategy, research, UX/UI product design, brand identity, product adoption, and design-led digital marketing. We deliver annotated Figma systems, interactive prototypes, and adoption blueprints ready for your internal or partner engineering team.',
      },
    ],
  },
  {
    question: 'What makes Product Adoption different from standard UX design?',
    answer: [
      {
        text: 'Standard UX ensures screens make sense in isolation. Our ',
      },
      { text: 'Product Adoption', href: '/services/product-adoption/', internal: true },
      { text: ' practice uses AuraLab’s ' },
      { text: 'ADOPT methodology', href: '/ai-adoption/', internal: true },
      {
        text: ' (Aware, Desire, Open, Proficient, Transform) to remove skepticism, guide onboarding, calibrate trust in AI workflows, and build long-term workplace habit.',
      },
    ],
  },
  {
    question: 'How does AuraLab handle Sonic Branding and audio design?',
    answer: [
      {
        text: 'Motion identity and interaction choreography are created directly in-house. For Sonic Branding Direction and sound-informed experience design, we shape the brief and experience architecture alongside specialist audio collaborators rather than claiming an in-house sound studio.',
      },
    ],
  },
  {
    question: 'What is included in AuraLab’s Digital Marketing practice?',
    answer: [
      { text: 'Our ' },
      { text: 'Digital Marketing', href: '/services/digital-marketing/', internal: true },
      {
        text: ' practice covers go-to-market narrative positioning, high-converting websites and landing experiences, interactive campaign visuals, sales enablement design, and funnel diagnostics. We do not act as a paid media-buying agency.',
      },
    ],
  },
  {
    question: 'How can teams engage AuraLab.Design?',
    answer: [
      { text: 'Explore transparent sprint and retainer structures on our ' },
      { text: 'Pricing page', href: '/pricing/', internal: true },
      { text: ' or schedule an introductory scoping conversation via our ' },
      { text: 'Contact page', href: '/contact/', internal: true },
      { text: '.' },
    ],
  },
];

export const SERVICE_CATEGORY_DETAILS: Record<ServiceCategorySlug, ServiceCategoryDetail> = {
  'digital-products': {
    slug: 'digital-products',
    route: '/services/digital-products/',
    title: 'Digital Products',
    heroSummary:
      'From early ideas to exceptional digital products—defining, designing and improving SaaS, enterprise and AI experiences alongside your engineering team.',
    heroMedia: {
      type: 'video',
      src: 'Service%201.mp4',
      alt: 'Digital Products hero showcase',
    },
    introWhite: 'From early ideas',
    introMuted: 'to exceptional digital products.',
    introMiniMedia: {
      type: 'video',
      src: 'https://stream.mux.com/AEYNxs00zwkuX9JEh4CG5ipSi9au35c02O/medium.mp4',
      alt: 'Digital Products brand motion clip',
    },
    introFeatureMedia: {
      type: 'video',
      src: 'https://stream.mux.com/5P9cCnFJPeI4eqTob9Asqxk7MkxGkNMn/high.mp4',
      alt: 'Digital Products flagship showcase',
    },
    whatWeDoHeading:
      'AuraLab helps businesses define, design and improve digital products that solve meaningful problems and deliver intuitive user experiences.',
    whatWeDoBody:
      'From early product discovery and workflow architecture to scalable design systems and developer handoff, we partner seamlessly with your internal engineers or external development partner.',
    problemsSolved: [
      'Early product concepts that need clear direction and MVP scope before engineering builds',
      'Complex SaaS or enterprise workflows overloaded by legacy navigation and cognitive friction',
      'AI capabilities that need human-centred copilot interfaces instead of open-ended prompts',
    ],
    deliverables: [
      'Product strategy, UX audit synthesis and prioritised experience roadmaps',
      'High-fidelity responsive UX/UI screens, user journeys and interactive prototypes',
      'Tokenised Figma design systems, documentation and developer handoff QA',
    ],
    engagementNote:
      'Engineering and application coding are performed by your internal team or development partner; AuraLab handles strategy, design craft, validation and handoff.',
    whatWeDoPhases: [
      {
        number: '01',
        title: 'STRATEGY & RESEARCH',
        description:
          'Product discovery, user research and experience audits clarify the right problems before engineering commits build cycles.',
        media: {
          type: 'video',
          src: 'UI%20alerts.mp4',
          objectFit: 'contain',
          objectPosition: 'center center',
          alt: 'AuraLab Digital Products UI Alerts showcase',
        },
        items: [
          {
            title: 'Product strategy and vision',
            description:
              'Clear product direction connecting market opportunity, core user jobs and phased release priorities.',
          },
          {
            title: 'Product discovery and opportunity mapping',
            description:
              'Structured stakeholder alignment, problem framing and opportunity synthesis to de-risk what gets designed next.',
          },
          {
            title: 'User research and behavioural insights',
            description:
              'Qualitative interviews and workflow observation translating real user behaviours into clear product decisions.',
          },
          {
            title: 'Experience audits and UX evaluation',
            description:
              'Structured usability and workflow teardowns identifying friction, cognitive load and drop-off in existing products.',
          },
          {
            title: 'User journeys and information architecture',
            description:
              'Navigation structures, task flows and workspace hierarchies built so complex software feels intuitive at scale.',
          },
          {
            title: 'Product-market and experience alignment',
            description:
              'Bridging commercial strategy with everyday usability so teams ship toward shared outcomes.',
          },
        ],
      },
      {
        number: '02',
        title: 'PRODUCT DESIGN',
        description:
          'We design SaaS, enterprise, web, mobile and AI copilot interfaces grounded in clear information architecture and scalable design systems.',
        media: {
          type: 'video',
          src: 'UI%20alerts.mp4',
          objectFit: 'contain',
          objectPosition: 'center center',
          alt: 'AuraLab Digital Products UI Alerts showcase',
        },
        items: [
          {
            title: 'UX and UI design',
            description:
              'Precision typography, spatial hierarchy and intuitive user flows across core digital experiences.',
          },
          {
            title: 'SaaS and enterprise product experiences',
            description:
              'Multi-tenant workspaces, role permissions, approvals and daily collaboration surfaces free from legacy clutter.',
          },
          {
            title: 'Web and mobile application design',
            description:
              'Cohesive responsive web apps and mobile interfaces calibrated for ergonomics and speed.',
          },
          {
            title: 'Complex workflow and dashboard design',
            description:
              'Structured decision-making dashboards and multi-step operational workflows designed for legibility.',
          },
          {
            title: 'AI product and copilot experiences',
            description:
              'Human-centred AI assistants, inline guidance, provenance cues and review controls built for calibrated trust.',
          },
          {
            title: 'Interaction and motion design',
            description:
              'Responsive states, micro-feedback and tactile transitions that clarify system behaviour.',
          },
        ],
      },
      {
        number: '03',
        title: 'DESIGN SYSTEMS & HANDOFF',
        description:
          'Structured UI component libraries, interaction specifications and close collaboration give your engineers unambiguous build clarity.',
        media: {
          type: 'video',
          src: 'UI%20alerts.mp4',
          objectFit: 'contain',
          objectPosition: 'center center',
          alt: 'AuraLab Digital Products UI Alerts showcase',
        },
        items: [
          {
            title: 'Design systems and scalable UI libraries',
            description:
              'Tokenised Figma component architectures built for multi-squad design consistency.',
          },
          {
            title: 'Product design documentation',
            description:
              'Clear component usage notes, interaction states and edge-case specifications.',
          },
          {
            title: 'Developer handoff and design QA',
            description:
              'Structured Figma handoff and visual QA collaboration supporting your internal or partner engineering team.',
          },
        ],
      },
      {
        number: '04',
        title: 'LAUNCH & CONTINUOUS IMPROVEMENT',
        description:
          'Interactive prototyping, usability validation and post-launch optimisation ensure real product outcomes keep compounding.',
        media: {
          type: 'video',
          src: 'UI%20alerts.mp4',
          objectFit: 'contain',
          objectPosition: 'center center',
          alt: 'AuraLab Digital Products UI Alerts showcase',
        },
        items: [
          {
            title: 'MVP and product experience definition',
            description:
              'Tightly scoped version-one product design focused on proving core value cleanly without feature bloat.',
          },
          {
            title: 'Interactive prototyping',
            description:
              'High-fidelity clickable prototypes to test critical journeys with users and stakeholders before build.',
          },
          {
            title: 'Usability validation',
            description:
              'Moderated testing and concept feedback verifying comprehension and task confidence early.',
          },
          {
            title: 'Experience optimisation',
            description:
              'Targeted redesign of high-friction flows, settings and core journeys backed by usage patterns.',
          },
          {
            title: 'Continuous product improvement',
            description:
              'Ongoing design evolution across release cycles, tightening edge cases and elevating craft over time.',
          },
        ],
      },
    ],
    galleryHeading: 'We design the products your business is measured on.',
    gallerySubtitle:
      'Founder-led design craft forged across enterprise and SaaS scale—built to collaborate smoothly with your engineering team.',
    galleryMedia: [
      {
        type: 'video',
        src: 'https://stream.mux.com/k1JWFRW7FkzMWLhVgFo0102O566nPVkGkL/high.mp4',
        alt: 'Digital product workflow showcase 1',
      },
      {
        type: 'video',
        src: 'https://stream.mux.com/UWL1Dmx9U9qNgM35RXcm00pAIKVbPJ4rR/high.mp4',
        alt: 'Digital product workflow showcase 2',
      },
    ],
    industriesHeadingWhite: 'Products designed for the way',
    industriesHeadingMuted: 'each industry actually works.',
    industriesDescription:
      'Explore selected founder product work and experience architecture across industries.',
    industries: [
      'wearables',
      'healthcare',
      'spatial',
      'mobility',
      'enterprise-saas',
      'travel',
      'retail',
      'robotics',
      'sports',
      'entertainment',
      'financial-services',
      'consumer-products',
    ],
    relevantWorkSlugs: ['data-security', 'communication-plans', 'viva-engage-communities', 'feedback-360'],
    impactCtaHref: '/works/',
    impactCtaLabel: 'Selected Work',
    quote: SERVICES_STUDIO_QUOTE,
    faqs: [
      {
        question: 'What deliverables are included in a Digital Products engagement?',
        answer: [
          {
            text: 'Deliverables cover discovery syntheses, information architecture, user flows, high-fidelity responsive UI screens, interactive Figma prototypes, and tokenized design-system specifications annotated for smooth technical handoff.',
          },
        ],
      },
      {
        question: 'Why does AuraLab focus exclusively on design rather than code builds?',
        answer: [
          {
            text: 'Remaining solely dedicated to product strategy, user research, UX/UI, and design systems keeps our judgment unbiased and senior. We integrate smoothly alongside your internal developers or external technical build partner.',
          },
        ],
      },
      {
        question: 'Can you modernize an existing SaaS or enterprise product incrementally?',
        answer: [
          {
            text: 'Yes. Through experience audits, phased UX roadmaps, and modular design systems, teams can upgrade core journeys release by release without disrupting daily customers.',
          },
        ],
      },
      {
        question: 'How does Digital Products pair with Product Adoption?',
        answer: [
          { text: 'Good usability makes screens intuitive; ' },
          { text: 'Product Adoption', href: '/services/product-adoption/', internal: true },
          {
            text: ' ensures customers and teams form lasting habits after release. Many organizations combine both when shipping AI or complex SaaS workflows.',
          },
        ],
      },
    ],
  },

  'branding-experiences': {
    slug: 'branding-experiences',
    route: '/services/branding-experiences/',
    title: 'Branding Experiences',
    heroSummary:
      'Build distinctive brands people recognise, remember and trust—uniting strategic brand positioning with visual, verbal, motion and brand tooling systems.',
    heroMedia: {
      type: 'video',
      src: 'Service%202.mp4',
      alt: 'Branding Experiences hero showcase',
    },
    introWhite: 'Build distinctive brands',
    introMuted: 'people recognise, remember and trust.',
    introMiniMedia: {
      type: 'video',
      src: 'https://stream.mux.com/AEYNxs00zwkuX9JEh4CG5ipSi9au35c02O/medium.mp4',
      alt: 'Brand identity motion study',
    },
    introFeatureMedia: {
      type: 'video',
      src: 'https://stream.mux.com/a2hr02kvBcjacJCLaU1shXU6miV801l8mc/high.mp4',
      alt: 'Branding Experiences feature video',
    },
    whatWeDoHeading:
      'AuraLab creates strategic brand foundations and cohesive identity systems that connect business positioning with meaningful customer experiences.',
    whatWeDoBody:
      'More than a logo alone, a brand system shapes how your company thinks, looks, speaks and moves across marketing sites, pitch materials and live digital products.',
    problemsSolved: [
      'Growing technology companies whose visual identity no longer reflects product maturity',
      'Fragmented brand assets and inconsistent decks across marketing, product and sales',
      'New launches that blend into generic category tropes instead of earning instant recall',
    ],
    deliverables: [
      'Brand positioning, architecture and verbal messaging strategy',
      'Complete visual identity: mark systems, typography, colour tokens and art direction',
      'Motion identity principles and reusable Figma brand guidelines & template libraries',
    ],
    engagementNote:
      'Sonic branding direction is defined by AuraLab in partnership with specialist audio collaborators when custom sound design is required.',
    whatWeDoPhases: [
      {
        number: '01',
        title: 'BRAND STRATEGY AND ARCHITECTURE',
        description:
          'We clarify category positioning, brand purpose, architecture and messaging foundations so audiences grasp your difference immediately.',
        media: {
          type: 'video',
          src: 'Branding%20tile.mp4',
          alt: 'Brand Strategy and Architecture video',
        },
        items: [
          {
            title: 'Brand discovery and positioning',
            description:
              'Defining the distinctive strategic territory your company owns against category noise.',
          },
          {
            title: 'Brand purpose and value proposition',
            description:
              'Articulating why the brand exists and what measurable value it delivers to customers.',
          },
          {
            title: 'Brand architecture',
            description:
              'Logical hierarchy uniting flagship brand, product suites and sub-offerings cleanly.',
          },
          {
            title: 'Brand personality and differentiation',
            description:
              'Replacing interchangeable category clichés with unmistakable visual and verbal character.',
          },
          {
            title: 'Audience and competitor research',
            description:
              'Sharpening perception gaps and buyer nuance across key segments before visual exploration.',
          },
          {
            title: 'Brand messaging strategy',
            description:
              'Structured narrative pillars and value-proposition framing engineered for rapid buyer clarity.',
          },
        ],
      },
      {
        number: '02',
        title: 'VISUAL AND VERBAL IDENTITY SYSTEMS',
        description:
          'We craft typography, colour, logo, art direction and tone-of-voice systems built to remain coherent across digital flagships and live product UI.',
        media: {
          type: 'video',
          src: 'Branding%20tile.mp4',
          alt: 'Visual and Verbal Identity Systems video',
        },
        items: [
          {
            title: 'Logo and identity systems',
            description:
              'Precision wordmarks, responsive symbols, lockups and clearspace rules engineered from app icon to keynote.',
          },
          {
            title: 'Typography and colour systems',
            description:
              'Expressive type hierarchies and accessible palette systems balancing restraint with distinctive accent roles.',
          },
          {
            title: 'Visual language and art direction',
            description:
              'Signature composition, imagery direction, graphic motifs and surface craft across touchpoints.',
          },
          {
            title: 'Brand guidelines',
            description:
              'Practical, web-first documentation showing real product, campaign and presentation usage.',
          },
          {
            title: 'Verbal identity and tone of voice',
            description:
              'Consistent tone principles, editorial standards and product voice calibrating trust across surfaces.',
          },
          {
            title: 'Brand applications and digital identity',
            description:
              'Translating identity systems cleanly into flagship websites, social announcements and product UI.',
          },
        ],
      },
      {
        number: '03',
        title: 'MOTION AND SONIC EXPRESSION',
        description:
          'We extend brand identity into kinetic behaviour, logo animation and sound-informed direction alongside specialist audio collaborators.',
        media: {
          type: 'video',
          src: 'Branding%20tile.mp4',
          alt: 'Motion and Sonic Expression video',
        },
        items: [
          {
            title: 'Brand motion principles',
            description:
              'Signature timing curves, choreography rules and spatial rhythm expressing brand character in motion.',
          },
          {
            title: 'Logo animation',
            description:
              'Memorable animated mark reveals for digital flagships, splash moments and launch films.',
          },
          {
            title: 'Motion identity',
            description:
              'Unified kinetic behaviours linking website scroll choreography directly with in-product feel.',
          },
          {
            title: 'Digital brand transitions',
            description:
              'Tactile page, modal and reveal transitions shared seamlessly across brand and product teams.',
          },
          {
            title: 'Sonic identity direction',
            description:
              'Creative brief, mood territory and sensory direction coordinated with vetted audio collaborator partners.',
          },
          {
            title: 'Motion-led brand storytelling',
            description:
              'Kinetic product explainers and campaign motion studies designed for immediate comprehension.',
          },
        ],
      },
      {
        number: '04',
        title: 'BRAND OPS AND TOOLING',
        description:
          'We deliver digital brand guidelines, asset libraries, templates and governance systems so fast-moving teams stay consistent without bottlenecks.',
        media: {
          type: 'video',
          src: 'Brand%20motion.mp4',
          objectPosition: 'right center',
          alt: 'Brand Ops and Tooling video',
        },
        items: [
          {
            title: 'Brand asset libraries',
            description:
              'Structured vector marks, icons, textures and imagery libraries organised for effortless retrieval.',
          },
          {
            title: 'Digital brand guidelines',
            description:
              'Living web/Figma documentation replacing static PDFs with actionable design tokens and examples.',
          },
          {
            title: 'Templates and reusable brand systems',
            description:
              'Ready-to-use Figma templates for founder decks, launch announcements, case studies and briefs.',
          },
          {
            title: 'Design governance',
            description:
              'Clear usage boundaries empowering distributed teams to create on-brand assets independently.',
          },
          {
            title: 'Brand consistency frameworks',
            description:
              'Token bridges harmonising marketing sites, onboarding experiences and core app UI.',
          },
          {
            title: 'Brand operations and tooling',
            description:
              'Streamlined naming conventions and modular kits keeping brand craft intact as teams grow.',
          },
        ],
      },
    ],
    galleryHeading: 'A brand only works if teams can ship with it.',
    gallerySubtitle:
      'We test identity systems against real product UI, launch pages and executive presentations before handover.',
    galleryMedia: [
      {
        type: 'video',
        src: 'https://stream.mux.com/Lcw1ssILz8RYxgx67QJPRMqmTWxyenfG/high.mp4',
        alt: 'Brand system showcase 1',
      },
      {
        type: 'video',
        src: 'https://stream.mux.com/KupF5cQ8nsfzH5I6Py7cWzJf3H25D02kN/high.mp4',
        alt: 'Brand system showcase 2',
      },
    ],
    industriesHeadingWhite: 'Brand systems built for the real world',
    industriesHeadingMuted: 'across products, launches and teams.',
    industriesDescription:
      'Every sector demands its own tone and proof. Explore selected work across enterprise and technology contexts.',
    industries: [
      'wearables',
      'enterprise-saas',
      'travel',
      'retail',
      'mobility',
      'spatial',
      'robotics',
      'healthcare',
      'entertainment',
      'sports',
      'financial-services',
      'consumer-products',
    ],
    relevantWorkSlugs: ['viva-engage-communities', 'communication-plans', 'driving-copilot-adoption'],
    impactCtaHref: '/works/',
    impactCtaLabel: 'Selected Work',
    quote: SERVICES_STUDIO_QUOTE,
    faqs: [
      {
        question: 'Does AuraLab have an in-house audio studio for sonic branding?',
        answer: [
          {
            text: 'No. We lead Sonic Branding Direction and sound-informed experience design—defining the strategic brief, sensory touchpoints, and creative direction alongside specialist audio collaborators when custom sound production is needed.',
          },
        ],
      },
      {
        question: 'How do you keep a brand consistent inside live digital products?',
        answer: [
          {
            text: 'Rather than designing a PDF brand book detached from UI reality, we stress-test typography, color contrast, motion curves, and components inside real product screens and Figma design tokens before launch.',
          },
        ],
      },
      {
        question: 'Can AuraLab refine an existing brand without starting from scratch?',
        answer: [
          {
            text: 'Yes. We preserve recognizable equity while sharpening positioning, modernizing visual-verbal craft, introducing motion coherence, and building clean Figma tooling.',
          },
        ],
      },
      {
        question: 'Can Branding Experiences transition directly into a product or website sprint?',
        answer: [
          { text: 'Yes—teams frequently carry a new identity straight into ' },
          { text: 'Digital Products', href: '/services/digital-products/', internal: true },
          { text: ' or flagship launch websites under ' },
          { text: 'Digital Marketing', href: '/services/digital-marketing/', internal: true },
          { text: '.' },
        ],
      },
    ],
  },

  'product-adoption': {
    slug: 'product-adoption',
    route: '/services/product-adoption/',
    title: 'Product Adoption',
    heroSummary:
      'Turn product capability into everyday value—making digital products and AI workflows easier to understand, trust, use and adopt.',
    heroMedia: {
      type: 'video',
      src: 'Services%203.mp4',
      alt: 'Product Adoption hero showcase',
    },
    introWhite: 'Turn product capability',
    introMuted: 'into everyday value.',
    introMiniMedia: {
      type: 'video',
      src: 'https://stream.mux.com/AEYNxs00zwkuX9JEh4CG5ipSi9au35c02O/medium.mp4',
      alt: 'Product Adoption motion study',
    },
    introFeatureMedia: {
      type: 'video',
      src: 'https://stream.mux.com/8P4IhkZ02Dq3zqr02OxkYNMdGOO4Yyxunk/high.mp4',
      alt: 'Product Adoption behavioral flow showcase',
    },
    whatWeDoHeading:
      'AuraLab helps organisations make digital products and AI capabilities easier to understand, trust, use and adopt.',
    whatWeDoBody:
      'Where traditional UX focuses on individual screens, our Product Adoption practice connects behavioural insight, experience design and measurable adoption goals—supported by our ADOPT methodology when behaviour change is the central challenge.',
    problemsSolved: [
      'Products and AI capabilities that launch with low week-one activation or rapid drop-off',
      'Blank-canvas prompts, opaque outputs and mistrust holding back copilot usage',
      'Enterprise rollouts where teams revert to spreadsheets and legacy workarounds',
    ],
    deliverables: [
      'Product adoption assessment, behavioural friction analysis and opportunity map',
      'Redesigned onboarding, guided discovery, copilot UX and habit-forming flows',
      'Role-based enablement journeys, adoption playbooks and measurement frameworks',
    ],
    engagementNote:
      'Not every engagement requires all five ADOPT stages; the methodology is applied flexibly where adoption and behaviour change matter most.',
    adoptFramework: {
      eyebrow: '/ SIGNATURE METHODOLOGY',
      heading: 'The ADOPT framework',
      sequence: 'AWARE → DESIRE → OPEN → PROFICIENT → TRANSFORM',
      note: 'Applied selectively where product adoption, trust calibration or organisational behaviour change is the primary challenge.',
      stages: [
        {
          letter: 'A',
          label: 'Aware',
          description: 'Help people understand the value and relevance.',
        },
        {
          letter: 'D',
          label: 'Desire',
          description: 'Create motivation and confidence to engage.',
        },
        {
          letter: 'O',
          label: 'Open',
          description: 'Make the first interaction accessible and intuitive.',
        },
        {
          letter: 'P',
          label: 'Proficient',
          description: 'Build capability through useful experiences and guidance.',
        },
        {
          letter: 'T',
          label: 'Transform',
          description: 'Make adoption part of everyday behaviour and organisational progress.',
        },
      ],
    },
    whatWeDoPhases: [
      {
        number: '01',
        title: 'ADOPTION STRATEGY & DIAGNOSTICS',
        description:
          'Structured assessments, behavioural friction analysis and workflow audits pinpoint exactly why launched products or AI features remain underused.',
        media: {
          type: 'video',
          src: 'Adoption%20tile.mp4',
          objectFit: 'contain',
          objectPosition: 'center center',
          alt: 'Product Adoption Strategy and Diagnostics showcase',
        },
        items: [
          {
            title: 'Product adoption assessment',
            description:
              'Evaluating current usage behaviour, confidence hurdles and activation gaps against commercial goals.',
          },
          {
            title: 'User and behavioural friction analysis',
            description:
              'Pinpointing cognitive overload, trust uncertainty and workflow interruptions stopping repeat engagement.',
          },
          {
            title: 'Adoption readiness assessment',
            description:
              'Understanding role preparedness and change dynamics before rolling out major software or AI workflows.',
          },
          {
            title: 'Experience and workflow audits',
            description:
              'Screen-by-screen teardown across onboarding, empty states and daily tasks where users abandon flows.',
          },
          {
            title: 'Adoption opportunity mapping',
            description:
              'Prioritising the highest-leverage UX and onboarding changes likely to unlock sustained everyday use.',
          },
          {
            title: 'Product usage and engagement analysis',
            description:
              'Connecting qualitative user feedback with observed product usage patterns to guide design priorities.',
          },
        ],
      },
      {
        number: '02',
        title: 'ADOPTION EXPERIENCE DESIGN',
        description:
          'We design first-use activation, contextual guidance, in-product education and human-centred AI interactions that turn hesitation into confident use.',
        media: {
          type: 'video',
          src: 'Adoption%20tile.mp4',
          objectFit: 'contain',
          objectPosition: 'center center',
          alt: 'Product Adoption Experience Design showcase',
        },
        items: [
          {
            title: 'User onboarding and activation',
            description:
              'Adaptive first-session flows calibrated to role and intent instead of repetitive, dismissible tooltip tours.',
          },
          {
            title: 'AI adoption and copilot UX',
            description:
              'Guided starting points, contextual suggestions and clear review controls replacing blank prompt anxiety.',
          },
          {
            title: 'Contextual guidance and progressive discovery',
            description:
              'Introducing capabilities only when relevant to the task at hand so new users never feel overwhelmed.',
          },
          {
            title: 'In-product education',
            description:
              'Concise starter examples, micro-guidance and empty-state coaching placed inside real workflows.',
          },
          {
            title: 'Habit-forming experience design',
            description:
              'Structuring recurring utility moments, triggers and value loops that encourage voluntary repeat use.',
          },
          {
            title: 'Human-centred AI interactions',
            description:
              'Source transparency, confidence cues and safe undo paths earning calibrated trust across teams.',
          },
        ],
      },
      {
        number: '03',
        title: 'ENABLEMENT & TRANSFORMATION',
        description:
          'Role-based experience journeys, adoption playbooks and measurement frameworks turn isolated usage into lasting organisational habit.',
        media: {
          type: 'video',
          src: 'Adoption%20tile.mp4',
          objectFit: 'contain',
          objectPosition: 'center center',
          alt: 'Product Adoption Enablement and Transformation showcase',
        },
        items: [
          {
            title: 'Adoption playbooks',
            description:
              'Structured guidance equips internal champions and product leaders to drive sustained adoption across teams.',
          },
          {
            title: 'Role-based experience journeys',
            description:
              'Tailoring onboarding and workflow visibility for frontline contributors, managers and executives alike.',
          },
          {
            title: 'Enterprise rollout experience design',
            description:
              'Designing smoother pilot-to-org transitions so teams adopt new systems without productivity dips.',
          },
          {
            title: 'Change and communication experiences',
            description:
              'In-product announcements, launch framing and clear mental models aligning teams during transition.',
          },
          {
            title: 'Adoption measurement frameworks',
            description:
              'Defining meaningful behaviour signals—time to first value, repeat workflow depth and sustained fluency.',
          },
          {
            title: 'Continuous experience improvement',
            description:
              'Iterative UX refinement post-rollout ensuring newly introduced capabilities stick across releases.',
          },
        ],
      },
    ],
    galleryHeading: 'From shipped feature to lasting workplace habit.',
    gallerySubtitle:
      'Connecting behavioural insight, AI clarity and measurable product adoption.',
    galleryMedia: [
      {
        type: 'video',
        src: 'https://stream.mux.com/W4T9295txn00g9wEhRHo4YhBL100qAivAj/high.mp4',
        alt: 'Product Adoption showcase 1',
      },
      {
        type: 'video',
        src: 'https://stream.mux.com/WSPrDoiKw5fFWjwTLU7O4IF1YvYhd5mP/high.mp4',
        alt: 'Product Adoption showcase 2',
      },
    ],
    industriesHeadingWhite: 'Product adoption designed for',
    industriesHeadingMuted: 'complex SaaS, enterprise & AI organisations.',
    industriesDescription:
      'Explore selected founder case studies and dive deeper into the ADOPT framework.',
    industries: [
      'wearables',
      'enterprise-saas',
      'travel',
      'retail',
      'mobility',
      'spatial',
      'robotics',
      'healthcare',
      'entertainment',
      'sports',
      'financial-services',
      'consumer-products',
    ],
    relevantWorkSlugs: [
      'driving-copilot-adoption',
      'ai-powered-helpdesk',
      'notification-experience-design',
      'viva-engage-communities',
    ],
    impactCtaHref: '/ai-adoption/',
    impactCtaLabel: 'Explore ADOPT Methodology',
    quote: SERVICES_STUDIO_QUOTE,
    faqs: [
      {
        question: 'Is Product Adoption only for AI products?',
        answer: [
          {
            text: 'No. While AI introduces acute trust and confidence hurdles, Product Adoption applies to any SaaS platform, enterprise workflow, or consumer software experiencing onboarding drop-off, low feature engagement, or rollout resistance.',
          },
        ],
      },
      {
        question: 'How does AuraLab’s ADOPT framework work inside an engagement?',
        answer: [
          {
            text: 'ADOPT evaluates five behavioral stages—Aware, Desire, Open, Proficient, and Transform—so we can isolate exactly why users stall and redesign onboarding, guidance, and workflow UX around real motivation. Explore more on our ',
          },
          { text: 'AI Adoption page', href: '/ai-adoption/', internal: true },
          { text: '.' },
        ],
      },
      {
        question: 'When should a team bring AuraLab in for Product Adoption?',
        answer: [
          {
            text: 'Common triggers include launching AI features that teams hesitate to trust, self-serve sign-ups churning before reaching first value, or enterprise customers reverting to manual workarounds after rollout.',
          },
        ],
      },
      {
        question: 'Does Product Adoption pair with core Digital Products UX work?',
        answer: [
          { text: 'Yes—many clients pair ' },
          { text: 'Digital Products', href: '/services/digital-products/', internal: true },
          {
            text: ' with Product Adoption so the interface architecture and activation flows ship together.',
          },
        ],
      },
    ],
  },

  'digital-marketing': {
    slug: 'digital-marketing',
    route: '/services/digital-marketing/',
    title: 'Digital Marketing',
    heroSummary:
      'Create digital experiences that attract, engage and convert—uniting design-led strategy, marketing websites, launch storytelling and conversion UX.',
    heroMedia: {
      type: 'video',
      src: 'Service%204.mp4',
      alt: 'Digital Marketing hero showcase',
    },
    introWhite: 'Create digital experiences',
    introMuted: 'that attract, engage and convert.',
    introMiniMedia: {
      type: 'video',
      src: 'https://stream.mux.com/4701UEYHetL02KvKozAU93qRFtsAC701n00t/medium.mp4',
      alt: 'Digital Marketing motion preview',
    },
    introFeatureMedia: {
      type: 'video',
      src: 'https://stream.mux.com/5P9cCnFJPeI4eqTob9Asqxk7MkxGkNMn/high.mp4',
      alt: 'Digital Marketing flagship experience video',
    },
    whatWeDoHeading:
      'AuraLab helps brands communicate their value through strategic digital experiences, compelling content and conversion-focused design.',
    whatWeDoBody:
      'Strong technology fails to build momentum when websites and launch campaigns obscure value. We unite digital presence strategy, marketing site architecture, creative storytelling and funnel optimisation without agency media-buying overhead.',
    problemsSolved: [
      'Technology products whose website and messaging bury clear buyer value under jargon',
      'Flagship launches needing coherent landing systems, campaign microsites and motion content',
      'High-intent traffic dropping off on pricing or consultation pages due to UX friction',
    ],
    deliverables: [
      'Digital presence, content and go-to-market experience strategy',
      'Marketing website, landing-page, campaign microsite and creative campaign design',
      'Funnel UX diagnostics, messaging hierarchy improvements and A/B test variants',
    ],
    engagementNote:
      'AuraLab emphasises design-led digital marketing, storytelling and conversion UX—we do not operate paid media buying or ad-ops execution.',
    whatWeDoPhases: [
      {
        number: '01',
        title: 'DIGITAL STRATEGY & POSITIONING',
        description:
          'Channel understanding, campaign planning and website strategy align your go-to-market story with what buyers actually need to see first.',
        media: {
          type: 'video',
          src: 'Social%20tile.mp4',
          objectFit: 'cover',
          objectPosition: 'center center',
          alt: 'Digital Marketing Strategy and Positioning showcase',
        },
        items: [
          {
            title: 'Digital presence strategy',
            description:
              'Coordinating flagship web, product proof and narrative surfaces into one credible digital ecosystem.',
          },
          {
            title: 'Audience and channel understanding',
            description:
              'Calibrating proof depth and visual tone for founders, technical evaluators and enterprise buyers.',
          },
          {
            title: 'Digital campaign strategy',
            description:
              'Architecting cohesive launch stories spanning campaign destinations, launch decks and social assets.',
          },
          {
            title: 'Website and landing-page strategy',
            description:
              'Structuring information flow from hero proposition through capability proof and consultation conversion.',
          },
          {
            title: 'Content and communication planning',
            description:
              'Organising messaging themes and narrative cadence around genuine product outcomes.',
          },
          {
            title: 'Go-to-market experience planning',
            description:
              'Connecting acquisition promises smoothly to first-time product onboarding.',
          },
        ],
      },
      {
        number: '02',
        title: 'DIGITAL EXPERIENCES & CONTENT',
        description:
          'We design marketing websites, landing pages, campaign microsites, motion assets and launch storytelling built for clarity and brand recall.',
        media: {
          type: 'video',
          src: 'Social%20tile.mp4',
          objectFit: 'cover',
          objectPosition: 'center center',
          alt: 'Digital Marketing Experiences and Content showcase',
        },
        items: [
          {
            title: 'Marketing website design',
            description:
              'High-craft flagship websites built for clear positioning, visual distinction and decisive inquiry flow.',
          },
          {
            title: 'Landing-page design',
            description:
              'Modular, high-clarity destination pages tailored for launches, solutions and pricing.',
          },
          {
            title: 'Campaign microsites',
            description:
              'Focused editorial or interactive web destinations created for milestone announcements and initiatives.',
          },
          {
            title: 'Digital storytelling',
            description:
              'Narrative rhythm pairing concise typography with visual product demonstrations.',
          },
          {
            title: 'Creative campaign concepts',
            description:
              'Distinctive creative angles helping technology launches stand out cleanly without category clichés.',
          },
          {
            title: 'Social and digital creative direction',
            description:
              'Cohesive social announcement templates and executive thought-leadership asset systems.',
          },
          {
            title: 'Motion and promotional content',
            description:
              'Short-form product teasers, UI reveal sequences and kinetic brand visuals boosting engagement.',
          },
        ],
      },
      {
        number: '03',
        title: 'GROWTH & CONVERSION',
        description:
          'Conversion-focused UX, funnel audits, messaging hierarchy and analytics-informed refinement continuously turn attention into qualified inquiries.',
        media: {
          type: 'video',
          src: 'Social%20tile.mp4',
          objectFit: 'cover',
          objectPosition: 'center center',
          alt: 'Digital Marketing Growth and Conversion showcase',
        },
        items: [
          {
            title: 'Conversion-focused UX',
            description:
              'Friction-free pricing clarity, inquiry paths and proof placement structured around real buyer questions.',
          },
          {
            title: 'Landing-page optimisation',
            description:
              'Refining headline contrast, social attribution and layout pacing to reduce bounce on key campaigns.',
          },
          {
            title: 'Funnel experience analysis',
            description:
              'End-to-end UX review from initial visit through consultation request.',
          },
          {
            title: 'Content hierarchy and messaging optimisation',
            description:
              'Eliminating filler copy so critical commercial value lands in seconds.',
          },
          {
            title: 'A/B testing design support',
            description:
              'Hypothesis-driven design variants enabling product marketing teams to test positioning cleanly.',
          },
          {
            title: 'Analytics-informed experience improvement',
            description:
              'Turning observed scroll behaviour and conversion friction into focused visual upgrades.',
          },
        ],
      },
    ],
    galleryHeading: 'Digital destinations built to turn attention into pipeline.',
    gallerySubtitle:
      'Design-led websites, product storytelling and campaign visuals built for modern technology companies.',
    galleryMedia: [
      {
        type: 'video',
        src: 'https://stream.mux.com/k1JWFRW7FkzMWLhVgFo0102O566nPVkGkL/high.mp4',
        alt: 'Digital Marketing showcase 1',
      },
      {
        type: 'video',
        src: 'https://stream.mux.com/KupF5cQ8nsfzH5I6Py7cWzJf3H25D02kN/high.mp4',
        alt: 'Digital Marketing showcase 2',
      },
    ],
    industriesHeadingWhite: 'Growth experiences designed for',
    industriesHeadingMuted: 'modern technology brands across markets.',
    industriesDescription:
      'Review our engagement options or discuss an upcoming website and launch sprint.',
    industries: [
      'enterprise-saas',
      'venture' in ALL_INDUSTRIES ? 'venture' : 'consumer-products',
      'financial-services',
      'retail',
      'travel',
      'healthcare',
      'mobility',
      'spatial',
      'robotics',
      'wearables',
      'sports',
      'entertainment',
    ],
    relevantWorkSlugs: ['communication-plans', 'driving-copilot-adoption', 'ai-powered-helpdesk'],
    impactCtaHref: '/pricing/',
    impactCtaLabel: 'Pricing & Scopes',
    quote: SERVICES_STUDIO_QUOTE,
    faqs: [
      {
        question: 'Does AuraLab run paid ad campaigns or manage media buying?',
        answer: [
          {
            text: 'No. We focus strictly on design-led Digital Marketing—launch narrative positioning, high-converting websites and landing experiences, campaign visuals, sales enablement design, and CRO UX. We collaborate smoothly with your internal growth marketers or media-buying partner.',
          },
        ],
      },
      {
        question: 'How does Digital Marketing align with Branding and Product Adoption?',
        answer: [
          { text: 'When ' },
          { text: 'Branding Experiences', href: '/services/branding-experiences/', internal: true },
          { text: ' defines your narrative and ' },
          { text: 'Product Adoption', href: '/services/product-adoption/', internal: true },
          {
            text: ' designs first-use value, Digital Marketing ensures your flagship website attracts the exact buyer your onboarding serves best.',
          },
        ],
      },
      {
        question: 'Can we engage AuraLab for a homepage, solution page, or pricing redesign sprint?',
        answer: [
          {
            text: 'Yes. Focused conversion sprints targeting positioning clarity, product walkthrough visuals, and pricing UX are among our highest-leverage engagements.',
          },
        ],
      },
      {
        question: 'How do we discuss timeline and pricing for a launch project?',
        answer: [
          { text: 'Visit our ' },
          { text: 'Pricing page', href: '/pricing/', internal: true },
          { text: ' or book a 30-minute call directly via the ' },
          { text: 'Contact page', href: '/contact/', internal: true },
          { text: '.' },
        ],
      },
    ],
  },
};
