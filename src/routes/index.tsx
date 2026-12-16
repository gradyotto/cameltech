import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  MapPin,
  ArrowRight,
  Mail,
  FileText,
  CalendarDays,
  ChartColumn,
  ListChecks,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import logo from "@/assets/arcadia_logo_blue.png.asset.json";
import gmailLogo from "@/assets/gmail.svg.asset.json";
import quickbooksLogo from "@/assets/quickbooks.svg.asset.json";
import sheetsLogo from "@/assets/google-sheets.svg.asset.json";
import hubspotLogo from "@/assets/hubspot.svg.asset.json";
import excelLogo from "@/assets/microsoft-excel.svg.asset.json";
import slackLogo from "@/assets/slack.svg.asset.json";
import { SavingsCalculator } from "@/components/savings-calculator";
import type { DemoKey } from "@/lib/contact-schema";
import { getPlanEmailAvailable } from "@/lib/plan.functions";
import { capturePostHog, type CTA_PLACEMENTS } from "@/lib/posthog";

const TITLE = "Workflow Automation for Phoenix Small Businesses | CamelTech";
const DESC =
  "Automate customer follow-ups, invoice entry and weekly reports with your existing tools. Request a free 30-minute workflow review with Grady in Phoenix.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  // The page must still load if this check fails: the plan then offers print only.
  loader: async () => {
    try {
      return await getPlanEmailAvailable();
    } catch {
      return { available: false };
    }
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cameltech.ai/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://cameltech.ai/" }],
  }),
  component: Index,
  errorComponent: ({ error }: ErrorComponentProps) => {
    console.error(error);
    return <p className="p-10 text-center">This page didn’t load. Please refresh to try again.</p>;
  },
  notFoundComponent: () => <p className="p-10 text-center">Page not found.</p>,
});

const examples: {
  key: DemoKey; label: string; icon: typeof Mail; trade: string; title: string;
  source: string; action: string; result: string; before: string; after: string;
}[] = [
  {
    key: "inquiries",
    label: "Inquiries",
    icon: Mail,
    trade: "Landscaping",
    title: "From first email to follow-up",
    source: "“Could you quote a paver patio in Mesa? Thursday works for me.”",
    action: "A new lead goes into your spreadsheet with the job, city and preferred day.",
    result: "“Hi Sam, could you send the approximate patio dimensions before we set up a visit?”",
    before: "A quote request gets buried in your inbox.",
    after: "A draft reply and a follow-up reminder are ready for you.",
  },
  {
    key: "invoices",
    label: "Invoices",
    icon: FileText,
    trade: "Construction",
    title: "From PDF to payment review",
    source: "Desert Supply · Invoice 417 · $840 · Due May 8",
    action: "The invoice number matches an existing entry in your books.",
    result: "Possible duplicate. Check invoice 417 before approving payment.",
    before: "You retype each bill and check for duplicates.",
    after: "You review extracted totals and flagged bills.",
  },
  {
    key: "reports",
    label: "Reports",
    icon: ChartColumn,
    trade: "Retail",
    title: "Your Monday sales recap",
    source: "This week’s sales were $12,600 across 210 orders. Last week’s sales were $12,000.",
    action: "The report compares sales and calculates the average order value.",
    result: "Sales grew 5% this week. Customers spent an average of $60 per order.",
    before: "You spend Monday combining sales exports.",
    after: "A weekly summary arrives with the numbers already compared.",
  },
  {
    key: "scheduling",
    label: "Scheduling",
    icon: CalendarDays,
    trade: "Home services",
    title: "A last-minute opening",
    source: "“I need to cancel my Friday service visit at 10.”",
    action: "The calendar flags the opening and finds a customer who requested Friday morning.",
    result: "“Hi Lee, we have an opening Friday at 10. Would that work for you?”",
    before: "You call down a list to fill an empty slot.",
    after: "You approve a message to a customer whose availability matches.",
  },
];

type Placement = (typeof CTA_PLACEMENTS)[number];

// Every invitation leads to /review; only a fixed placement label is recorded.
function ReviewLink({ placement, example, className, children }: {
  placement: Placement; example?: DemoKey; className?: string; children: React.ReactNode;
}) {
  return (
    <Link
      to="/review"
      search={example ? { task: example } : {}}
      className={className}
      onClick={() => void capturePostHog("review_cta_clicked", "/", { placement })}
    >
      {children}
    </Link>
  );
}

