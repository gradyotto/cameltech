# AI journey selector: Phase 1 (core experience)

The two attached files are identical, so this plan follows that one brief. It covers Phase 1 in full and outlines Phases 2 and 3, which start only after you have reviewed Phase 1 in the preview. Nothing is published.

## What visitors will get

```text
Header        Logo · Services (menu of 3 pages) · Examples · How it works · About · FAQ · [Free consultation]
Hero          Same desert background, centered, same headline
#help         "Where are you with AI today?"  ->  AI Curious | Daily User | All-In
Service panel Outcome, three deliverables, link to the service page, consultation button
#demo         "One customer email. Three ways to handle it."
#savings      Existing time-savings calculator (stays until Phase 2 tools exist)
#how          Four steps
About         Meet Grady
#faq          Seven questions
#contact      "What's one task you'd like to make easier?" + consultation button
```

### 1. Journey selector (the centerpiece)
- Three equal choices with the first-person statement in front, audience label above, service name below, and simple line drawings (notebook, connected apps, dashboard) in the site's own blue and sand colors.
- Nothing is preselected on a normal visit. The example below is labelled "Featured example · Workflow automation" until the visitor chooses.
- One choice updates the service panel, the example, the calculator's button and every consultation button together, with a checkmark and a gentle transition. On phones the updated heading is brought into view only after a tap, never on load.
- "Not sure? Tell Grady what's slowing you down." goes straight to the consultation page.
- The choice is kept in the page address (for example `/?path=daily#demo`), so sharing, refresh, Back and Forward all work. Unknown values are ignored.

