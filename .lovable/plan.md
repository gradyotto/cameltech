# Revised plan: Focus CamelTech on named buyers, one Operations Review and booked discovery calls

Target home service companies, trades/contractors and professional service firms. Other businesses can still book a call, but the site speaks directly to these three groups. The primary journey is **free 20-minute call → paid Operations Review → build → training and recommended ongoing support**.

Preserve the Phoenix-inspired branding, existing storage and email delivery, privacy-conscious analytics, short consultation form, spam protection, duplicate prevention and noindex thank-you page. No invented proof, testimonials, client logos, revenue claims or public dollar prices. Nothing is published until the owner reviews the preview and supplies the real booking link.

## 1. Homepage

Use this section order:

### Header
- Logo, How it works, Home services, About and FAQ.
- Primary button: **“Book a call.”**

### Hero
- Eyebrow: **“AI help for home service companies, contractors and professional firms · Phoenix, AZ”**
- Headline: **“Stop losing work to follow-ups nobody had time for.”**
- Supporting text: **“We find the manual work slowing your team down (open estimates, invoice entry, scheduling, reporting) and build systems that handle it inside the tools you already use. Your team stays in control of every message.”**
- Primary CTA: **“Book a 20-minute call”** using `BOOKING_URL`.
- Secondary CTA: **“See how it works”** linking to `#how-it-works`.
- Keep the Phoenix artwork and give the logo and hero/demo media explicit dimensions to prevent layout movement.

### Three problem cards
Lead with the buyer’s problems rather than AI maturity:

1. **“Quotes go cold after the site visit.”** Automatic, approved follow-up on every open estimate.
2. **“Someone spends hours typing invoices and bills into QuickBooks.”** Document intake that reads and enters them for review.
3. **“Nobody knows the numbers until the end of the month.”** A live dashboard pulled from the tools they already use.

### Proof
- Reserve one result card for a real client result, number and permission.
- Keep any placeholder clearly marked and hidden from production. Do not show sample proof publicly.

### How it works (`#how-it-works`)
1. **Free 20-minute call.** We talk through the problem and whether we can help. No pitch deck.
2. **Paid Operations Review (2–3 weeks).** We interview the people who do the work, map the process and put a yearly cost on the manual work. You get a prioritized build plan with a fixed price.
3. **Build.** Delivered in phases—data, then automations, then AI where it helps, then the screens your team uses—with progress shown every week.
4. **Train and support.** Your team is trained on everything we build. Ongoing support includes a monthly report showing hours saved.

Add: **“Every project includes training for your team.”**

### What we build
- Move Explore / Automate / Build below the problem and process sections; it is no longer the homepage centerpiece.
- Reframe the three paths as possible outcomes of an Operations Review: training and advisory, workflow automation and custom AI systems.
- Keep links to the three existing service pages. Simplify or retire the interactive selector and personalized service panel if they no longer fit this structure.

### Savings calculator
- Keep the calculator and frame it as **“What is this costing you a year?”**
- Treat the result as the estimated cost of the manual problem, not a promised return or guaranteed saving.
- CTA: **“Talk through your numbers”** using `BOOKING_URL`.

### About Grady
Use:

> “Hi, I'm Grady. I've spent about seven years building tools and scaling operations inside high-growth startups: I scaled a delivery operation 8x, from 300 to 2,500+ orders a day, and rolled out reporting across every business unit at a distribution company. I work in SQL, Python and modern AI tools, and I run my own AI assistants day to day. CamelTech is how I bring that to service businesses in Phoenix and beyond.”

Do not name past employers or their industry. Keep the surrounding copy consistent with a solo founder rather than a team.

### Tools we work with
- Restore the product-logo strip using the six saved authentic product logos. Keep their original colors, reserved dimensions and accessible product names.

### FAQ
Add or update:

- **“What does it cost?”** The first call is free. The Operations Review and any build are fixed-price, agreed before we start, so there are no surprise invoices.
- **“We're already trying to build AI stuff ourselves.”** Great, we can help. We'll map where it pays off, set guardrails, train your team, and make sure someone owns and maintains what gets built.
- **“Do we have to switch software?”** No. We build inside the tools you already use.
- **“Who is this for?”** Home service companies, trades and contractors, and professional service firms. If you're something else, book a call anyway.

### Closing CTA
- **“Book a 20-minute call”** plus **“Prefer to write? Send a note”** linking to the consultation form.

## 2. Operations Review page (`/operations-review`)

Create one shared paid-offer page, replacing the previously proposed `/ai-audit` and all path-specific audits.

Include:

- Why a review comes before a build: you should not pay to automate the wrong thing.
- Who we talk to: the people doing the work, not just the owner.
- What we look at: process, tools, data, approvals, time and cost.
- What you get: a process map, the yearly cost of the manual work, a prioritized build plan with a fixed price, and a training and support plan.
- What happens next: you decide whether to build; the review is useful on its own.
- Price line: **“Fixed price, agreed before we start.”** No dollar figures yet.
- CTA: **“Book a 20-minute call.”**

Link it from How it works, all three service pages, `/home-services` and the FAQ. Add its title, description, canonical tag and sitemap entry.

## 3. Home services landing page (`/home-services`)

Create a focused outreach destination with:

