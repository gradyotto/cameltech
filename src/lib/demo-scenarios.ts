import type { JourneyPath, Scenario } from './services';
type Sequence = { steps: readonly string[]; result: string; title: string };
export const scenarios: Record<Scenario, { label: string; message: string; tools: string[]; paths: Record<JourneyPath, Sequence> }> = {
  inquiries: { label: 'Inquiries', message: 'Could you give me a quote for a patio in Mesa? I’m available Thursday morning.', tools: ['gmail', 'hubspot'], paths: {
    curious: { steps: ['Employee pastes an approved example into AI', 'AI identifies missing details', 'Employee edits the draft'], title: 'A reply ready to review', result: 'Could you send the approximate patio dimensions and a photo of the area?' },
    daily: { steps: ['Email arrives', 'Software checks the customer list', 'Creates or updates the lead', 'Drafts a reply and schedules a reminder'], title: 'Your lead card', result: 'Mesa · Patio quote · Thursday morning preference\nReply awaiting approval.' },
    'all-in': { steps: ['Intake agent gathers details', 'Scheduling agent checks availability', 'Estimating agent flags missing measurements', 'Project dashboard brings the results together'], title: 'Manager review queue', result: 'Thursday morning · Visit window available\nPatio dimensions missing · Manager approval required.\nNo appointment or quote has been sent.' },
  } },
  invoices: { label: 'Invoices', message: 'Here’s invoice 1042 for the patio materials: $1,850, due in 14 days.', tools: ['gmail', 'quickbooks'], paths: {
    curious: { steps: ['Employee copies a fictional invoice into AI', 'AI extracts the total and due date', 'Employee checks the original'], title: 'Invoice summary', result: 'Invoice 1042 · $1,850 · Due in 14 days\nCheck against the original before entering.' },
    daily: { steps: ['Invoice arrives', 'Checks for a duplicate invoice number', 'Prepares an accounting entry', 'Flags the entry for review'], title: 'Draft accounting entry', result: 'Invoice 1042 · $1,850\nDuplicate check complete · Awaiting approval.' },
    'all-in': { steps: ['Intake agent extracts invoice details', 'Purchasing agent checks the order', 'Finance agent coordinates department approvals', 'Manager reviews the payment queue'], title: 'Department approval queue', result: 'Materials order matched · Finance review required\nPayment awaits manager approval. No money has moved.' },
  } },
  reports: { label: 'Reports', message: 'Can you put together this week’s sales report and check the unusually large returns?', tools: ['google-sheets', 'excel', 'slack'], paths: {
    curious: { steps: ['Employee supplies a redacted export', 'AI summarizes the weekly changes', 'Employee verifies the figures'], title: 'Report outline', result: 'Sales summary · Returns to review\nVerify all figures against the source export.' },
    daily: { steps: ['Weekly export arrives', 'Combines agreed spreadsheet figures', 'Drafts a weekly summary email', 'Owner reviews before sending'], title: 'Weekly email draft', result: 'This week’s sales summary is ready.\nUnusual returns highlighted · Not sent yet.' },
    'all-in': { steps: ['Reporting agent gathers agreed data', 'Analysis agent investigates exceptions', 'Operations agent checks related orders', 'Manager reviews recommendations'], title: 'Exception review dashboard', result: 'Large returns flagged · Related orders linked\nInvestigate the cause before taking action.' },
  } },
  scheduling: { label: 'Scheduling', message: 'My Thursday visit was cancelled. Is there anyone on the waitlist who could take the spot?', tools: ['gmail', 'google-sheets'], paths: {
    curious: { steps: ['Employee supplies a fictional cancellation', 'AI drafts a friendly reply', 'Employee checks the time and sends'], title: 'Reply draft', result: 'Thanks for letting us know. We’ll help find another time.\nConfirm the details before sending.' },
    daily: { steps: ['Cancellation arrives', 'Checks the approved waitlist', 'Matches an available customer', 'Prepares a message for review'], title: 'Waitlist match', result: 'Thursday opening · Matching customer found\nInvitation awaiting your approval.' },
    'all-in': { steps: ['Scheduling agent checks the opening', 'Staffing agent checks team availability', 'Travel agent checks the visit route', 'Coordinator reviews the proposed schedule'], title: 'Schedule review queue', result: 'Staff available · Travel constraints checked\nCoordinator approval required. No booking confirmed.' },
  } },
};
