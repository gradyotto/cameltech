# A calmer CamelTech homepage, modeled on Boom Automations

## What Boom does that we don't

Boom's page feels calm because of a few habits, not because of its dark colors:

- The first screen is one centered column: a big headline, two sentences, one button, one quiet link, and a row of small ticks. Nothing sits beside it.
- The menu has four links and one button.
- Each section makes one point, is numbered (01, 02, 03...), and has lots of empty space around it.
- The same single button repeats down the page, so there is only ever one thing to do.
- Detail lives on other pages, not on the homepage.

Our page today packs much more in: the first screen holds the headline, two buttons, three ticks and a four-tab example side by side; then a tools strip, a before-and-after table, six service cards, a four-slider calculator, four steps squeezed next to Grady's intro, six questions, and a long form.

## What stays exactly as it is

- The warm cream and blue colors, the blue mountain logo, the fonts and the desert skyline. This is what keeps us friendly; we are not copying Boom's black look.
- The approved headline, opening sentence and button wording.
- The real product logos.
- Grady's introduction and "Let's meet over coffee".
- The contact form, the emails it sends, and visitor tracking.

## Proposed page, top to bottom

```text
Menu:   Examples · How it works · FAQ            [Say hello]

        Phoenix, Arizona
        Less busywork. More business.            (centered, larger)
        We help businesses use AI to ...
        [Request a free chat]   Estimate time saved
        30 minutes · Upfront pricing · In person or online
        ~~~~~~~~ desert skyline ~~~~~~~~
        Tools you might already use: six logos, one quiet row

01  What we do          three plain cards
02  See it in action    the example, on its own, full width
03  What changes        Today / With CamelTech
04  How it works        four steps in a row
05  Meet Grady          his own section
06  Common questions

    Let's find your first time-saver   (contact form)
```

### Change

1. **First screen**: one centered column with a larger headline and more breathing room. The example moves out of the first screen into its own section.
2. **Menu**: five links down to three (Examples, How it works, FAQ) plus the button.
3. **Numbered sections**: every section gets a small number and label, one heading, and the same generous spacing, like Boom.
4. **Services**: six cards down to three that match the opening sentence: follow up with customers, handle paperwork, build reports. Each still links to its example.
5. **Example**: stays interactive, but gets a full-width section of its own so it is not competing with the headline.
6. **How it works and Grady**: split into two sections. The four steps sit in a row; Grady's intro gets room of its own.
7. **One button**: "Request a free chat" repeats after sections 01, 03 and 04 instead of several differently worded links.
8. **Look**: fewer boxes, borders and small colored labels; larger text; more empty space between sections.

### Remove from the homepage

- **The calculator** moves to its own page. "Estimate time saved" on the first screen opens it, so nothing is lost and the wording you approved stays.
- **Three service cards** (AI consulting, Custom assistants, Team workshops) are folded into the three that remain.
- **The "Calculator" and "Services" menu links.**

### Add

- The repeated single button described above.
- A spot reserved for client results. This is Boom's strongest section, but we have no real client story yet, so it stays hidden until you send one. Nothing will be invented.

## Optional ideas (not included unless you say so)

- Shorten the contact form to fewer fields.
- Trim the questions from six to four.
- A portrait of Grady in his section.

## Technical details

- `src/routes/index.tsx`: restructure sections and styles; lift the selected example into shared state so service links select an example without DOM clicks.
- Move the calculator into `src/components/savings-calculator.tsx` and add `src/routes/calculator.tsx` with its own title, description, canonical and `staticData.sitemap: true`; update the sitemap test.
- Keep original-color logo assets with reserved dimensions; no changes to the contact server function, email templates, database or PostHog setup.
- Check at 375, 768 and 1440 wide: no sideways scrolling, one h1, anchors and example links work, the form still submits.
- After approval, update the hero-copy memory note with where "Estimate time saved" now leads.
