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
    label: 'AI Curious', statement: 'I’m ready to try AI at work.',
    supporting: 'I see the potential. I need help choosing a useful first project and showing my team how to do it.',
    name: 'AI Consulting & Training', route: '/ai-consulting', headline: 'Find the first place AI can help.',
    pitch: 'Bring a task your team does every week. We’ll try it together, choose a tool and leave your team with a repeatable way to do it.',
    offer: 'AI Starter Workshop', deliverables: ['A prioritized shortlist of three opportunities, ranked by effort and likely benefit.', 'A guided setup and hands-on practice session using one approved example.', 'A reusable prompt, a review checklist and a 30-day action plan.'],
    sample: 'An estimator turns a redacted job request into a scope checklist and a draft response, then verifies the details before sending.',
    boundary: 'The team runs the process. Connecting live systems is a separate implementation project.',
    cta: 'Plan my first AI project', faq: 'Do I need a paid AI account?', answer: 'We start with the tools you already use. Any new subscription is discussed and agreed with you first.',
  },
  daily: {
    label: 'Daily User', statement: 'I use AI every day. I still do the copy and paste.',
    supporting: 'I want my email, spreadsheets and other tools to work together without starting a new chat every time.',
    name: 'Workflow Automation', route: '/workflow-automation', headline: 'Stop copying the same information between apps.',
    pitch: 'You’ve figured out how to get a useful answer from AI. We’ll connect the steps before and after it so your team only has to step in where judgment matters.',
    offer: 'Workflow Automation Pilot', deliverables: ['A map of one recurring process, including the time it takes today and the steps that need approval.', 'One tested workflow connecting agreed tools, with duplicate checks, error alerts and a manual fallback.', 'A team walkthrough, operating instructions and a before-and-after measurement plan.'],
    sample: 'A quote request arrives by email. The workflow checks for an existing lead, updates the sales record and prepares a reply for review.',
    boundary: 'Confirm integration access first. Additional workflows, software fees and ongoing monitoring are quoted separately.',
    cta: 'Review my workflow', faq: 'What if something goes wrong?', answer: 'A failed step goes to a named person for review, with clear retry instructions. A manual fallback keeps the work moving while the issue is resolved.',
  },
  'all-in': {
    label: 'All-In', statement: 'I’m ready to build something of my own.',
    supporting: 'I want custom software and AI agents that coordinate work across my business.',
    name: 'Custom AI Development', route: '/custom-ai-development', headline: 'Build software around the way your business runs.',
    pitch: 'When separate apps leave gaps between teams, we design a shared workspace. Specialized AI agents can gather information, prepare recommendations and hand decisions to the right person.',
    offer: 'Custom System Design & Build', deliverables: ['A scoped design phase covering users, systems, access rules, data flows and a prototype of one high-value process.', 'A separately approved build phase for a working application, integrations and specialized agents where useful.', 'A staged rollout with acceptance tests, activity history, human approval controls, documentation and support options.'],
    sample: 'A distributor reviews stock levels, supplier lead times and recommended purchases in one dashboard. A manager approves any order before it goes out.',
    boundary: 'The free call identifies fit. Detailed architecture, production development and maintenance are separately scoped. People approve spending and access permissions.',
    cta: 'Discuss my custom build', faq: 'Can we start with one department?', answer: 'Yes. A pilot can validate one workflow with one team before a wider rollout is agreed.',
  },
} as const;
