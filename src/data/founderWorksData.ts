import { assetUrl } from '../utils/assetUrl';

export type WorkCategory =
  | 'AI Adoption & Behaviour Change'
  | 'Enterprise AI & Copilots'
  | 'Data, Security & Complex Systems'
  | 'Collaboration & Communication'
  | 'Product Strategy & Experience Design';

export const WORK_CATEGORIES: Array<'All' | WorkCategory> = [
  'All',
  'AI Adoption & Behaviour Change',
  'Enterprise AI & Copilots',
  'Data, Security & Complex Systems',
  'Collaboration & Communication',
  'Product Strategy & Experience Design',
];

export interface ResponsiveWorkMedia {
  avifSrcSet: string;
  webpSrcSet: string;
  src: string;
  width: number;
  height: number;
}

export interface FounderWorkItem {
  slug: string;
  number: string;
  title: string;
  category: WorkCategory;
  organisation: string;
  attributionLine: string;
  summary: string;
  image?: string;
  fallbackImage?: string;
  media?: ResponsiveWorkMedia;
  customVisual?: 'communication-plans';
  featured?: boolean;
  confidentialityNote?: string;
  externalLinks?: Array<{ label: string; url: string }>;
  caseStudy: {
    overview: string;
    context: string;
    challenge: string;
    role: string;
    approach: string;
    keyDecisions: string[];
    outcome: string;
    auraLabConnection: string;
  };
}

