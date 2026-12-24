# Replace Before and after with What we do

## Scope
Replace only the current before-and-after section with the selected three-pillar approach. Keep the hero, product logos, services, calculator, process, contact form, branding, and analytics unchanged, except for links that would otherwise point to removed content.

## Section copy

Small label: **What we do**

Heading: **Practical AI help. Built around your business.**

Introduction:
> We connect the tools you already use, take repetitive work off your plate, and help your team put AI to use with confidence.

Three pillars:

### Connect your tools
Keep information moving between your inbox, spreadsheets, and business software—without entering it twice.

### Simplify everyday work
Make customer follow-ups, paperwork, and reporting easier with automations built around how you work.

### Help your team use AI
Give your people practical tools and hands-on guidance they can use in their daily work.

## Appearance
- Center the section heading and introduction.
- Show three open columns on desktop, stacked on phones.
- Use small blue icons and short, readable descriptions.
- Keep the existing cream background, blue accents, and fonts.
- Use generous spacing, without boxed cards, a comparison table, animation, or additional buttons.
- Keep this section focused on the big picture, rather than duplicating the service list below it.

## Technical details
- Replace the comparison markup in `src/routes/index.tsx` with the new heading, introduction, and three pillar blocks, using scoped styles that do not affect neighboring sections.
- Update the header’s “Examples” link to “What we do,” pointing to the replacement section.
- The services currently link to individual comparison rows. Redirect those links to the relevant new pillar and update their labels so no link promises an example that has been removed. Keep service titles and descriptions unchanged.
- Make no changes to data storage, contact submission logic, calculator calculations, or analytics.

## Checks
- Verify the section at desktop, tablet, and phone widths, with no horizontal overflow.
- Check heading hierarchy and that the page still has one h1.
- Check the navigation and affected service links reach their intended targets.
- Confirm the hero and remaining sections retain their current appearance.
- Resolve any reported build errors and leave the changes in preview for review; do not publish.