function Demo({ selected, run, onPick, heading }: {
  selected: number; run: number; onPick: (index: number) => void; heading: RefObject<HTMLHeadingElement | null>;
}) {
  const item = examples[selected]!;
  return (
    <div id="demo" className="ct-demo">
      <div className="ct-tabs" role="group" aria-label="Choose an example">
        {examples.map(({ label, icon: Icon }, i) => (
          <button key={label} type="button" aria-pressed={selected === i} onClick={() => onPick(i)}>
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>
      <div className="ct-row">
        <small>Sample workflow · {item.trade}</small>
      </div>
      <div aria-live="polite" key={run}>
        <h3 ref={heading} tabIndex={-1}>{item.title}</h3>
        {[item.source, item.action, item.result].map((text, i) => {
          const Icon = [item.icon, Sparkles, ListChecks][i]!;
          return (
            <div className="ct-step" key={text} style={{ animationDelay: i * 0.85 + "s" }}>
              <span>
                <Icon size={19} />
              </span>
              <div>
                <strong>{["Incoming", "CamelTech at work", "Waiting for your approval"][i]}</strong>
                <p>{text}</p>
              </div>
            </div>
          );
        })}
        <dl className="ct-change">
          <div><dt>Today</dt><dd>{item.before}</dd></div>
          <div><dt>With CamelTech</dt><dd>{item.after}</dd></div>
        </dl>
        <ReviewLink placement="demo" example={item.key}>
          Explore this for my business <ArrowRight size={16} />
        </ReviewLink>
      </div>
    </div>
  );
}

const tools = {
  gmail: { name: "Gmail", logo: gmailLogo, wordmark: false },
  quickbooks: { name: "QuickBooks", logo: quickbooksLogo, wordmark: true },
  sheets: { name: "Google Sheets", logo: sheetsLogo, wordmark: false },
  hubspot: { name: "HubSpot", logo: hubspotLogo, wordmark: true },
  excel: { name: "Excel", logo: excelLogo, wordmark: false },
  slack: { name: "Slack", logo: slackLogo, wordmark: false },
};

const outcomes: {
  title: string; text: string; demo: DemoKey; also?: DemoKey; tools: (keyof typeof tools)[];
}[] = [
  {
    title: "Follow up with every lead",
    text: "Turn a quote request into a customer record, a draft reply and a reminder to follow up. You decide what gets sent.",
    demo: "inquiries",
    also: "scheduling",
    tools: ["gmail", "sheets", "hubspot"],
  },
  {
    title: "Cut down on data entry",
    text: "Pull details from emailed invoices, check for duplicates and flag anything your team should review.",
    demo: "invoices",
    tools: ["gmail", "quickbooks", "excel"],
  },
  {
    title: "Get your weekly numbers",
    text: "Bring sales and order data together in one Monday summary so you can see what changed.",
    demo: "reports",
    tools: ["sheets", "excel", "slack"],
  },
];

const scopes = [
  {
    name: "One task",
    fit: "One repetitive step owned by one person",
    text: "We build and test one automation, such as logging quote requests. Includes a walkthrough and a simple fallback checklist.",
  },
  {
    name: "One workflow",
    fit: "A process with several handoffs",
    text: "We connect the steps from inquiry to follow-up, add approval rules and a status report, and train the team.",
    example: "For example: a quote request is logged, a draft reply waits for your approval, a reminder goes out if nobody answers and Friday’s report shows where each lead stands.",
  },
  {
    name: "Multiple workflows",
    fit: "Several connected processes or teams",
    text: "We roll out linked workflows in stages, with shared reporting, named owners, team training and a support plan.",
  },
];

const steps = [
  ["Show us the task.", "Walk Grady through how it’s done today, at your office or over video."],
  ["Review the plan and price.", "You see the scope, software costs and support in writing before any work begins."],
  ["Try it with your team.", "We test with sample work first, then walk your staff through running and checking it."],
] as const;

const faqs = [
  [
    "What does the free review include?",
    "In 30 minutes, we walk through one task, estimate the time it takes and identify the first step worth changing. You leave with a practical next step.",
  ],
  [
    "What does it cost after the review?",
    "The review is free. If a project makes sense, scope, software costs and support are quoted before work begins.",
  ],
  [
    "Will it work with the software I already use?",
    "We start with what you use today. Compatibility is checked during the review. If another tool would help, we’ll show you why and what it costs.",
  ],
  [
    "What can the automation see and do?",
    "Together we decide what information each tool can access, where it goes and which actions need your approval.",
  ],
  [
    "Are there ongoing costs?",
    "Some software charges a monthly fee, and some projects include support. Both are listed in your quote before you decide.",
  ],
  [
    "How long does a project take?",
    "It depends on the task, the software involved and what we need to test. Your project plan lists the timeline.",
  ],
  [
    "Do you meet in person?",
    "Yes. We meet in person across the Phoenix Valley and work by video anywhere else.",
  ],
];

function Index() {
  const { available } = Route.useLoaderData();
  const [selected, setSelected] = useState(0);
  const [run, setRun] = useState(0);
  const [focusRequest, setFocusRequest] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const pick = (index: number) => {
    const example = examples[index];
    if (!example) return;
    setSelected(index);
    setRun((count) => count + 1);
    void capturePostHog("demo_selected", "/", { category: example.key });
  };
  // Service links pick the example, then bring its heading into view and focus it.
  const showExample = (key: DemoKey) => {
    pick(examples.findIndex((example) => example.key === key));
    setFocusRequest((count) => count + 1);
  };
  useEffect(() => {
    const element = heading.current;
    if (!focusRequest || !element) return;
    element.focus({ preventScroll: true });
    element.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    // A smooth scroll can be interrupted; make sure the heading still ends up on screen.
    const settle = window.setTimeout(() => {
      const { top, bottom } = element.getBoundingClientRect();
      if (top < 0 || bottom > window.innerHeight) element.scrollIntoView({ block: "center" });
    }, 900);
    return () => window.clearTimeout(settle);
  }, [focusRequest]);

  return (
    <div id="top">
      <style>{styles}</style>
      <div className="ct">
        <header className="ct-wrap ct-row">
          <a href="#top" className="ct-brand">
            <img src={logo.url} alt="" />
            <span>CamelTech</span>
          </a>
          <nav id="site-menu" aria-label="Main" className={menuOpen ? "ct-open" : undefined} onClick={() => setMenuOpen(false)}>
            <a href="#demo">Examples</a>
            <a href="#how">How it works</a>
            <a href="#savings">Calculator</a>
            <a href="#faq">FAQ</a>
          </nav>
          <span className="ct-row">
            <button type="button" className="ct-menu" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
              <span className="ct-sr">Menu</span>
            </button>
            <ReviewLink placement="header" className="ct-btn">Request a free review</ReviewLink>
          </span>
        </header>
        <div className="ct-hero">
          <div className="ct-wrap ct-grid">
            <div>
              <small>
                <MapPin size={16} /> In-person help across the Phoenix Valley · Remote meetings available
              </small>
              <h1>
                Less busywork.
                <br />
                <em>More business.</em>
              </h1>
              <p>
                Still copying customer emails into a spreadsheet or building the same report every
                Monday? CamelTech helps Phoenix small businesses automate that work with the
                software they already use.
              </p>
              <ReviewLink placement="hero" className="ct-btn">
                Request a free review <ArrowRight size={18} />
              </ReviewLink>
              <p className="ct-under">30 minutes with Grady. Bring one task and leave with a practical next step.</p>
              <a className="ct-link" href="#demo">
                See a sample workflow
              </a>
            </div>
            <Demo selected={selected} run={run} onPick={pick} heading={heading} />
          </div>
          <svg aria-hidden="true" viewBox="0 0 1440 155" preserveAspectRatio="none">
            <circle cx="310" cy="117" r="74" fill="#ffca87" />
            <path
              fill="#f1c3a4"
              d="M0 105L130 57 183 91 250 86 346 121 506 63 532 66 633 10 675 24 708 62 799 86 870 51 903 54 973 99 1111 122 1273 67 1440 103V155H0Z"
            />
            <path
              fill="#9cb7cc"
              d="M0 80Q140 125 290 120L405 83 450 93 589 127 763 107 841 81 922 98 988 71 1090 89 1151 80 1304 126 1440 77V155H0Z"
            />
            <path
              fill="#315e87"
              d="M0 105Q160 120 280 148Q450 113 738 146Q1000 120 1190 136L1440 92V155H0Z"
            />
            {[100, 1325, 1360].map((x, i) => (
              <path
                key={x}
                transform={"translate(" + x + " 132) scale(" + (i === 2 ? 0.54 : 1) + ")"}
                d="M0 0V-83M0 -35Q-22 -35 -22 -48V-60M0 -52Q19 -52 19 -66V-73"
                stroke="#315e87"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
            ))}
          </svg>
        </div>
        <section id="help" className="ct-wrap">
          <small>Small business workflow automation</small>
          <h2>One service. Three jobs it can take off your plate.</h2>
          <p className="ct-lead">
            Show us one job your team keeps doing by hand. We’ll connect the tools you use, automate
            the repetitive steps and teach your team how to check the work.
          </p>
          <div className="ct-list">
            {outcomes.map((outcome) => (
              <article key={outcome.title}>
                <h3>{outcome.title}</h3>
                <p>{outcome.text}</p>
                <a href="#demo" onClick={(event) => { event.preventDefault(); showExample(outcome.demo); }}>
                  See the {outcome.demo} example <ArrowRight size={16} />
                </a>
                {outcome.also && (
                  <a href="#demo" onClick={(event) => { event.preventDefault(); showExample(outcome.also!); }}>
                    See the {outcome.also} example <ArrowRight size={16} />
                  </a>
                )}
              </article>
            ))}
          </div>
          <p className="ct-note">
            Every project starts with a review and a written plan. The build may involve workflow
            automation, software integrations, an AI assistant that drafts replies or a report.
            Training your team is part of every handoff.
          </p>
        </section>
        <div className="ct-tools">
          <h2>Can we use the tools you already have?</h2>
          <p>Usually. Here’s what each job above often touches. Compatibility is checked during the review.</p>
          <div className="ct-toolsets">
            {outcomes.map((outcome) => (
              <div key={outcome.title}>
                <strong>{outcome.title}</strong>
                <span>
                  {outcome.tools.map((key) => {
                    const tool = tools[key];
                    return (
                      <span className="ct-tool" key={key}>
                        <img
                          src={tool.logo.url}
                          alt={tool.name}
                          width={tool.wordmark ? 112 : 28}
                          height={28}
                          loading="lazy"
                          className={tool.wordmark ? "ct-tool-wordmark" : "ct-tool-icon"}
                        />
                        {!tool.wordmark && <b aria-hidden="true">{tool.name}</b>}
                      </span>
                    );
                  })}
                </span>
              </div>
            ))}
          </div>
          <p className="ct-fine">Product names and logos belong to their owners. CamelTech is an independent consultant.</p>
        </div>
        <section className="ct-wrap ct-grid ct-trustrow">
          <article>
            <small>Meet your local consultant</small>
            <h2>Hi, I’m Grady.</h2>
            <p>
              I’ve worked in operations, reporting and software. I know how much time disappears
              between an inbox, a spreadsheet and a customer waiting for an answer.
            </p>
            <p>
              I’ll walk through the work with you. If a simpler spreadsheet solves it, that’s what
              I’ll recommend.
            </p>
            <ReviewLink placement="process">
              Request a free review <ArrowRight size={16} />
            </ReviewLink>
          </article>
          <div className="ct-mark">
            <img src={logo.url} alt="CamelTech mountain logo" loading="lazy" />
            <p>Based in Phoenix. Working across the Valley.</p>
          </div>
        </section>
        <section className="ct-wrap ct-tight">
          <details className="ct-scope">
            <summary><h2>How big a project do you need?</h2></summary>
            <div className="ct-list">
              {scopes.map((scope, i) => (
                <article key={scope.name} className={i === 1 ? "ct-featured" : undefined}>
                  <small>{scope.fit}</small>
                  <h3>{scope.name}</h3>
                  <p>{scope.text}</p>
                  {scope.example && <p className="ct-example">{scope.example}</p>}
                  <ReviewLink placement="scope">
                    Request a free review <ArrowRight size={16} />
                  </ReviewLink>
                </article>
              ))}
            </div>
            <p className="ct-note">Scope, software costs and support are quoted before work begins.</p>
          </details>
        </section>
        <section id="how" className="ct-wrap">
          <small>How it works</small>
          <h2>Start with one task.</h2>
          <ol className="ct-steps">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <b>0{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <ul className="ct-rules">
            <li><strong>You approve customer messages.</strong> Nothing reaches a customer until someone on your team says so.</li>
            <li><strong>If a step fails,</strong> the work is flagged for a person and your team follows a simple checklist to finish it by hand.</li>
            <li><strong>Your staff take over.</strong> Every handoff includes a walkthrough so your team can run and check the work.</li>
          </ul>
          <a className="ct-link" href="#savings">Estimate the time you could get back</a>
        </section>
        <SavingsCalculator emailAvailable={available} />
        <section id="faq" className="ct-wrap">
          <h2>Common questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </div>
      <main>
        <section id="contact" className="px-6 pb-24">
          <div className="mx-auto max-w-4xl rounded-3xl bg-primary px-5 py-14 text-center text-primary-foreground sm:px-8">
            <img src={logo.url} alt="" className="mx-auto mb-6 h-16 w-auto brightness-0 invert" loading="lazy" />
            <h2 className="text-3xl font-semibold md:text-4xl">Which task would you like to stop doing by hand?</h2>
            <p className="mx-auto mt-4 max-w-xl opacity-90">
              30 minutes with Grady. Bring one task and leave with a practical next step.
            </p>
            <ReviewLink placement="footer" className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-card px-7 text-base font-bold text-card-foreground transition-colors hover:bg-card/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground">
              Request a free review <ArrowRight size={18} />
            </ReviewLink>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} CamelTech · Proudly based in Phoenix, AZ
      </footer>
    </div>
  );
}
const styles = `
.ct{background:#fffaf0;color:#182f45;font:17px/1.55 Nunito,system-ui,sans-serif}
.ct *{box-sizing:border-box}
.ct-wrap{width:min(1150px,91%);margin:auto}
.ct header{padding:22px 0}
.ct a,.ct button,.ct small,.ct-trust span,.ct-brand{display:inline-flex;align-items:center;gap:8px;color:#175ba5;font-weight:750;text-decoration:none}
.ct button{background:none;border:0;font:inherit;font-weight:700;font-size:14px;cursor:pointer;padding:6px}
.ct a:hover,.ct button:hover{text-decoration:underline}
.ct nav{display:flex;gap:26px;flex-wrap:wrap}
.ct nav a{font-size:15px;color:inherit}
.ct .ct-brand{font:700 24px Fraunces,Georgia,serif;color:inherit}
.ct-brand img{width:107px}
.ct .ct-menu{display:none;padding:9px;border:1px solid #cfd9e3;border-radius:12px}
.ct-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ct :focus-visible{outline:3px solid #f0a23a;outline-offset:3px;border-radius:6px}
.ct-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ct .ct-btn{background:#195fac;color:white;border-radius:32px;padding:15px 23px;font-size:16px;box-shadow:0 4px 0 #123f73}
.ct header .ct-btn{padding:10px 18px;font-size:14px}
.ct .ct-btn:hover{background:#104982;text-decoration:none}
.ct .ct-link{font-size:15px;border-bottom:1px solid}
.ct .ct-under{font-size:15px;color:#3d5368;margin:16px 0 12px;max-width:440px}
.ct-grid{display:grid;grid-template-columns:1.06fr 1fr;align-items:center;gap:6%}
.ct-grid>*{min-width:0}
.ct-hero{padding-top:56px;background:linear-gradient(#fffaf0 65%,#ffe8c9)}
.ct-hero>svg{display:block;width:100%;height:clamp(80px,10vw,165px);margin-top:16px}
.ct small{font-size:12px;text-transform:uppercase;letter-spacing:1.5px}
.ct h1,.ct h2,.ct h3{font:600 clamp(42px,5.65vw,76px)/1.06 Fraunces,Georgia,serif;letter-spacing:-.045em;margin:19px 0}
.ct h1 em,.ct b{color:#185ba6}
.ct h2{font-size:clamp(33px,4vw,50px);margin-bottom:32px}
.ct h3{font-size:25px;letter-spacing:-.025em;margin:10px 0 20px}
.ct p{margin:0 0 20px}
.ct h1+p{max-width:490px;font-size:19px;margin-bottom:25px}
.ct-demo,.ct article{border:1px solid #e3dece;background:#fff;border-radius:24px;padding:28px}
.ct-demo{box-shadow:0 16px 40px #72491a14,0 6px 0 #ecdcc4;scroll-margin:24px}
.ct-tabs{display:flex;justify-content:space-between;border-bottom:1px solid #e4e8ec;padding-bottom:14px;margin-bottom:14px}
.ct-tabs button{flex-direction:column;gap:4px;border-radius:12px;padding:9px 12px;color:#46596c}
.ct-tabs button[aria-pressed=true]{background:#e5f1ff;color:#145ca9}
.ct-step{display:flex;gap:14px;position:relative;padding-bottom:21px}
.ct-step span{display:grid;place-items:center;flex:0 0 38px;height:38px;border-radius:50%;background:#fff0d7;color:#88490a}
.ct-step:nth-child(3) span{background:#e4efff;color:#185ba6}
.ct-step:not(:last-child):after{content:"";position:absolute;left:18px;top:40px;bottom:3px;border-left:2px dashed #ccd7df}
.ct-step:last-child{padding:0;color:#175846}
.ct-step:last-child span{background:#dcf4e7}
.ct-step p{font-size:15px;margin:3px 0 0}
.ct-step strong{font-size:15px}
@media(prefers-reduced-motion:no-preference){.ct-step{animation:ctEnter .45s both}@keyframes ctEnter{from{transform:translateY(9px);opacity:0}to{opacity:1;transform:none}}}
.ct-tools{text-align:center;background:white;padding:48px 5%}
.ct .ct-tools h2{font-size:clamp(26px,3vw,36px);margin:0 0 12px}
.ct-toolsets{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;max-width:1150px;margin:24px auto 16px;text-align:left}
.ct-toolsets>div{border:1px solid #e3dece;border-radius:18px;padding:18px}
.ct-toolsets>div>span{display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:12px;color:#475e75;font-size:15px}
.ct-tool{display:inline-flex;align-items:center;gap:7px;min-height:32px}
.ct-tool b{color:inherit;font-weight:700}
.ct .ct-fine{font-size:13px;color:#5d7186;margin:0}
.ct-tool img{display:block;flex-shrink:0;object-fit:contain}
.ct-tool-icon{width:28px;height:28px}
.ct-tool-wordmark{width:112px;height:28px}
.ct section{padding:64px 0}
.ct-list{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ct article{display:flex;flex-direction:column;align-items:start}
.ct article a{font-size:15px;margin-top:6px}
.ct article p:last-of-type{margin-bottom:auto;padding-bottom:14px}
.ct-result{background:#164e87;color:white;padding:10%;border-radius:24px}
.ct-result a,.ct-result small{color:#ffdcac}
.ct-result h2{overflow-wrap:anywhere}
.ct .ct-lead{max-width:680px;font-size:19px;margin-bottom:28px}
.ct .ct-note{max-width:760px;font-size:15px;color:#3d5368;margin:22px 0 0}
.ct-change{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:20px 0 16px;font-size:14px}
.ct-change div{border-radius:12px;padding:10px 12px;background:#f6f1e6}
.ct-change div:last-child{background:#e7f2fe;color:#154d84}
.ct-change dt{font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:1px}
.ct-change dd{margin:2px 0 0}
.ct-demo h3:focus{outline:none}
.ct-demo h3:focus-visible{outline:3px solid #f0a23a}
.ct-trustrow{align-items:stretch}
.ct-mark{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#3d5368}
.ct-mark img{width:min(100%,420px)}
.ct section.ct-tight{padding:0}
.ct .ct-scope{border:1px solid #e3dece;border-radius:24px;background:#fffdf7;padding:6px 26px}
.ct .ct-scope summary{padding:16px 0}
.ct .ct-scope summary h2{display:inline;font-size:clamp(24px,2.6vw,32px);margin:0 0 0 6px}
.ct .ct-scope[open]{padding-bottom:26px}
.ct article.ct-featured{border:2px solid #195fac;box-shadow:0 6px 0 #d7e7fa}
.ct .ct-example{font-size:14px;background:#e7f2fe;color:#154d84;border-radius:12px;padding:10px 12px}
.ct-steps{list-style:none;padding:0;margin:0 0 24px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ct-steps li{border-top:3px solid #195fac;padding-top:14px}
.ct-steps h3{margin:4px 0 8px}
.ct-rules{list-style:none;padding:20px 24px;margin:0 0 24px;background:#fff;border:1px solid #e3dece;border-radius:18px;display:grid;gap:10px;font-size:16px}
.ct-field{display:block;margin-bottom:18px;font-weight:600}
.ct-field label{font-weight:600}
.ct-field input[type=range]{width:100%;accent-color:#195fac;cursor:pointer;margin-top:6px}
.ct-num{display:inline-flex;align-items:center;gap:4px}
.ct-num input,.ct-field select,.ct-take input[type=email]{font:inherit;color:inherit;background:#fff;border:1px solid #b9c6d3;border-radius:10px;padding:7px 9px;min-height:40px}
.ct-num input{width:78px;text-align:right;font-weight:700;color:#185ba6}
.ct-field select{width:100%;margin-top:6px}
.ct-hint{display:block;font-size:13px;font-weight:400;color:#3d5368;margin-top:4px}
.ct-take{margin-top:16px;border:1px solid #e3dece;background:#fff;border-radius:24px;padding:24px}
.ct-take h3{margin-top:0}
.ct-take p{font-size:15px}
.ct-take form{margin-top:16px;border-top:1px solid #e4e8ec;padding-top:16px}
.ct-take form>label:first-child{display:block;font-weight:700;margin-bottom:8px}
.ct-inline{display:flex;gap:8px;flex-wrap:wrap}
.ct-inline input{flex:1 1 200px;min-width:0}
.ct .ct-ghost{border:1px solid #195fac;border-radius:24px;padding:9px 16px;min-height:44px}
.ct .ct-ghost:disabled{opacity:.6;cursor:default}
.ct-check{display:flex;align-items:flex-start;gap:8px;font-size:14px;margin-top:12px;cursor:pointer}
.ct-check input{margin-top:4px;accent-color:#195fac}
.ct-trap{position:absolute;left:-9999px}
.ct .ct-status{margin:10px 0 0;font-size:14px;font-weight:600;min-height:1px}
.ct .ct-status a{display:inline;font-size:inherit}
.ct-plan{display:none}
.ct #faq{max-width:760px}
.ct details{border-top:1px solid #dad6ca}
.ct summary{cursor:pointer;padding:19px 0;font-weight:bold}
@media(max-width:1000px){.ct header{position:relative;flex-wrap:wrap}.ct nav{display:none;order:3;flex:1 0 100%;flex-direction:column;gap:4px;background:#fff;border:1px solid #e3dece;border-radius:16px;padding:10px}.ct nav.ct-open{display:flex}.ct nav a{padding:10px 8px}.ct .ct-menu{display:inline-flex}.ct-toolsets,.ct-steps{grid-template-columns:1fr}.ct-grid{grid-template-columns:1fr;gap:38px}.ct-wrap{max-width:670px}.ct-list{grid-template-columns:1fr 1fr}.ct-hero{padding-top:30px}.ct h1{font-size:clamp(38px,10.4vw,66px)}}
@media(max-width:560px){.ct-list{grid-template-columns:1fr}.ct-demo{padding:15px}.ct-tabs button{font-size:12px;padding:8px 3px}.ct-brand img{width:64px}.ct .ct-brand{font-size:19px}.ct header .ct-btn{padding:9px 12px}.ct section{padding:38px 0}.ct-brand span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.ct-change{grid-template-columns:1fr}.ct .ct-scope{padding:4px 16px}.ct-take{padding:18px}.ct small{font-size:10px}.ct h1+p{font-size:17px}.ct .ct-btn{padding:13px 20px}.ct header .ct-btn{font-size:13px}.ct-demo small{letter-spacing:.7px}}
@media print{#top>main,#top>footer,.ct>*:not(#savings),#savings>*:not(.ct-plan){display:none!important}.ct,.ct-plan{display:block!important;background:#fff}.ct-plan{color:#000;font:14pt/1.5 Georgia,serif;padding:24px}.ct-plan h2,.ct-plan h3{font-family:Georgia,serif;letter-spacing:0}}
`;