### 2. Interactive example
- The patio quote email shown in a simplified inbox, then steps revealed in sequence, ending in a visible result for the chosen path (a clarifying reply, a lead card, or a manager's review queue).
- Four scenarios (Inquiries, Invoices, Reports, Scheduling), each with the three levels from the brief. Switching level keeps the scenario.
- Every simulation is labelled "Sample workflow". Motion is switched off for visitors who ask for reduced motion. Full keyboard use and screen-reader announcements.

### 3. Three service pages
`/ai-consulting`, `/workflow-automation`, `/custom-ai-development`, each with its own title, description, headline, pitch, offer, three deliverables, sample project, boundary, buyer question and consultation button, using exactly the brief's copy. Each opens with its path selected, links back to the comparison, and is added to the sitemap. Homepage and service pages read from one shared set of service content.

### 4. Consultation page `/review`
- "Let's talk about your business." with name, email, an editable interest (three services plus "Help me decide") and one question that changes with the interest.
- Button "Request my free consultation", then the thank-you page: "Thanks, your request is in. Grady will email you to find a time."
- The interest and the answer appear in Grady's notification email and in the visitor's confirmation.
- Kept: saving before emailing, email failures never losing a request, spam trap, a five-per-hour limit per email, one saved request per double tap, thank-you page hidden from search, refresh not counted.
- `#contact` on the homepage stays and holds the closing invitation plus the button to this page, so old links still work.

### 5. Removed or replaced
- The three-column "What we do" section and the six service cards are replaced by the selector and service panel (the brief asks for three equal choices and no generic service cards).
- The long contact form (business name, type, headcount, meeting type, address) is replaced by the short one. Existing saved requests are untouched.

### 6. Tracking
New events: path chosen, scenario chosen, consultation button clicked (with fixed labels for path, scenario and button location only), plus the existing saved-request event. No names, typed answers, amounts or address details are sent. The default example is never recorded as a choice.

## Decisions I have made where the brief meets your earlier choices

Tell me if any of these should go the other way; each is a small change to this plan.

1. Hero wording: the headline already matches the brief. I keep your supporting text from today ("Whether you're exploring AI for the first time…"), since the brief says to preserve newer edits and it already describes the three stages. The brief's paragraph is the alternative.
2. Hero buttons: main button becomes "Find my starting point", with "Request a free consultation" as a quieter link, and the line "30 minutes with Grady. No technical background needed." replaces the three checkmarks. Location line becomes "Based in Phoenix · In person or online".
3. Replay: stays off, as you confirmed twice. "Show all steps" is added.
4. Steps and Grady intro follow the brief ("Show us the work" → "Agree on a plan and price" → "Try it together" → "Teach your team", and the new introduction). "Let's meet over coffee" is replaced by the selected consultation button.
5. Wording says "consultation" everywhere, replacing "consult" and "chat".

## Business decisions that can wait without blocking Phase 1

The preview leaves these out rather than guessing:
- Prices, delivery times and support terms: none shown.
- The three offer names and scopes are shown as written in the brief; please confirm they are what you want to sell.
- Client story: no section until you supply a real one.
- Portrait of Grady: desert artwork until you supply one.
- Calendar booking: the request form only, no booking confirmation.
- Tip or newsletter emails: off.

## Later phases (not built in Phase 1)

- Phase 2: AI Readiness Assessment, Workflow Automation Audit (built on the calculator, with 546 hours and $16,380 at the defaults) and Custom AI System Blueprint, with printable results and an optional emailed copy, consent unticked.
- Phase 3: approved proof, scheduling if connected, and weekly reporting by path separating requests, bookings and qualified conversations.

## Checks before I hand over the preview

All three paths across all four scenarios, switching mid-animation, keyboard, reduced motion; direct links, refresh, Back and Forward, no and invalid selection, changing interest on `/review`; widths 375, 390, 768 and 1440; each tailored question, double tap, invalid email, blocked tracking, thank-you refresh; calculator defaults; service pages in the sitemap and all old anchors (`#help`, `#how`, `#faq`, `#contact`, `#demo`, `#savings`). Test requests use test addresses and are deleted afterwards. You get a summary of changed parts, database changes, test results and skipped checks.

## Technical details

- Database (confirmed by query): `contact_submissions` already has nullable `business_name`, `meeting_type`, `business_type`, `employee_count`, `address`, plus `request_id`, `example`, `source`, `notification_status`, `confirmation_status` from the earlier migration. One additive migration: nullable `interest` text limited to `curious | daily | all-in | unsure`. No existing rows change; `resource_requests` and `lead_scorecard_weekly` stay for Phase 2 and 3.
- New `src/lib/services.ts`: single source for the three paths (keys, labels, copy, deliverables, route, consultation label, review question) and `src/lib/demo-scenarios.ts` for the 4 × 3 sequences.
- `src/routes/index.tsx`: `validateSearch` accepting optional `path` and `scenario` from allowlists with graceful fallback; split into components under `src/components/` (journey-selector, service-panel, demo, calculator, site-header) since the file will otherwise grow well past its current 374 lines. Selection changes use `navigate({ to: ".", search: prev => …, hash, resetScroll: false })`.
- New routes `ai-consulting.tsx`, `workflow-automation.tsx`, `custom-ai-development.tsx` sharing one `ServicePage` component, each with `head()`, canonical and `staticData.sitemap: true`; `review.tsx` with optional allowlisted `interest` search.
- `contact-schema.ts`: new `reviewSchema` (name, email, interest, answer, requestId, honeypot); `contact.functions.ts` inserts with `request_id` for idempotency and the per-email hourly limit, records delivery statuses; `contact-email.server.ts` and both templates gain interest and answer. The earlier implementation at commit `4aad15a` is the starting point for the form, idempotency and typed analytics helper.
- `posthog.ts`: typed event union (`ai_path_selected`, `demo_selected`, `consultation_clicked`, `contact_form_submitted`, `$pageview`) with allowlisted property values; heatmaps stay off.
- Tests: schema per interest, search-param fallback, analytics allowlist, sitemap entries for the four new routes.
- AGENTS.md: rules for shared service data, allowlisted `path` search state, and the short review intake.
