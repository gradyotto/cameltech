export const pathKeys = ['curious', 'daily', 'all-in'] as const;
export type JourneyPath = typeof pathKeys[number];
export type Interest = JourneyPath | 'unsure';
export function isPath(value: unknown): value is JourneyPath { return pathKeys.some(k => k === value); }
export function parseJourneySearch(raw: Record<string, unknown>): { path?: JourneyPath | undefined; scenario?: Scenario | undefined } {
  return { path: isPath(raw['path']) ? raw['path'] : undefined, scenario: isScenario(raw['scenario']) ? raw['scenario'] : undefined };
}
export const scenarioKeys = ['inquiries', 'invoices', 'reports', 'scheduling'] as const;
export type Scenario = typeof scenarioKeys[number];
export function isScenario(value: unknown): value is Scenario { return scenarioKeys.some(k => k === value); }

// Placeholder until the owner supplies the real Cal.com booking page. Do not publish with this value.
export const BOOKING_URL = 'https://cal.com/';

export const industryKeys = ['home-services', 'trades-construction', 'professional-services', 'other'] as const;
export type Industry = typeof industryKeys[number];
export const industryLabels: Record<Industry, string> = {
  'home-services': 'Home services',
  'trades-construction': 'Trades & construction',
  'professional-services': 'Professional services',
  other: 'Other',
};

export const operationsReview = {
  name: 'Operations Review',
  duration: '2–3 weeks',
  priceLine: 'Fixed price, agreed before we start.',
  deliverables: [
    'Interviews with the people who do the work, not just the owner.',
    'A process map covering tools, data, approvals, time and cost.',
    'The estimated yearly cost of the manual work.',
    'A prioritized build plan with a fixed price, plus a training and support plan.',
  ],
} as const;

export const questions: Record<Interest, string> = {
  curious: 'What would you like your team to learn, and which tools do you use today?',
  daily: 'Which task repeats, how often does it happen, and which tools does it involve?',
  'all-in': 'What do you wish your current software could do, and who would use it?',
  unsure: 'What’s slowing your team down, how often does it happen, and what tools are involved?',
};

export const services = {
  curious: {
    label: 'Explore', title: 'Explore.', tagline: 'Learn how to use AI.', statement: 'I want to get started with AI.',
    supporting: 'Your team wants practical guidance, clear guardrails and hands-on training. We identify useful opportunities and teach your team how to use AI confidently.',
    offerings: ['AI opportunity assessments', 'AI strategy and roadmaps', 'AI tool selection', 'AI setup and configuration', 'Team training and workshops', 'AI adoption guidelines'],
    name: 'AI Consulting & Training', route: '/ai-consulting', headline: 'Let’s find where AI fits into your business.',
    pitch: 'For home service companies, contractors and professional firms that want to train their team, set clear AI guidelines and focus on the work that pays off.',
    offer: 'AI Training & Advisory',
    deliverables: ['A prioritized opportunity map based on how your team works today.', 'Hands-on training using approved examples from your business.', 'Practical adoption guidelines, review checklists and ownership rules.'],
    sample: 'A home service office team learns how to turn a customer request into an approved follow-up draft and a repeatable checklist.',
    boundary: 'Training and advisory can stand alone. Live integrations and custom systems are scoped separately after an Operations Review.',
    faq: 'Can you help if our team is already experimenting with AI?', answer: 'Yes. We can map where it pays off, set guardrails, train the team and make sure someone owns and maintains what gets built.',
  },
  daily: {
    label: 'Automate', title: 'Automate.', tagline: 'Make AI work for you.', statement: 'I want to do more with AI.',
    supporting: 'You’re losing time to repetitive office work. We connect the tools you already use, automate the repetitive steps and keep approvals with your team.',
    offerings: ['Workflow automation', 'Software integrations', 'Automated reporting', 'Document processing', 'Customer communication automation', 'Internal AI assistants'],
    name: 'Automation & Integration', route: '/workflow-automation', headline: 'What could your business run automatically?',
    pitch: 'For teams losing time to estimate follow-up, invoice entry, scheduling and reporting. We build inside your existing tools and keep your team in control.',
    offer: 'Workflow Automation Build',
    deliverables: ['A working pilot for one prioritized workflow, with agreed approval steps.', 'Duplicate checks, error alerts and a manual fallback for failed steps.', 'Team training, operating instructions and a before-and-after measurement plan.'],
    sample: 'A contractor’s office receives an invoice. The system extracts the details, checks for duplicates and prepares an accounting entry for review.',
    boundary: 'Integration access is confirmed before the build. Additional workflows, software fees and ongoing support are scoped separately.',
    faq: 'What happens if a workflow needs support?', answer: 'A failed step goes to a named person for review, with clear retry instructions. Recommended ongoing support includes monitoring, reporting and team training.',
  },
  'all-in': {
    label: 'Build', title: 'Build.', tagline: 'Create technology unique to your business.', statement: 'I want to build an AI-first business.',
    supporting: 'You need a shared system designed around your operation. We build custom tools, intelligent agents and reporting around the way your team actually works.',
    offerings: ['Custom software development', 'AI agent development', 'Multi-agent systems', 'Custom business intelligence', 'Internal applications and portals', 'AI infrastructure and management'],
    name: 'Custom AI Development', route: '/custom-ai-development', headline: 'What would you build if software had no limitations?',
    pitch: 'For service businesses that have outgrown disconnected tools. We design shared systems for client intake, document collection, operations and reporting.',
    offer: 'Custom AI System Build',
    deliverables: ['A phased build beginning with data, then automations, then AI where it helps.', 'The screens your team uses every day, with progress shown every week.', 'Training, documentation, approval controls and a recommended support plan.'],
    sample: 'A professional firm gathers client documents, tracks missing items and prepares a review queue in one shared workspace.',
    boundary: 'The Operations Review defines the first useful phase. Production development and ongoing support are approved separately, and people control spending and access.',
    faq: 'Can we start with one department or workflow?', answer: 'Yes. A phased pilot can validate one high-value process with one team before a wider rollout is agreed.',
  },
} as const;

// Pillar name first, so visitors and Grady see the same wording everywhere.
export function serviceTitle(path: JourneyPath) { return `${services[path].label} · ${services[path].name}`; }
export const pillars = { curious: 'explore', daily: 'automate', 'all-in': 'build' } as const;
