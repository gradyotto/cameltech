# Plan: Evolve CamelTech around discovery, paid audits, builds and ongoing support

Apply the article’s relevant ideas while keeping CamelTech’s audience broad for now and preserving **Explore. Automate. Build.** as the site’s organizing framework. The free consultation remains the primary call to action; a paid audit is proposed only after discovery when there is a fit. Nothing is published until the owner reviews the preview.

## 1. Refocus the homepage on business problems and outcomes

- Rewrite the opening copy around costly manual work, missed follow-up, disconnected systems and team adoption rather than AI technology alone. Keep the audience broad; do not introduce an industry niche or the article’s $2M-revenue threshold.
- Keep “Phoenix, AZ,” the Phoenix artwork and the primary **“Request a free consult”** button.
- Add a concise engagement path near the opening or service panel:
  1. **Free discovery** — understand the problem and whether CamelTech can help.
  2. **Paid audit when there is a fit** — interview the people doing the work, map the process and quantify the opportunity.
  3. **Build, train and support** — deliver in phases, train the team and provide ongoing reporting and support.
- Keep the Explore / Automate / Build selector as the centerpiece. Update its panels so each path explains the business problems it solves, the paid second step and what happens after delivery.
- Replace the current generic process explanation with the clearer discovery → audit → delivery → adoption sequence, while retaining the friendly, non-technical tone.

## 2. Turn the three free offers into clearly scoped paid second steps

The consultation stays free. The three offers currently presented as free become paid engagements proposed after that consultation.

| Path | Proposed paid second step | What the site should say it delivers |
| --- | --- | --- |
| Explore | **AI Opportunity Audit** | Interviews with the people doing the work, a prioritized opportunity map, tool and readiness recommendations, and a practical training or adoption plan. |
| Automate | **Workflow Automation Audit** | A map of one recurring process, its current time or cost, tool and access requirements, approval points, and a fixed-scope pilot proposal. |
| Build | **Custom AI System Blueprint** | Stakeholder interviews, data and access mapping, a prototype or high-value workflow design, phased build recommendations, and a training and support plan. |

- Remove “free” from these three offers wherever they appear.
- Keep the final names and scopes subject to owner approval before implementation.
- Do not copy the article’s $3K–$15K audit prices, $30K build floor, maintenance prices or revenue claims onto the site.

## 3. Restructure the three service pages around the engagement model

Keep `/ai-consulting`, `/workflow-automation` and `/custom-ai-development` and their current branding, but give each page the same clear structure:

1. The operational problem and desired outcome.
2. Who the service is for, without choosing an industry.
3. What the free discovery call accomplishes.
4. What the paid audit or blueprint includes.
5. What a build or implementation includes.
6. How the team is trained and supported.
7. Scope boundaries, FAQs and the free-consultation call to action.

Path-specific changes:

- **Explore:** Emphasize training, advisory support, adoption guidelines and help for teams that want to build some things themselves.
- **Automate:** Emphasize connecting data and existing tools, automating rule-based steps first, keeping approvals with people, and providing alerts and manual fallbacks.
- **Build:** Present delivery in phases: data → automations → agents where useful → interface → team adoption → documented handoff.
- **Automate and Build:** Add an “After launch” section covering reporting, maintenance and recurring team training. Do not call maintenance mandatory or quote a term until the owner approves those terms.

## 4. Add one supporting audit page

Create `/ai-audit` as a supporting page, linked from the service panels, service pages and FAQ—not as the main homepage call to action.

Include:

- Why an audit follows a successful discovery call.
- Who is involved and why the people doing the work are interviewed.
- What CamelTech reviews: process, tools, data, access, approvals, time and cost.
- What the client receives: a process map, prioritized recommendations, a phased proposal and a training/support plan.
- What happens next: the client can review the proposal before approving any build.
- A **“Request a free consult”** call to action.

Do not add online checkout, a calendar or a public price in this phase.

## 5. Improve consultation qualification without restoring a long form

