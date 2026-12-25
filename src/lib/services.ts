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
export const questions: Record<Interest, string> = {
  curious: 'What would you like to learn how to do with AI?',
  daily: 'Which task are you repeating, and what tools do you use?',
  'all-in': 'What do you wish your current software could do?',
  unsure: 'What’s slowing your team down?',
};
export const services = {
  curious: {
    label: 'Explore', title: 'Explore.', tagline: 'Learn how to use AI.', statement: 'Discover what AI can do for your business.',
    supporting: 'You understand the potential of AI but aren’t sure where to start. We’ll identify opportunities, recommend the right tools and teach your team how to use them confidently.',
    leadMagnet: 'Free AI Readiness Assessment',
    offerings: ['AI opportunity assessments', 'AI strategy and roadmaps', 'AI tool selection', 'AI setup and configuration', 'Team training and workshops', 'AI adoption guidelines'],
    name: 'AI Consulting & Training', route: '/ai-consulting', headline: 'Let’s find where AI fits into your business.',
    pitch: 'Bring a task your team does every week. We’ll try it together, choose a tool and leave your team with a repeatable way to do it.',
    offer: 'AI Starter Workshop', deliverables: ['A prioritized shortlist of three opportunities, ranked by effort and likely benefit.', 'A guided setup and hands-on practice session using one approved example.', 'A reusable prompt, a review checklist and a 30-day action plan.'],
    sample: 'An estimator turns a redacted job request into a scope checklist and a draft response, then verifies the details before sending.',
    boundary: 'The team runs the process. Connecting live systems is a separate implementation project.',
    cta: 'Schedule a Free AI Consultation', faq: 'Do I need a paid AI account?', answer: 'We start with the tools you already use. Any new subscription is discussed and agreed with you first.',
  },
  daily: {
    label: 'Automate', title: 'Automate.', tagline: 'Make AI work for you.', statement: 'Go beyond the prompt.',
    supporting: 'You’re already using AI regularly. We’ll connect your existing software, eliminate repetitive tasks and build automated workflows that give your team time back.',
    leadMagnet: 'Free Workflow Automation Audit',
    offerings: ['Workflow automation', 'Software integrations', 'Automated reporting', 'Document processing', 'Customer communication automation', 'Internal AI assistants'],
    name: 'Automation & Integration', route: '/workflow-automation', headline: 'What could your business run automatically?',
    pitch: 'You’ve figured out how to get a useful answer from AI. We’ll connect the steps before and after it so your team only has to step in where judgment matters.',
    offer: 'Workflow Automation Pilot', deliverables: ['A map of one recurring process, including the time it takes today and the steps that need approval.', 'One tested workflow connecting agreed tools, with duplicate checks, error alerts and a manual fallback.', 'A team walkthrough, operating instructions and a before-and-after measurement plan.'],
    sample: 'A quote request arrives by email. The workflow checks for an existing lead, updates the sales record and prepares a reply for review.',
    boundary: 'Confirm integration access first. Additional workflows, software fees and ongoing monitoring are quoted separately.',
    cta: 'Discover What You Can Automate', faq: 'What if something goes wrong?', answer: 'A failed step goes to a named person for review, with clear retry instructions. A manual fallback keeps the work moving while the issue is resolved.',
  },
  'all-in': {
    label: 'Build', title: 'Build.', tagline: 'Create technology unique to your business.', statement: 'Build the software your business needs.',
    supporting: 'You’re ready to go all-in on AI. We’ll develop custom applications, intelligent agents and interconnected systems designed around the way your business operates.',
    leadMagnet: 'Custom AI System Blueprint',
    offerings: ['Custom software development', 'AI agent development', 'Multi-agent systems', 'Custom business intelligence', 'Internal applications and portals', 'AI infrastructure and management'],
    name: 'Custom AI Development', route: '/custom-ai-development', headline: 'What would you build if software had no limitations?',
    pitch: 'When separate apps leave gaps between teams, we design a shared workspace. Specialized AI agents can gather information, prepare recommendations and hand decisions to the right person.',
    offer: 'Custom System Design & Build', deliverables: ['A scoped design phase covering users, systems, access rules, data flows and a prototype of one high-value process.', 'A separately approved build phase for a working application, integrations and specialized agents where useful.', 'A staged rollout with acceptance tests, activity history, human approval controls, documentation and support options.'],
    sample: 'A distributor reviews stock levels, supplier lead times and recommended purchases in one dashboard. A manager approves any order before it goes out.',
    boundary: 'The free call identifies fit. Detailed architecture, production development and maintenance are separately scoped. People approve spending and access permissions.',
    cta: 'Discuss Your Project', faq: 'Can we start with one department?', answer: 'Yes. A pilot can validate one workflow with one team before a wider rollout is agreed.',
  },
} as const;

// Pillar name first, so visitors and Grady see the same wording everywhere.
export function serviceTitle(path: JourneyPath) { return `${services[path].label} · ${services[path].name}`; }
export const pillars = { curious: 'explore', daily: 'automate', 'all-in': 'build' } as const;