- Hero: **“Every open estimate gets followed up, without anyone remembering to.”**
- Supporting text: **“For HVAC, plumbing, electrical, roofing, landscaping and other home service companies. Built into the CRM or field service software you already use (Jobber, Housecall Pro, ServiceTitan, QuickBooks).”**
- Problems in the buyer’s words: quotes dying after the visit, missed callbacks, office staff retyping job and invoice data, and no view of close rate by technician or job type.
- What we build: estimate follow-up sequences the office approves, missed-call text-back, job and invoice entry, and a simple close-rate and revenue dashboard.
- The same four-step process as the homepage, linking to `/operations-review`.
- A proof area that remains hidden in production until a real result and permission are supplied.
- FAQs: **“Do I need new software?”**, **“Will it text customers without us knowing?”** and **“How long does it take?”** Use the approved review timing and do not invent a build duration.
- CTA: **“Book a 20-minute call.”**
- Its own title, description, canonical tag and sitemap entry.

## 4. Service pages

Keep `/ai-consulting`, `/workflow-automation` and `/custom-ai-development`.

Give each page this structure:

1. Operational problem and desired outcome.
2. Who the service is for.
3. What the free 20-minute call accomplishes.
4. The shared **Operations Review**, linking to `/operations-review`.
5. What a build or implementation includes.
6. How the team is trained and supported.
7. Scope boundaries, FAQs and the booking CTA.

Use examples from home services, trades and professional firms: estimate follow-up, invoice entry, bid preparation, client intake and document collection. Describe after-launch support as **recommended**, with monthly reporting on hours saved and ongoing team training. Do not call it mandatory or quote terms until the owner confirms them.

## 5. Consultation form, thank-you page and emails

- Keep the short form with name, email, interest and problem description.
- Add company name, optional company size and an **Industry** select: Home services / Trades & construction / Professional services / Other.
- Tailor the problem prompt to ask about frequency, time involved and current tools where relevant.
- Keep the form as the secondary option to booking: **“Prefer to write? Send a note.”**
- Update the thank-you page and confirmation email with: **“Want to skip the back-and-forth? Grab a time here.”** Link to `BOOKING_URL`.
- Carry the new fields into Grady’s notification email and the submitter’s confirmation.
- Preserve private storage, email delivery, spam protection, duplicate prevention and the noindex thank-you page.

## 6. Cleanup and SEO

- Remove the “Edit with Lovable” badge if the available publish settings allow it.
- Replace Lovable author and Twitter metadata with CamelTech’s.
- Ensure every public page has a canonical tag.
- Homepage title: **“CamelTech | AI automation for home service, trade and professional firms in Phoenix.”** Update the description to match.
- Keep the thank-you page out of the sitemap and search results.
- Give the logo and hero/demo media explicit dimensions to reduce layout shift.

## 7. Analytics

- Keep the existing privacy-safe, allowlisted approach.
- Add `booking_click` with allowlisted locations: hero, how-it-works, calculator, closing, home-services and operations-review.
- Record `/home-services` and `/operations-review` page views through the existing pageview handling.
- Never send form contents, company details, free-text answers or calculator values to analytics.

## Implementation order

1. Update `src/lib/services.ts` with `BOOKING_URL`, one Operations Review definition and reframed path content.
2. Rebuild the homepage in the new section order, including problem cards, How it works, About, FAQ, the lower “What we build” section and the restored logo strip.
3. Add `/operations-review` and `/home-services` with metadata and sitemap entries.
4. Update the three service pages to use the shared Operations Review.
5. Update the form, thank-you page and email templates.
6. Update calculator copy, metadata, cleanup and analytics.
7. Run tests and browser checks on desktop and phone, then provide a preview. Do not publish.

## Technical details

- Define `BOOKING_URL` once in `src/lib/services.ts`; use it for every booking CTA and email link. A placeholder may be used in preview, but publishing waits for the real Cal.com link.
- Update `src/routes/index.tsx`, `src/components/journey-selector.tsx`, `src/components/service-panel.tsx`, `src/components/service-page.tsx` and `src/components/savings-calculator.tsx` as needed by the new structure.
- Add `src/routes/operations-review.tsx` and `src/routes/home-services.tsx` with `head()`, canonical metadata and explicit sitemap decisions.
- Update `src/components/review-form.tsx`, `src/routes/review.tsx`, `src/routes/thank-you.tsx`, `src/lib/contact-schema.ts` and the existing contact email templates.
- Reuse the existing contact-submission storage and inspect its current columns before adding qualification fields; avoid a migration if suitable nullable fields already exist.
- Extend `src/lib/posthog.ts` only with allowlisted event and property values.
- No payment integration or public sales dashboard is included.

## Checks before handover

- The homepage names the three buyer groups, leads with problems and uses the new booking CTA.
- Explore / Automate / Build is no longer the centerpiece and all three service links still work.
- `/operations-review` and `/home-services` render correctly and appear in the sitemap.
- Every booking CTA uses the shared booking constant; no placeholder link is presented as a real booking page.
- The restored product logos load without layout shift on desktop and phone.
- The form validates, saves once, includes industry and company details in emails, and preserves existing submissions.
- The thank-you page and confirmation email offer the booking link without confirming an appointment.
- No sample proof, unsupported price, mandatory-support claim or invented testimonial appears publicly.
- Existing tests pass, with new tests for the revised form schema, new routes, booking analytics and sitemap entries.
- Back/Forward, old homepage anchors, keyboard navigation and reduced-motion behavior continue to work.

## Still waiting on the owner

- The real Cal.com link.
- One real result with a number and permission to publish it.
- Whether to show any prices; default is no dollar figures and “fixed price agreed before we start.”
- Final support terms.