- Keep the current short consultation page and its name, email, interest and problem-description fields.
- Add **company name** and an optional **company size** field to help Grady prepare. Do not use revenue as a hard qualification gate while the audience remains broad.
- Tailor the existing problem prompt to ask for the task’s frequency, time involved and current tools where relevant, rather than adding many separate questions.
- Update the thank-you page to explain that Grady will email to arrange the discovery call and may recommend a paid audit if there is a fit.
- Carry the new fields into Grady’s notification email and the submitter’s confirmation.
- Preserve the existing private storage, email delivery, spam protection, duplicate prevention and noindex thank-you page.

## 6. Use the calculator and proof more carefully

- Keep the savings calculator, but frame its result as the **estimated cost of the manual problem**, not a promised return or guaranteed saving.
- Use its call to action to start a free discovery conversation about the visitor’s numbers.
- Keep current examples labelled as samples. Add a real case study only after the owner supplies a real result, a measurable number and permission to publish it.
- Do not add invented client logos, testimonials, revenue claims or “typical results.”
- Do not build industry-specific campaign pages yet. If a niche is chosen later, add one focused landing page and a matching demonstration at that time.

## 7. Measure the new funnel without collecting private answers

- Keep the existing privacy-conscious page and consultation tracking.
- Add allowlisted events for audit-page engagement and audit-related consultation clicks, using only path, service and button location.
- Never send company names, company size, free-text answers or estimated problem costs to analytics.
- Leave audit proposals, audit sales, build sales and support renewals as a later owner-only reporting phase; do not imply the public site can measure those offline stages automatically.

## Implementation order

1. Confirm the audit names, deliverables and whether support terms or prices should be public.
2. Update the shared service content, homepage panels and three service pages.
3. Add `/ai-audit` and connect it to the existing navigation, sitemap and consultation calls to action.
4. Update the consultation form, thank-you expectations and both email templates.
5. Adjust the calculator wording and add the allowlisted analytics events.
6. Run the full test and browser checks, then provide a preview for owner review. Do not publish.

## Decisions still needed before the related copy goes live

- Final audit names, scope and expected duration.
- Whether prices appear publicly or are discussed only after discovery.
- Whether ongoing maintenance is required or optional, and its actual terms.
- A real result and permission before adding a case study.
- Calendar details if scheduling is added later.

Unanswered items stay out of the public copy: no prices, no mandatory-maintenance claim, no client proof and no booking promise.

## Checks before handover

- All three selector paths and panels show the correct paid second step and no outdated “free” offer wording.
- The homepage, all three service pages and `/ai-audit` work on desktop and phone, with keyboard navigation and reduced-motion behavior intact.
- Every call to action still opens the free consultation with the correct interest selected.
- The consultation form validates, saves once, sends the expected emails and preserves existing submissions.
- The thank-you page explains the next steps without confirming an appointment.
- The calculator remains clearly labelled as an estimate.
- Sitemap, page titles, descriptions and canonical links include the new audit page; the thank-you page remains excluded.
- Back/Forward, old homepage anchors and existing service URLs continue to work.
- Existing tests pass, with new tests for the revised form schema, audit-page routing and analytics allowlist.

## Technical details

- Update shared offer content in `src/lib/services.ts` so the homepage, service pages, consultation form and emails stay aligned.
- Update `src/routes/index.tsx`, `src/components/journey-selector.tsx`, `src/components/service-panel.tsx`, `src/components/service-page.tsx` and `src/components/savings-calculator.tsx`.
- Add `src/routes/ai-audit.tsx` with `head()`, canonical metadata and an explicit sitemap decision.
- Update `src/components/review-form.tsx`, `src/routes/review.tsx`, `src/routes/thank-you.tsx`, `src/lib/contact-schema.ts` and the existing contact email templates.
- Reuse the existing contact-submission storage and inspect its current columns before adding qualification fields; avoid a migration if suitable nullable fields already exist.
- Extend `src/lib/posthog.ts` only with allowlisted event and property values.
- No payment integration, scheduling integration or public sales dashboard is included in this phase.
