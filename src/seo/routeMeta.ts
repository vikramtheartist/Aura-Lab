import { FOUNDER_WORKS } from '../data/founderWorksData';

const SERVICE_CATEGORY_SEO_META: Record<
  'digital-products' | 'branding-experiences' | 'product-adoption' | 'digital-marketing',
  { title: string; route: string; summary: string; serviceType: string }
> = {
  'digital-products': {
    title: 'Digital Products',
    route: '/services/digital-products/',
    summary:
      'From early ideas to exceptional digital products—defining, designing and improving SaaS, enterprise and AI experiences alongside your engineering team.',
    serviceType:
      'STRATEGY & RESEARCH, PRODUCT DESIGN, DESIGN SYSTEMS & HANDOFF, LAUNCH & CONTINUOUS IMPROVEMENT',
  },
  'branding-experiences': {
    title: 'Branding Experiences',
    route: '/services/branding-experiences/',
    summary:
      'Build distinctive brands people recognise, remember and trust—uniting strategic brand positioning with visual, verbal, motion and brand tooling systems.',
    serviceType:
      'BRAND STRATEGY AND ARCHITECTURE, VISUAL AND VERBAL IDENTITY SYSTEMS, MOTION AND SONIC EXPRESSION, BRAND OPS AND TOOLING',
  },
  'product-adoption': {
    title: 'Product Adoption',
    route: '/services/product-adoption/',
    summary:
      'Turn product capability into everyday value—making digital products and AI workflows easier to understand, trust, use and adopt.',
    serviceType:
      'ADOPTION STRATEGY & DIAGNOSTICS, ADOPTION EXPERIENCE DESIGN, ENABLEMENT & TRANSFORMATION',
  },
  'digital-marketing': {
    title: 'Digital Marketing',
    route: '/services/digital-marketing/',
    summary:
      'Create digital experiences that attract, engage and convert—uniting design-led strategy, marketing websites, launch storytelling and conversion UX.',
    serviceType:
      'DIGITAL STRATEGY & POSITIONING, DIGITAL EXPERIENCES & CONTENT, GROWTH & CONVERSION',
  },
};