export const FOUNDER_WORKS: FounderWorkItem[] = [
  {
    slug: 'driving-copilot-adoption',
    number: '01',
    title: 'Driving Copilot Adoption',
    category: 'AI Adoption & Behaviour Change',
    organisation: 'Microsoft',
    attributionLine: 'FOUNDER EXPERIENCE · MICROSOFT',
    summary:
      'Built the ADOPT playbook, applied it to scale Copilot adoption across enterprise workflows, and evolved it into AdoptIQ.ai—an AI-powered adoption engine.',
    image: assetUrl('IMG/Adopt_Thumb.webp'),
    fallbackImage: assetUrl('IMG/Adopt_Thumb.webp'),
    media: {
      avifSrcSet: `${assetUrl('IMG/Adopt_Thumb-480.avif')} 480w, ${assetUrl('IMG/Adopt_Thumb-800.avif')} 800w, ${assetUrl('IMG/Adopt_Thumb-1087.avif')} 1087w`,
      webpSrcSet: `${assetUrl('IMG/Adopt_Thumb-480.webp')} 480w, ${assetUrl('IMG/Adopt_Thumb-800.webp')} 800w, ${assetUrl('IMG/Adopt_Thumb-1087.webp')} 1087w`,
      src: assetUrl('IMG/Adopt_Thumb.webp'),
      width: 1087,
      height: 1067,
    },
    featured: true,
    externalLinks: [
      { label: 'AdoptIQ.ai', url: 'https://adoptiqai.vercel.app/' },
    ],
    caseStudy: {
      overview:
        'A human-centred adoption framework and product experience effort created to move enterprise teams from initial Copilot availability to confident, repeated everyday usage.',
      context:
        'Undertaken during my time at Microsoft while working at the intersection of enterprise collaboration, AI product experience, and behavioural change.',
      challenge:
        'Shipping powerful AI capabilities did not automatically translate into changed habits. Teams needed clarity on where Copilot fit into real daily workflows, when to trust its output, and how to build momentum beyond early experimentation.',
      role:
        'Product Designer & Adoption Strategist — shaped the ADOPT framework, mapped behavioural friction across user journeys, and translated adoption principles into repeatable product and playbook experiences.',
      approach:
        'Combined behavioural design, workflow diagnostics, and rapid prototyping to treat AI adoption as a continuous human journey (Discover, Define, Design, Validate, and Embed) rather than a one-time feature launch.',
      keyDecisions: [
        'Framed adoption around real Tuesday-afternoon workflows instead of abstract prompt libraries.',
        'Designed progressive onboarding cues and value-first entry moments to reduce blank-canvas hesitation.',
        'Codified the methodology into the ADOPT playbook and extended the thinking into AdoptIQ.ai.',
      ],
      outcome:
        'Established a structured, repeatable lens for diagnosing adoption barriers and guiding teams from awareness to sustained habit—forming the intellectual foundation behind AuraLab.Design.',
      auraLabConnection:
        'The experience behind this work directly informs how AuraLab helps organisations diagnose why AI stalls and design products people actually adopt.',
    },
  },
  {
    slug: 'data-security',
    number: '02',
    title: 'Data Security',
    category: 'Data, Security & Complex Systems',
    organisation: 'Google',
    attributionLine: 'FOUNDER EXPERIENCE · GOOGLE',
    summary:
      'Led UX design initiatives for Cloud Security and Anthos, clarifying high-stakes security posture, risk visibility, and multi-cloud workflows.',
    image: assetUrl('IMG/Data Security_Card.webp'),
    fallbackImage: assetUrl('IMG/Data Security_Card.webp'),
    media: {
      avifSrcSet: `${assetUrl('IMG/Data%20Security_Card-360.avif')} 360w, ${assetUrl('IMG/Data%20Security_Card-540.avif')} 540w, ${assetUrl('IMG/Data%20Security_Card-728.avif')} 728w`,
      webpSrcSet: `${assetUrl('IMG/Data%20Security_Card-360.webp')} 360w, ${assetUrl('IMG/Data%20Security_Card-540.webp')} 540w, ${assetUrl('IMG/Data%20Security_Card-728.webp')} 728w`,
      src: assetUrl('IMG/Data%20Security_Card.webp'),
      width: 728,
      height: 516,
    },
    externalLinks: [
      { label: 'Data Security Posture Mgmt', url: 'https://datasecurity-vikram.framer.website/' },
    ],
    caseStudy: {
      overview:
        'Product UX leadership for Cloud Security and Anthos workflows, turning dense infrastructure signals and security posture controls into coherent, actionable experiences.',
      context:
        'Undertaken during my time at Google, designing enterprise cloud and security tooling for technical practitioners and security leaders.',
      challenge:
        'Multi-cloud environments generate overwhelming alerts and fragmented policy surfaces, making it difficult for security teams to assess exposure, prioritise risks, and act with confidence.',
      role:
        'Product Designer — partnered across engineering and product management to simplify complex mental models and elevate critical security decisions.',
      approach:
        'Focused on progressive disclosure, risk-oriented information hierarchy, and clear remediation paths so experts could move smoothly from high-level posture to granular inspection.',
      keyDecisions: [
        'Structured posture workflows around clear risk priorities rather than raw infrastructure logs.',
        'Reduced cognitive load across hybrid and multi-cloud policy inspection.',
        'Aligned interaction patterns to support fast, trustworthy operational decisions.',
      ],
      outcome:
        'Delivered clearer, more navigable Cloud Security and Anthos experiences tailored to high-stakes technical workflows.',
      auraLabConnection:
        'The experience behind this work informs how AuraLab brings clarity, trust, and human judgment to complex data and AI systems today.',
    },
  },
  {
    slug: 'communication-plans',
    number: '03',
    title: 'Communication Plans',
    category: 'Collaboration & Communication',
    organisation: 'Microsoft',
    attributionLine: 'FOUNDER EXPERIENCE · MICROSOFT',
    summary:
      'Designed a shared system for communicators, leaders, and delegates to plan, prepare, publish, and measure complex organisational communications across Microsoft 365.',
    customVisual: 'communication-plans',
    caseStudy: {
      overview:
        'An integrated planning and aggregate analytics system enabling enterprise communicators, executive leaders, and delegates to coordinate multi-channel communications and understand real audience reach.',
      context:
        'Undertaken during my time at Microsoft within the Microsoft 365 / Viva Engage collaboration ecosystem.',
      challenge:
        'Organisational communications were fragmented across tools, roles, and channels—leaving communicators without a unified view of planned campaigns, delegate approvals, or aggregate engagement trends.',
      role:
        'Lead Product Designer — defined the end-to-end planning and aggregate analytics experience across desktop workflows.',
      approach:
        'Mapped the real collaboration loop between leaders, delegates, and corporate communicators, uniting campaign preparation with digestible reach, productivity, and sentiment insights.',
      keyDecisions: [
        'Created a shared planning surface bridging drafting, delegate coordination, and publishing.',
        'Translated disparate engagement telemetry into scannable executive cards and trend views.',
        'Designed role-aware views that respect both high-level oversight and operational detail.',
      ],
      outcome:
        'Unified fragmented communication workflows into a cohesive planning and measurement experience across Microsoft 365.',
      auraLabConnection:
        'The experience behind this work informs how AuraLab designs multi-stakeholder enterprise workflows and decision-ready analytics.',
    },
  },
  {
    slug: 'viva-engage-communities',
    number: '04',
    title: 'Viva Engage Communities',
    category: 'Collaboration & Communication',
    organisation: 'Microsoft',
    attributionLine: 'FOUNDER EXPERIENCE · MICROSOFT',
    summary:
      'Reimagined how Communities in Viva Engage help teams achieve local goals, foster deeper connections, and drive meaningful engagement.',
    image: assetUrl('IMG/Communities.webp'),
    fallbackImage: assetUrl('IMG/Communities.webp'),
    media: {
      avifSrcSet: `${assetUrl('IMG/Communities-360.avif')} 360w, ${assetUrl('IMG/Communities-540.avif')} 540w, ${assetUrl('IMG/Communities-728.avif')} 728w`,
      webpSrcSet: `${assetUrl('IMG/Communities-360.webp')} 360w, ${assetUrl('IMG/Communities-540.webp')} 540w, ${assetUrl('IMG/Communities-728.webp')} 728w`,
      src: assetUrl('IMG/Communities.webp'),
      width: 728,
      height: 558,
    },
    caseStudy: {
      overview:
        'A forward-looking exploration of how enterprise communities can evolve from passive announcement feeds into purposeful spaces for shared problem-solving and connection.',
      context:
        'Undertaken during my time at Microsoft while working on Viva Engage community experiences.',
      challenge:
        'Many internal enterprise communities struggle with low participation, unclear purpose, and noise—making it hard for members to discover relevant conversations or collaborate around shared goals.',
      role:
        'Product Designer — explored community mental models, participation loops, and visual systems for collective intelligence.',
      approach:
        'Investigated the spectrum of community tensions—balancing signal vs. noise, local autonomy vs. enterprise scale, and active contribution vs. passive reading.',
      keyDecisions: [
        'Reframed communities around purposeful outcomes and shared local goals.',
        'Designed lightweight participation cues to lower the barrier for first-time contributors.',
        'Explored visual constellation and collective-signal patterns to surface relevant knowledge.',
      ],
      outcome:
        'Produced a cohesive product vision for deeper community connection and higher-signal collaboration.',
      auraLabConnection:
        'The experience behind this work informs how AuraLab designs human-centred collaboration and social adoption loops around new tools.',
    },
  },
  {
    slug: 'ai-powered-helpdesk',
    number: '05',
    title: 'AI-Powered Help Desk Experience',
    category: 'Enterprise AI & Copilots',
    organisation: 'McKinsey & Company',
    attributionLine: 'FOUNDER EXPERIENCE · McKINSEY & COMPANY',
    summary:
      'Redesigned the enterprise help desk experience into a predictive, personalised self-serve journey for resolving everyday technology needs.',
    image: assetUrl('IMG/Helpdesk_Card.webp'),
    fallbackImage: assetUrl('IMG/Helpdesk_Card.webp'),
    media: {
      avifSrcSet: `${assetUrl('IMG/Helpdesk_Card-360.avif')} 360w, ${assetUrl('IMG/Helpdesk_Card-540.avif')} 540w, ${assetUrl('IMG/Helpdesk_Card-728.avif')} 728w`,
      webpSrcSet: `${assetUrl('IMG/Helpdesk_Card-360.webp')} 360w, ${assetUrl('IMG/Helpdesk_Card-540.webp')} 540w, ${assetUrl('IMG/Helpdesk_Card-728.webp')} 728w`,
      src: assetUrl('IMG/Helpdesk_Card.webp'),
      width: 728,
      height: 540,
    },
    externalLinks: [
      {
        label: 'View Help Desk Case Study',
        url: 'https://docs.google.com/presentation/d/e/2PACX-1vQvENFUrPSpj9opoTOxY0pCLjRgFd63Jnu5Ps8BQa4SBmR6Tj_uToYbOo2EoOZS3Dj5kqW2d9gaSXrF/pub?start=false&loop=false&delayms=3000',
      },
    ],
    caseStudy: {
      overview:
        'A predictive, personalised self-service support experience designed to help employees resolve technology issues faster without ticket queues or guesswork.',
      context:
        'Undertaken during my time at McKinsey & Company, reimagining internal enterprise service and support workflows.',
      challenge:
        'Traditional IT help desks force users to search static knowledge bases or wait on manual ticket routing, creating frustration and lost productivity.',
      role:
        'Product Designer — led UX research synthesis, predictive journey mapping, and interface design.',
      approach:
        'Identified recurring support triggers and designed proactive, context-aware recommendations paired with clear self-resolution steps and transparent escalation paths.',
      keyDecisions: [
        'Anticipated likely user issues from context rather than requiring complex search queries.',
        'Guided users through step-by-step self-serve resolution with clear confidence cues.',
        'Preserved seamless human escalation whenever automated paths reached their limit.',
      ],
      outcome:
        'Demonstrated how predictive intelligence and thoughtful UX transform reactive support queues into intuitive self-service.',
      auraLabConnection:
        'The experience behind this work informs how AuraLab designs practical, human-in-the-loop AI assistants for enterprise teams.',
    },
  },
  {
    slug: 'feedback-360',
    number: '06',
    title: 'Feedback 360',
    category: 'Product Strategy & Experience Design',
    organisation: 'McKinsey & Company',
    attributionLine: 'FOUNDER EXPERIENCE · McKINSEY & COMPANY',
    summary:
      'Developed a formal, confidential mechanism for giving and receiving developmental 360-degree feedback with psychological safety and clarity.',
    image: assetUrl('IMG/feedback_Card.webp'),
    fallbackImage: assetUrl('IMG/feedback_Card.webp'),
    media: {
      avifSrcSet: `${assetUrl('IMG/feedback_Card-360.avif')} 360w, ${assetUrl('IMG/feedback_Card-540.avif')} 540w, ${assetUrl('IMG/feedback_Card-728.avif')} 728w`,
      webpSrcSet: `${assetUrl('IMG/feedback_Card-360.webp')} 360w, ${assetUrl('IMG/feedback_Card-540.webp')} 540w, ${assetUrl('IMG/feedback_Card-728.webp')} 728w`,
      src: assetUrl('IMG/feedback_Card.webp'),
      width: 728,
      height: 578,
    },
    confidentialityNote:
      'Sensitive organisational details and internal data remain confidential in accordance with engagement agreements.',
    externalLinks: [
      { label: 'Discovery', url: 'https://www.behance.net/gallery/98921683/Feedback-360' },
      {
        label: 'Design Execution Process',
        url: 'https://www.behance.net/gallery/98947311/Design-Execution-Process',
      },
    ],
    caseStudy: {
      overview:
        'A structured product experience enabling colleagues to exchange candid, developmental feedback confidentially for personal and professional growth.',
      context:
        'Undertaken during my time at McKinsey & Company, focusing on sensitive human-centred workflows and trust-critical product design.',
      challenge:
        'Developmental feedback often breaks down due to ambiguity, fear of attribution, and inconsistent framing—leaving recipients with vague comments rather than actionable growth insights.',
      role:
        'Product Designer — led discovery, behavioural framing, workflow architecture, and interaction execution.',
      approach:
        'Balanced confidentiality safeguards with guided prompts that encourage constructive, growth-oriented reflection without feeling bureaucratic.',
      keyDecisions: [
        'Designed explicit confidentiality boundaries to build trust at every step of submission.',
        'Structured feedback prompts around observable behaviours and actionable growth.',
        'Created a calm, readable synthesis view focused on development rather than judgment.',
      ],
      outcome:
        'Established a clear, trust-first feedback workflow while preserving strict confidentiality requirements.',
      auraLabConnection:
        'The experience behind this work informs how AuraLab designs trust-sensitive human workflows where psychological safety determines adoption.',
    },
  },
  {
    slug: 'notification-experience-design',
    number: '07',
    title: 'Notification Experience Design',
    category: 'Enterprise AI & Copilots',
    organisation: 'Microsoft',
    attributionLine: 'FOUNDER EXPERIENCE · MICROSOFT',
    summary:
      'Created the Notification XD Playbook to help products proactively surface ongoing user issues and actionable recommendations at the right moment.',
    image: assetUrl('IMG/Notification_Card.webp'),
    fallbackImage: assetUrl('IMG/Notification_Card.webp'),
    media: {
      avifSrcSet: `${assetUrl('IMG/Notification_Card-360.avif')} 360w, ${assetUrl('IMG/Notification_Card-540.avif')} 540w, ${assetUrl('IMG/Notification_Card-728.avif')} 728w`,
      webpSrcSet: `${assetUrl('IMG/Notification_Card-360.webp')} 360w, ${assetUrl('IMG/Notification_Card-540.webp')} 540w, ${assetUrl('IMG/Notification_Card-728.webp')} 728w`,
      src: assetUrl('IMG/Notification_Card.webp'),
      width: 728,
      height: 546,
    },
    externalLinks: [
      {
        label: 'View Notification Playbook',
        url: 'https://docs.google.com/presentation/d/10f2xETw-H17PE4fwk7_gnLniytWco4oBRpC-0JpCjNw/pub?start=false&loop=false&delayms=10000',
      },
    ],
    caseStudy: {
      overview:
        'A product design playbook and interaction system for delivering proactive, high-signal notifications paired with contextual recommendations.',
      context:
        'Undertaken during my time at Microsoft to establish consistent, respectful proactive guidance patterns across enterprise products.',
      challenge:
        'Poorly timed or noisy notifications erode user trust and train people to ignore system guidance—even when an issue genuinely requires attention.',
      role:
        'Product Designer — authored the Notification XD Playbook, defining severity models, timing rules, and actionable recommendation patterns.',
      approach:
        'Evaluated user interruption tolerance across workflows and built a clear taxonomy linking urgency, context, and next-best action.',
      keyDecisions: [
        'Separated informational noise from actionable, high-value recommendations.',
        'Paired every proactive alert with a clear, low-friction resolution path.',
        'Standardised timing and placement guidelines so guidance feels helpful rather than intrusive.',
      ],
      outcome:
        'Equipped product teams with a practical playbook for designing proactive, trustworthy system communications.',
      auraLabConnection:
        'The experience behind this work informs how AuraLab designs proactive AI nudges and behavioural cues that earn user attention.',
    },
  },
];

export const FOUNDER_TIMELINE = [
  {
    org: 'Microsoft',
    focus: 'AI Copilot Adoption, M365 Communication Plans, Viva Engage Communities & Notification XD',
  },
  {
    org: 'Google',
    focus: 'Cloud Security & Anthos Posture Management UX',
  },
  {
    org: 'McKinsey & Company',
    focus: 'AI-Powered Help Desk & Confidential Developmental Systems',
  },
];
