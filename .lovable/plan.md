# Hero section: new headline and supporting text

We'll go section by section. This plan covers the hero only; nothing below it changes.

## What changes

- **Headline (h1)**: "Less busywork. More business." becomes
  **We put AI to work for your business**
- **Supporting text (h2)**: the current opening sentence becomes
  **CamelTech builds custom AI tools and automations around your existing processes, software, and people. Then we work directly with your team to make sure they know how to use them, improve them, and get more done every day.**

## What stays

- The hero background, including the desert skyline, exactly as it is.
- Everything else in the hero: the "Phoenix, Arizona" label, the "Request a free chat" button, the "Estimate time saved" link, the three ticks, and the example card beside the text.
- Colors, fonts and the logo.
- Every section below the hero, until we get to it.

## Things I'll check

- The longer headline and text fit well on phone, tablet and desktop, with the button still visible without scrolling on a phone.
- The page still has exactly one h1.

## Technical details

- Edit only the hero block and its styles in `src/routes/index.tsx`.
- The supporting text becomes a real `h2` with its own class so it keeps the current paragraph look (size, weight, line height) rather than the large section-heading style.
- The headline's current two-line break and italic second line are removed, since the new headline is one sentence; it stays in the same display font.
- Headline size may be reduced slightly at narrow widths if needed for the longer wording.
- Page title and description for search and sharing are not changed.
- Update the hero-copy memory note once built.
