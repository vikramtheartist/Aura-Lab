export interface FrictionPoint {
  id: 'value' | 'first-step' | 'trust' | 'workflow';
  index: string;
  title: string;
  symptom: string;
  systemStateLabel: string;
  designResponse: string;
  bridgedOutcome: string;
}

export interface StudioArtifact {
  id: 'experience' | 'workflow' | 'onboarding' | 'behavior' | 'trust' | 'measurement';
  index: string;
  label: string;
  headline: string;
  caption: string;
  specs: [string, string, string];
}

export interface AdoptionStage {
  number: string;
  title: string;
  summary: string;
}

export const SCROLL_TRUTH_PHRASES: Array<{ text: string; lime?: boolean; breakAfter?: boolean }> = [
  { text: 'AI can generate.' },
  { text: 'AI can recommend.' },
  { text: 'AI can automate.', breakAfter: true },
  { text: 'Yet capability alone never creates adoption.', breakAfter: true },
  { text: 'People need clarity before commitment.' },
  { text: 'Trust before speed.' },
  { text: 'Relevance before scale.', breakAfter: true },
  { text: 'Adoption is not a launch event.' },
  { text: 'It is a change in behavior.', lime: true },
];

export const FRICTION_POINTS: FrictionPoint[] = [
  {
    id: 'value',
    index: '01',
    title: 'Value is unclear.',
    symptom: 'Teams see a capability demo—not how it solves their actual Tuesday afternoon.',
    systemStateLabel: 'UNDIRECTED SIGNAL · NO CLEAR ANCHOR',
    designResponse: 'Anchor AI inside high-leverage moments with immediate, visible payoff.',
    bridgedOutcome: 'Purpose-led entry points replace open-ended experimentation.',
  },
  {
    id: 'first-step',
    index: '02',
    title: 'The first step feels difficult.',
    symptom: 'Blank prompts and unfamiliar mental models stall momentum before the first win.',
    systemStateLabel: 'BLOCKED ENTRY · HIGH COGNITIVE FRICTION',
    designResponse: 'Design guided starting points, contextual defaults, and progressive scaffolding.',
    bridgedOutcome: 'Users reach meaningful output in seconds instead of staring at a cursor.',
  },
  {
    id: 'trust',
    index: '03',
    title: 'Trust is missing.',
    symptom: 'Opaque answers without reasoning or control make professionals hesitate to rely on AI.',
    systemStateLabel: 'BROKEN LINK · UNCALIBRATED CONFIDENCE',
    designResponse: 'Build transparency, human-in-the-loop review, and reversible actions into the UI.',
    bridgedOutcome: 'Calibrated trust turns cautious observers into confident decision-makers.',
  },
  {
    id: 'workflow',
    index: '04',
    title: 'AI does not fit the workflow.',
    symptom: 'Disconnected sidebars and extra copy-paste steps get abandoned under real deadlines.',
    systemStateLabel: 'ISOLATED NODE · DISCONNECTED FROM WORK',
    designResponse: 'Embed intelligence directly inside existing tools, rhythms, and handoffs.',
    bridgedOutcome: 'AI disappears into the workflow and becomes everyday habit.',
  },
];

export const STUDIO_ARTIFACTS: StudioArtifact[] = [
  {
    id: 'experience',
    index: '01',
    label: 'AI product experience',
    headline: 'Interfaces shaped around human judgment',
    caption: 'Clear mental models, calibrated confidence states, and natural human–AI handoffs.',
    specs: ['Intent framing', 'Confidence cues', 'Human override'],
  },
  {
    id: 'workflow',
    index: '02',
    label: 'Workflow design',
    headline: 'Intelligence embedded where work happens',
    caption: 'Replacing bolted-on chat drawers with inline, context-aware workflow interventions.',
    specs: ['Zero context switch', 'Trigger mapping', 'Team handoffs'],
  },
  {
    id: 'onboarding',
    index: '03',
    label: 'Onboarding & activation',
    headline: 'From blank canvas to first meaningful win',
    caption: 'Contextual starters and guided moments that turn curiosity into immediate value.',
    specs: ['Guided starters', 'Sample scenarios', 'First-use clarity'],
  },
  {
    id: 'behavior',
    index: '04',
    label: 'Behavioral journey',
    headline: 'Designing the path from trial to habit',
    caption: 'Reinforcing loops that move teams from hesitant experimentation to daily fluency.',
    specs: ['Trigger cues', 'Friction removal', 'Habit loops'],
  },
  {
    id: 'trust',
    index: '05',
    label: 'Trust & confidence mechanisms',
    headline: 'Transparent reasoning people can verify',
    caption: 'Visible sources, editable assumptions, and safe rollback paths that earn reliance.',
    specs: ['Source trace', 'Editable steps', 'Safe reversibility'],
  },
  {
    id: 'measurement',
    index: '06',
    label: 'Adoption measurement',
    headline: 'Measuring sustained behavior, not clicks',
    caption: 'Tracking repeat workflow use, time-to-confidence, and real organizational leverage.',
    specs: ['Repeat fluency', 'Time to value', 'Workflow depth'],
  },
];

export const ADOPTION_STAGES: AdoptionStage[] = [
  {
    number: '01',
    title: 'Understand',
    summary: 'Uncover the unspoken friction behind hesitation, trust, and workflow mismatch.',
  },
  {
    number: '02',
    title: 'Design',
    summary: 'Shape interactions, mental models, and behavioral cues that make AI legible.',
  },
  {
    number: '03',
    title: 'Activate',
    summary: 'Engineer the first meaningful win that turns curiosity into confidence.',
  },
  {
    number: '04',
    title: 'Embed',
    summary: 'Turn isolated breakthroughs into sustained, everyday organizational behavior.',
  },
];

export const ADOPTION_PRINCIPLES: string[] = [
  'Make the value visible.',
  'Make the first step easier.',
  'Make trust part of the experience.',
  'Make AI relevant to real work.',
  'Make progress feel achievable.',
  'Make successful behavior repeatable.',
];
