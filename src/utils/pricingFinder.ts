import { AURALAB_PRICING_SERVICES, PricingServiceOption } from '../data/siteData';

export interface PackageMatchResult {
  service: PricingServiceOption;
  detectedStage: string;
  primaryPillar: string;
  rationale: string;
  engagementFormat: string;
}

export type PackageMatchResponse =
  | { ok: true; data: PackageMatchResult }
  | { ok: false; error: string };

interface MatchRule {
  id: PricingServiceOption['id'];
  detectedStage: string;
  primaryPillar: string;
  engagementFormat: string;
  keywords: Array<{ term: string; weight: number }>;
  rationale: string;
}

const MATCH_RULES: MatchRule[] = [
  {
    id: 'diagnostic',
    detectedStage: 'Live Product / Low Usage or Rollout Friction',
    primaryPillar: 'Product Adoption (ADOPT)',
    engagementFormat: 'Focused Assessment Sprint (Indicative)',
    keywords: [
      { term: 'adoption is low', weight: 8 },
      { term: 'adoption', weight: 5 },
      { term: 'low adoption', weight: 7 },
      { term: 'low usage', weight: 6 },
      { term: 'not adopting', weight: 6 },
      { term: 'onboarding', weight: 4 },
      { term: 'activation', weight: 4 },
      { term: 'churn', weight: 4 },
      { term: 'drop off', weight: 4 },
      { term: 'drop-off', weight: 4 },
      { term: 'audit', weight: 5 },
      { term: 'diagnostic', weight: 6 },
      { term: 'assess', weight: 4 },
      { term: 'evaluate', weight: 4 },
      { term: 'friction', weight: 5 },
      { term: 'employees', weight: 3 },
      { term: 'employee', weight: 3 },
      { term: 'rollout', weight: 4 },
      { term: 'habit', weight: 4 },
      { term: 'hesitate', weight: 4 },
      { term: 'trust', weight: 3 },
    ],
    rationale:
      'Pinpoints usability, workflow and trust friction holding back adoption through an ADOPT-informed audit and actionable redesign priorities.',
  },
  {
    id: 'ai-prototype',
    detectedStage: 'AI Product / Validation Before Build',
    primaryPillar: 'Digital Products & AI Experience',
    engagementFormat: 'Focused Prototyping & Validation Sprint (Indicative)',
    keywords: [
      { term: 'prototype', weight: 6 },
      { term: 'ai ux', weight: 6 },
      { term: 'ai product', weight: 5 },
      { term: 'ai-powered', weight: 5 },
      { term: 'copilot', weight: 6 },
      { term: 'agent', weight: 5 },
      { term: 'agentic', weight: 6 },
      { term: 'llm', weight: 5 },
      { term: 'ai', weight: 3 },
      { term: 'chatbot', weight: 4 },
      { term: 'interactive', weight: 3 },
      { term: 'validate', weight: 3 },
      { term: 'saas', weight: 2 },
    ],
    rationale:
      'Helps define human-centred AI interaction patterns, validate key workflows and deliver a clickable prototype before committing engineering cycles.',
  },
  {
    id: 'strategy',
    detectedStage: '0-to-1 / Early-Stage MVP & Direction',
    primaryPillar: 'Digital Products',
    engagementFormat: 'Focused Discovery & Direction Sprint (Indicative)',
    keywords: [
      { term: 'mvp', weight: 7 },
      { term: 'early stage', weight: 6 },
      { term: 'early-stage', weight: 6 },
      { term: 'new product', weight: 5 },
      { term: 'new idea', weight: 5 },
      { term: 'startup', weight: 4 },
      { term: 'zero to one', weight: 6 },
      { term: '0 to 1', weight: 6 },
      { term: 'discovery', weight: 5 },
      { term: 'strategy', weight: 4 },
      { term: 'clarify', weight: 4 },
      { term: 'direction', weight: 4 },
      { term: 'roadmap', weight: 4 },
      { term: 'before engineering', weight: 5 },
      { term: 'brand', weight: 3 },
      { term: 'website', weight: 2 },
    ],
    rationale:
      'Establishes clear user priorities, product architecture and focused V1/MVP scope before your engineering team begins build.',
  },
  {
    id: 'transformation',
    detectedStage: 'Scale / Complex Platform Modernisation',
    primaryPillar: 'Digital Products & Product Adoption',
    engagementFormat: 'Complex System Redesign Sprint (Indicative)',
    keywords: [
      { term: 'redesign', weight: 6 },
      { term: 'enterprise', weight: 4 },
      { term: 'legacy', weight: 6 },
      { term: 'modernize', weight: 6 },
      { term: 'modernise', weight: 6 },
      { term: 'transformation', weight: 6 },
      { term: 'overhaul', weight: 5 },
      { term: 'complex workflow', weight: 5 },
      { term: 'workflows', weight: 3 },
      { term: 'platform', weight: 3 },
      { term: 'dashboard', weight: 4 },
      { term: 'fintech', weight: 3 },
      { term: 'proptech', weight: 3 },
      { term: 'design system', weight: 4 },
    ],
    rationale:
      'Simplifies dense enterprise workflows, elevates clarity across multi-role journeys and introduces scalable UI patterns without disrupting daily operations.',
  },
  {
    id: 'design-leadership',
    detectedStage: 'Growth / Senior Strategic Direction',
    primaryPillar: 'Fractional Founder-Led Direction',
    engagementFormat: 'Monthly Senior Advisory Retainer (Indicative)',
    keywords: [
      { term: 'fractional', weight: 7 },
      { term: 'leadership', weight: 6 },
      { term: 'head of design', weight: 6 },
      { term: 'cpo', weight: 4 },
      { term: 'vp of product', weight: 4 },
      { term: 'design direction', weight: 5 },
      { term: 'design reviews', weight: 5 },
      { term: 'mentor', weight: 4 },
      { term: 'advisor', weight: 5 },
      { term: 'monthly', weight: 3 },
    ],
    rationale:
      'Provides continuous founder-led design direction, architecture reviews and engineering team alignment without full-time executive hiring overhead.',
  },
  {
    id: 'embedded-partnership',
    detectedStage: 'Active Product Team / Continuous Execution',
    primaryPillar: 'Digital Products, Brand & Growth Support',
    engagementFormat: 'Scope-Based Ongoing Collaboration',
    keywords: [
      { term: 'ongoing design support', weight: 7 },
      { term: 'ongoing support', weight: 6 },
      { term: 'ongoing', weight: 4 },
      { term: 'embedded', weight: 7 },
      { term: 'design partner', weight: 6 },
      { term: 'partnership', weight: 5 },
      { term: 'long term', weight: 5 },
      { term: 'long-term', weight: 5 },
      { term: 'continuous', weight: 4 },
      { term: 'retainer', weight: 4 },
      { term: 'sprint by sprint', weight: 5 },
      { term: 'team', weight: 2 },
    ],
    rationale:
      'Integrates continuous senior product, brand and adoption design execution directly alongside your product and engineering roadmap.',
  },
];