export const SITE_URL = 'https://auralab.design';
export const SITE_NAME = 'AuraLab.Design';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/hero-poster.jpg`;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'profile';
  robots?: string;
  breadcrumbs?: BreadcrumbCrumb[];
  faqs?: FaqItem[];
  schemas?: Record<string, unknown>[];
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What does AuraLab.Design specialise in?',
    answer:
      'AuraLab.Design is a founder-led Product Design and AI Innovation Studio partnering across four core areas: Digital Products, Branding Experiences, Product Adoption and design-led Digital Marketing.',
  },
  {
    question: 'What types of companies do you work with?',
    answer:
      'We work primarily with early-stage to Series B SaaS and AI founders, product leaders modernising enterprise workflows, fintech and proptech teams handling complex interfaces, and ambitious brands preparing flagship launches.',
  },
  {
    question: 'Does AuraLab offer software development?',
    answer:
      'No. AuraLab focuses exclusively on product strategy, UX/UI design, brand systems, adoption design and conversion UX. Engineering implementation is performed by your internal team or development partner alongside clear design handoff and QA.',
  },
  {
    question: 'How does the Product Adoption service work?',
    answer:
      'Product Adoption connects UX design with behavioural insight and adoption diagnostics to close the gap between shipped features and daily use—reducing friction in onboarding, copilot interactions and enterprise rollouts.',
  },
  {
    question: 'What is the ADOPT framework?',
    answer:
      'ADOPT (Aware, Desire, Open, Proficient, Transform) is AuraLab’s five-stage behavioural lens used selectively when adoption, calibrated AI trust or workflow behaviour change is a central challenge.',
  },
  {
    question: 'How can a company engage with AuraLab?',
    answer:
      'Companies can engage through Focused Sprints (Diagnostics, Strategy, AI UX Prototypes), ongoing Design Partnerships (Fractional Leadership or Embedded Execution), or Enterprise Transformation Engagements, with final pricing set by scope.',
  },
  {
    question: 'Where does AuraLab work with clients?',
    answer:
      'AuraLab collaborates directly with founders and product leaders in Dubai and the UAE, as well as across the GCC, UK, Europe and international teams worldwide.',
  },
];

export const PRODUCT_DESIGN_FAQS: FaqItem[] = [
  {
    question: 'What is included in a digital product design engagement?',
    answer:
      'Depending on your stage, engagements include product discovery, UX research synthesis, information architecture, user flows, end-to-end UX/UI design, scalable design systems in Figma, interactive prototypes, and developer-ready handoff specifications.',
  },
  {
    question: 'Do you redesign existing SaaS and enterprise products as well as new builds?',
    answer:
      'Yes. We work both on zero-to-one product direction for new ventures and on modernizing complex SaaS or enterprise workflows where usability friction, fragmented dashboards, or low activation hold back growth.',
  },
  {
    question: 'How fast do we see tangible product deliverables?',
    answer:
      'Diagnostic assessments typically pinpoint priority UX opportunities within 1–2 weeks, while focused Strategy or Prototype Sprints produce validated flows and interactive prototypes on tight weekly milestones aligned directly with your engineering team.',
  },
];

export const AI_PRODUCT_DESIGN_FAQS: FaqItem[] = [
  {
    question: 'How is AI product UX different from traditional software UI design?',
    answer:
      'Traditional software follows deterministic rules, whereas AI systems are probabilistic. AI UX requires clear intent framing, contextual scaffolding instead of blank prompts, calibrated confidence cues, transparent source traceability, and safe human-in-the-loop controls.',
  },
  {
    question: 'Can you design copilot and agentic AI workflows inside existing enterprise tools?',
    answer:
      'Yes. Rather than forcing users into disconnected sidebars, we map existing team rhythms and design inline copilots, multi-step agentic approvals, and exception-handling patterns that feel natural in everyday work.',
  },
  {
    question: 'Do you validate AI interfaces with prototypes before engineering?',
    answer:
      'Yes. Our AI Product UX & Prototype Sprint designs realistic interaction flows and interactive prototypes so teams can test comprehension, trust, and edge cases before investing heavy engineering cycles.',
  },
];

export const AI_ADOPTION_FAQS: FaqItem[] = [
  {
    question: 'Why do enterprise AI launches often stall after initial excitement?',
    answer:
      'Most AI rollouts fail on human behaviour rather than model capability. Common friction points include unclear everyday value, intimidating blank-canvas prompts, uncalibrated trust in outputs, and workflows disconnected from users’ real tools.',
  },
  {
    question: 'How does the ADOPT framework connect to AuraLab’s design services?',
    answer:
      'ADOPT (Aware → Desire → Open → Proficient → Transform) guides how we diagnose adoption friction and shape product interventions. It complements our Product Strategy, AI Product UX, Enterprise Transformation, and Design Leadership services.',
  },
];

export const DUBAI_FAQS: FaqItem[] = [
  {
    question: 'How does AuraLab.Design collaborate with clients in Dubai and the UAE?',
    answer:
      'AuraLab.Design operates as an international founder-led studio aligned closely with Gulf Standard Time (GST, UTC+4). Clients in Dubai, Abu Dhabi, and across the GCC work directly with founder Vikram through live discovery workshops, asynchronous design sprints, and collaborative Figma reviews.',
  },
  {
    question: 'Are project scopes and pricing available in AED for UAE businesses?',
    answer:
      'Yes. Our core engagement models—from Product & AI Experience Diagnostics (AED 8,000–15,000) to Sprints and Fractional Product Design Leadership—are transparently outlined in UAE Dirhams (AED) alongside custom enterprise scopes.',
  },
  {
    question: 'Does AuraLab.Design claim a local physical office in Dubai?',
    answer:
      'AuraLab.Design operates as a dedicated international studio serving Dubai, UAE, GCC, UK, European, and Indian teams remotely and on-engagement without maintaining unnecessary local agency overhead—giving clients direct access to senior founder-level expertise.',
  },
];

export const PRICING_FAQS: FaqItem[] = [
  {
    question: 'How do I choose between a Diagnostic, a Sprint, and a Design Partnership?',
    answer:
      'Start with a Diagnostic when you need rapid clarity on usability or AI adoption friction. Choose a Strategy, AI Prototype or Transformation Sprint when you have a clear milestone to define and design. Opt for Fractional Leadership or an Embedded Product Design Partnership for continuous senior collaboration alongside your team.',
  },
  {
    question: 'Are the listed prices fixed or dependent on scope?',
    answer:
      'Listed USD and AED figures are indicative starting ranges for standard sprint scopes. Final pricing always depends on product complexity, number of workflows, timeline and the level of ongoing founder collaboration required.',
  },
];

const ORGANIZATION_SCHEMA = {
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: ['AuraLab Design', 'AuraLab'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/Logo/AuraLab%20NeonWhite.svg`,
  image: DEFAULT_OG_IMAGE,
  description:
    'AuraLab.Design is a founder-led Product Design & AI Innovation Studio helping ambitious companies make complex technology clear, useful and adopted across Digital Products, Branding Experiences, Product Adoption and Digital Marketing.',
  slogan: 'Make complex technology clear, useful and adopted.',
  founder: {
    '@id': `${SITE_URL}/#founder`,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'New Business & Consultations',
    url: `${SITE_URL}/contact/`,
    email: 'vikramtheartist@gmail.com',
    availableLanguage: ['English'],
  },
  sameAs: ['https://www.linkedin.com/in/vikramtheartist'],
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Place', name: 'GCC and Middle East' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Place', name: 'Europe' },
    { '@type': 'Place', name: 'Worldwide' },
  ],
  knowsAbout: [
    'Product Design Studio',
    'AI Product Design',
    'Enterprise UX Design',
    'Product Adoption Strategy',
    'Brand Strategy and Identity',
    'Digital Experience Design',
    'Design Systems',
    'Product Strategy',
  ],
};