export function matchAuraLabPackage(rawQuery: string): PackageMatchResponse {
  const trimmed = rawQuery.trim();

  if (!trimmed) {
    return {
      ok: false,
      error: 'Please enter a short description of your product, stage or challenge.',
    };
  }

  const lettersOnly = trimmed.replace(/[^a-zA-Z0-9]/g, '');
  if (trimmed.length < 4 || lettersOnly.length < 3) {
    return {
      ok: false,
      error:
        'Please share a few more details about your product or challenge (for example: MVP scope, AI UX prototype, or low adoption).',
    };
  }

  const q = trimmed.toLowerCase();

  const scored = MATCH_RULES.map((rule) => {
    let score = 0;
    for (const kw of rule.keywords) {
      if (q.includes(kw.term)) {
        score += kw.weight;
      }
    }
    return { rule, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];

  if (!best || best.score === 0) {
    // Recognise broad design-need queries gracefully without fabricating non-existent matches;
    // guide unclear or out-of-scope queries honestly toward Diagnostic starting clarity.
    const genericDesignTerms = ['product', 'design', 'ux', 'ui', 'app', 'feature', 'user', 'users', 'software', 'ai'];
    const hasRelevantContext = genericDesignTerms.some((t) => q.includes(t));

    if (!hasRelevantContext) {
      return {
        ok: false,
        error:
          'We could not clearly match that phrasing to a package. Try mentioning your stage or need—such as MVP design, AI prototype, enterprise redesign, low adoption or ongoing support.',
      };
    }

    const fallbackService = AURALAB_PRICING_SERVICES[0];
    return {
      ok: true,
      data: {
        service: fallbackService,
        detectedStage: 'Initial Assessment & Priorities',
        primaryPillar: 'Digital Products & Product Adoption',
        engagementFormat: 'Focused Assessment Sprint (Indicative)',
        rationale:
          'A focused Product / AI Experience Diagnostic is the fastest starting point to evaluate your current product, clarify UX or adoption gaps and scope next steps.',
      },
    };
  }

  const matchedService =
    AURALAB_PRICING_SERVICES.find((s) => s.id === best.rule.id) ?? AURALAB_PRICING_SERVICES[0];

  return {
    ok: true,
    data: {
      service: matchedService,
      detectedStage: best.rule.detectedStage,
      primaryPillar: best.rule.primaryPillar,
      engagementFormat: best.rule.engagementFormat,
      rationale: best.rule.rationale,
    },
  };
}