const FOUNDER_PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#founder`,
  name: 'Vikram',
  jobTitle: 'Founder & Principal Product Designer',
  url: `${SITE_URL}/about/`,
  image: `${SITE_URL}/IMG/Vikram.png`,
  sameAs: ['https://www.linkedin.com/in/vikramtheartist'],
  worksFor: { '@id': `${SITE_URL}/#organization` },
  description:
    'Founder of AuraLab.Design with 18+ years of product design and leadership experience across Microsoft, Google, McKinsey & Company, and Oracle.',
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description:
    'Founder-led Product Design & AI Innovation Studio specializing in digital products, AI experiences, and enterprise workflows.',
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en',
};

export function normalizeCanonicalPath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function canonicalUrlFor(path: string): string {
  const norm = normalizeCanonicalPath(path);
  return norm === '/' ? `${SITE_URL}/` : `${SITE_URL}${norm}`;
}

function buildBreadcrumbSchema(crumbs: BreadcrumbCrumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: canonicalUrlFor(crumb.path),
    })),
  };
}

function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildJsonLdGraph(meta: RouteSeoMeta): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    ORGANIZATION_SCHEMA,
    FOUNDER_PERSON_SCHEMA,
    WEBSITE_SCHEMA,
    {
      '@type': meta.canonicalPath === '/about/' ? 'AboutPage' : meta.canonicalPath === '/contact/' ? 'ContactPage' : 'WebPage',
      '@id': `${canonicalUrlFor(meta.canonicalPath)}#webpage`,
      url: canonicalUrlFor(meta.canonicalPath),
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
  ];

  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(meta.breadcrumbs));
  }

  if (meta.faqs && meta.faqs.length > 0) {
    graph.push(buildFaqSchema(meta.faqs));
  }

  if (meta.schemas && meta.schemas.length > 0) {
    graph.push(...meta.schemas);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const norm = normalizeCanonicalPath(pathname);

  if (norm === '/') {
    return {
      title: 'AuraLab.Design | Founder-Led Product Design & AI Innovation Studio',
      description:
        'Make complex technology clear, useful and adopted. AuraLab.Design shapes digital products, distinctive brands, product adoption and design-led digital experiences in Dubai, the UAE and worldwide.',
      canonicalPath: '/',
      ogType: 'website',
      faqs: HOME_FAQS,
    };
  }

  if (norm === '/services/') {
    return {
      title: 'Services — Digital Products, Branding, Product Adoption & Digital Marketing | AuraLab.Design',
      description:
        'Explore AuraLab.Design’s four studio pillars: Digital Products, Branding Experiences, Product Adoption (ADOPT framework) and design-led Digital Marketing.',
      canonicalPath: '/services/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
      ],
      schemas: [
        {
          '@type': 'Service',
          serviceType: 'Digital Products, Branding Experiences, Product Adoption & Digital Marketing',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: ['Dubai', 'United Arab Emirates', 'GCC', 'United Kingdom', 'Europe', 'India', 'Worldwide'],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'AuraLab.Design Practice Areas',
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Products', url: canonicalUrlFor('/services/digital-products/') } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Branding Experiences', url: canonicalUrlFor('/services/branding-experiences/') } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product Adoption', url: canonicalUrlFor('/services/product-adoption/') } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Marketing', url: canonicalUrlFor('/services/digital-marketing/') } },
            ],
          },
        },
      ],
    };
  }

  if (
    norm === '/services/digital-products/' ||
    norm === '/services/branding-experiences/' ||
    norm === '/services/product-adoption/' ||
    norm === '/services/digital-marketing/'
  ) {
    const slug = norm
      .replace(/^\/services\//, '')
      .replace(/\/$/, '') as keyof typeof SERVICE_CATEGORY_SEO_META;
    const detail = SERVICE_CATEGORY_SEO_META[slug];
    return {
      title: `${detail.title} | Services | AuraLab.Design`,
      description: detail.summary,
      canonicalPath: detail.route,
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: detail.title, path: detail.route },
      ],
      schemas: [
        {
          '@type': 'Service',
          name: detail.title,
          serviceType: detail.serviceType,
          provider: { '@id': `${SITE_URL}/#organization` },
          url: canonicalUrlFor(detail.route),
          areaServed: ['Dubai', 'United Arab Emirates', 'GCC', 'United Kingdom', 'Europe', 'India', 'Worldwide'],
          description: detail.summary,
        },
      ],
    };
  }

  if (norm === '/services/product-design/') {
    return {
      title: 'Digital Product Design Studio — UX/UI, SaaS & Enterprise UX | AuraLab.Design',
      description:
        'Partner with AuraLab.Design for digital product design, UX/UI design, product strategy, UX research, SaaS and enterprise product design, design systems, and validated prototypes.',
      canonicalPath: '/services/product-design/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'Product Design', path: '/services/product-design/' },
      ],
      faqs: PRODUCT_DESIGN_FAQS,
      schemas: [
        {
          '@type': 'Service',
          name: 'Digital Product Design & UX/UI Consultancy',
          serviceType: 'Digital Product Design, UX Research, Design Systems & Product Strategy',
          provider: { '@id': `${SITE_URL}/#organization` },
          url: canonicalUrlFor('/services/product-design/'),
          areaServed: ['Dubai', 'United Arab Emirates', 'GCC', 'United Kingdom', 'Europe', 'India', 'Worldwide'],
          description:
            'End-to-end product design studio services covering product strategy, UX research, SaaS and enterprise product UX/UI, design systems, prototyping, and usability validation.',
        },
      ],
    };
  }

  if (norm === '/services/ai-product-design/') {
    return {
      title: 'AI Product Design & AI UX Agency — Copilot & Agentic UX | AuraLab.Design',
      description:
        'Human-centred AI product design studio creating intuitive AI interfaces, copilot UX, agentic AI workflows, and trust-calibrated AI experiences built for real-world adoption.',
      canonicalPath: '/services/ai-product-design/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: 'AI Product Design', path: '/services/ai-product-design/' },
      ],
      faqs: AI_PRODUCT_DESIGN_FAQS,
      schemas: [
        {
          '@type': 'Service',
          name: 'AI Product Design & Human-Centered AI UX',
          serviceType: 'AI UX Design, Copilot Experience Design, Agentic AI Workflows',
          provider: { '@id': `${SITE_URL}/#organization` },
          url: canonicalUrlFor('/services/ai-product-design/'),
          areaServed: ['Dubai', 'United Arab Emirates', 'GCC', 'United Kingdom', 'Europe', 'India', 'Worldwide'],
          description:
            'Specialized AI product design covering human-AI interaction, copilot UX, agentic workflow architecture, transparency mechanisms, and interactive AI prototyping.',
        },
      ],
    };
  }

  if (norm === '/ai-adoption/') {
    return {
      title: 'AI Adoption by Design — ADOPT Framework | AuraLab.Design',
      description:
        'Close the gap between AI capability and everyday team behaviour with AuraLab.Design’s AI Adoption by Design methodology and the behavioural ADOPT framework: Aware, Desire, Open, Proficient, Transform.',
      canonicalPath: '/ai-adoption/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'AI Adoption by Design', path: '/ai-adoption/' },
      ],
      faqs: AI_ADOPTION_FAQS,
      schemas: [
        {
          '@type': 'Service',
          name: 'AI Adoption by Design',
          serviceType: 'AI Adoption Strategy & Behavioral Experience Design',
          provider: { '@id': `${SITE_URL}/#organization` },
          url: canonicalUrlFor('/ai-adoption/'),
          description:
            'Diagnose AI adoption friction and build user trust, guided onboarding, and repeatable daily habits using the ADOPT framework.',
        },
      ],
    };
  }

  if (norm === '/locations/dubai/') {
    return {
      title: 'Product Design Agency & AI UX Studio for Dubai & UAE | AuraLab.Design',
      description:
        'International founder-led product design and AI UX consultancy partnering with startups, scale-ups, and enterprises across Dubai, Abu Dhabi, the UAE, and GCC on digital products and AI adoption.',
      canonicalPath: '/locations/dubai/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Dubai & UAE', path: '/locations/dubai/' },
      ],
      faqs: DUBAI_FAQS,
      schemas: [
        {
          '@type': 'Service',
          name: 'Product Design & AI Innovation Studio — Dubai, UAE & GCC',
          serviceType: 'Product Design Consultancy, AI UX Design & Enterprise Digital Transformation',
          provider: { '@id': `${SITE_URL}/#organization` },
          url: canonicalUrlFor('/locations/dubai/'),
          areaServed: [
            { '@type': 'City', name: 'Dubai' },
            { '@type': 'City', name: 'Abu Dhabi' },
            { '@type': 'Country', name: 'United Arab Emirates' },
            { '@type': 'Place', name: 'GCC and Middle East' },
          ],
          description:
            'International founder-led product design and AI experience studio serving Dubai, UAE, and GCC teams in Gulf Standard Time with diagnostics, sprints, and fractional leadership.',
        },
      ],
    };
  }

  if (norm === '/about/') {
    return {
      title: 'About Vikram & AuraLab.Design — Founder-Led Product Design Studio',
      description:
        'AuraLab.Design is led by founder Vikram, drawing on 18+ years of product design and leadership across Microsoft, Google, McKinsey & Company, and Oracle for clients in the UAE, Europe, India, and worldwide.',
      canonicalPath: '/about/',
      ogType: 'profile',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about/' },
      ],
    };
  }

  if (norm === '/works/') {
    return {
      title: 'Selected Work & Founder Case Studies | AuraLab.Design',
      description:
        'Explore selected enterprise AI, product design and UX case studies from AuraLab founder Vikram’s experience at Microsoft, Google and McKinsey & Company.',
      canonicalPath: '/works/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Works', path: '/works/' },
      ],
      schemas: [
        {
          '@type': 'CollectionPage',
          name: 'Selected Founder Work & Case Studies',
          url: canonicalUrlFor('/works/'),
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: FOUNDER_WORKS.map((w, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: w.title,
              url: canonicalUrlFor(`/works/${w.slug}/`),
            })),
          },
        },
      ],
    };
  }

  if (norm.startsWith('/works/')) {
    const slug = norm.replace(/^\/works\//, '').replace(/\/$/, '');
    const work = FOUNDER_WORKS.find((w) => w.slug === slug);
    if (work) {
      return {
        title: `${work.title} (${work.organisation}) — Case Study | AuraLab.Design`,
        description: `${work.summary} (${work.attributionLine}).`,
        canonicalPath: `/works/${work.slug}/`,
        ogType: 'article',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Works', path: '/works/' },
          { name: work.title, path: `/works/${work.slug}/` },
        ],
        schemas: [
          {
            '@type': 'CreativeWork',
            name: work.title,
            headline: work.title,
            description: work.summary,
            about: work.category,
            author: { '@id': `${SITE_URL}/#founder` },
            url: canonicalUrlFor(`/works/${work.slug}/`),
          },
        ],
      };
    }
  }

  if (norm === '/pricing/') {
    return {
      title: 'Pricing & Engagement Scopes | AuraLab.Design',
      description:
        'Transparent USD and AED engagement options across Product & AI Diagnostics, Strategy & Prototype Sprints, Enterprise Transformation, Fractional Leadership and Embedded Design Partnerships.',
      canonicalPath: '/pricing/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing/' },
      ],
      faqs: PRICING_FAQS,
    };
  }

  if (norm === '/contact/') {
    return {
      title: "Start a Conversation — Contact AuraLab.Design",
      description:
        'Contact AuraLab.Design to discuss product design, AI UX, enterprise transformation, or AI adoption. Partnering with teams across Dubai, UAE, GCC, UK, Europe, India, and worldwide.',
      canonicalPath: '/contact/',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact/' },
      ],
    };
  }

  // Fallback for unmatched routes / 404
  return {
    title: 'AuraLab.Design | Product Design & AI Innovation Studio',
    description:
      'AuraLab.Design is a founder-led product design and AI innovation studio creating digital products, AI experiences and enterprise workflows.',
    canonicalPath: '/',
    robots: 'noindex, follow',
    ogType: 'website',
  };
}

export const INDEXABLE_CANONICAL_PATHS: string[] = [
  '/',
  '/services/',
  '/services/digital-products/',
  '/services/branding-experiences/',
  '/services/product-adoption/',
  '/services/digital-marketing/',
  '/services/product-design/',
  '/services/ai-product-design/',
  '/ai-adoption/',
  '/locations/dubai/',
  '/about/',
  '/works/',
  ...FOUNDER_WORKS.map((w) => `/works/${w.slug}/`),
  '/pricing/',
  '/contact/',
];
