import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/arcadia_logo_blue.png.asset.json";
import gmailLogo from "@/assets/gmail.svg.asset.json";
import quickbooksLogo from "@/assets/quickbooks.svg.asset.json";
import sheetsLogo from "@/assets/google-sheets.svg.asset.json";
import hubspotLogo from "@/assets/hubspot.svg.asset.json";
import excelLogo from "@/assets/microsoft-excel.svg.asset.json";
import slackLogo from "@/assets/slack.svg.asset.json";
import { ContactForm } from "@/components/contact-form";

const TITLE = "CamelTech — Friendly AI help for Phoenix small businesses";
const DESC =
  "A Phoenix-based team helping small and growing businesses save hours every week by automating everyday tasks with AI — explained in plain language, no tech skills needed.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

import { useState } from "react";
import {
  MapPin,
  ArrowRight,
  RotateCcw,
  Check,
  Cable,
  Sparkles,
  Users,
} from "lucide-react";

const pillars = [
  { id: "connect-tools", title: "Connect your tools", icon: Cable,
    text: "Keep information moving between your inbox, spreadsheets, and business software—without entering it twice." },
  { id: "simplify-work", title: "Simplify everyday work", icon: Sparkles,
    text: "Make customer follow-ups, paperwork, and reporting easier with automations built around how you work." },
  { id: "team-ai", title: "Help your team use AI", icon: Users,
    text: "Give your people practical tools and hands-on guidance they can use in their daily work." },
];
const settings = [
  { label: "People doing this task", min: 1, max: 50, value: 3 },
  { label: "Hours per person each week", min: 0, max: 40, value: 5 },
  { label: "Hourly cost per person", min: 1, max: 200, value: 30 },
  { label: "Percent of those hours AI could save", min: 0, max: 100, value: 70 },
];
function Calculator() {
  const [values, set] = useState(settings.map((s) => s.value));
  const hours = (values[0]! * values[1]! * 52 * values[3]!) / 100;
  const format = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: 1 });
  return (
    <section id="savings" className="ct-wrap ct-grid">
      <div>
        <small>Time savings calculator</small>
        <h2>What could you get back?</h2>
        {settings.map(({ min, max, label }, i) => (
          <label key={label}>
            <span className="ct-row">
              {label}
              <b>
                {i === 2 ? "$" : ""}
                {values[i]}
                {i === 3 ? "%" : ""}
              </b>
            </span>
            <input
              type="range"
              min={min}
              max={max}
              step={i === 1 ? 0.5 : 1}
              value={values[i]}
              onChange={(e) => set(values.map((v, j) => (i === j ? Number(e.target.value) : v)))}
            />
          </label>
        ))}
        <button onClick={() => set(settings.map((s) => s.value))}>
          <RotateCcw size={15} /> Reset estimates
        </button>
      </div>
      <div className="ct-result">
        <small>Estimated annual impact</small>
        <div aria-live="polite">
          <h2>{format(hours)} hours</h2>
          <p>
            That’s {format(hours / 8)} eight-hour days, worth about{" "}
            <strong>${format(hours * values[2]!)}</strong> in staff time.
          </p>
        </div>
        <p>
          Based on 52 weeks. This estimates the value of time freed up, before setup and software
          costs. Actual cash savings may differ.
        </p>
        <a href="#contact">
          Talk through your estimate <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}
const services = [
  ["Workflow automation", "Send reminders when estimates go unanswered.", 1],
  ["AI consulting", "Pick one task worth trying first and define how you’ll measure success.", 2],
  ["Custom assistants", "Draft answers using your own service guide and pricing rules.", 1],
  ["Reports and dashboards", "Get a weekly email with sales trends and unusual changes.", 1],
  ["Software integrations", "Move invoice details from your inbox to your accounting software.", 0],
  ["Team workshops", "Practice reviewing AI drafts together using sample customer requests.", 2],
] as const;
const faqs = [
  [
    "How much will it cost?",
    "The first 30 minutes are free. We’ll explain the setup price and any recurring software fees before you decide.",
  ],
  [
    "Will I need new software?",
    "We start with what you use today. If another tool could help, we’ll show you why and what it costs.",
  ],
  [
    "Do I need to know anything about AI?",
    "Just bring an example of a task that slows you down. We can walk through it at your office or over video.",
  ],
  [
    "Who controls what AI can do?",
    "Together we decide what information each tool can access, where it goes and which actions need your approval.",
  ],
  [
    "Can we work together outside Phoenix?",
    "Yes. We meet in person across the Valley and work remotely by video anywhere else.",
  ],
  [
    "How long will it take?",
    "We’ll give you a timeline after reviewing the task, the software involved and what we need to test.",
  ],
];
function Index() {
  return (
    <div id="top">
      <style>{styles}</style>
      <div className="ct">
        <header className="ct-wrap ct-row">
          <a href="#top" className="ct-brand">
            <img src={logo.url} alt="" />
            CamelTech
          </a>
          <nav>
            <a href="#what-we-do">What we do</a>
            <a href="#help">Services</a>
            <a href="#savings">Calculator</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="ct-btn" href="#contact">
            Say hello <ArrowRight size={16} />
          </a>
        </header>
        <div className="ct-hero">
          <div className="ct-wrap ct-hero-content">
            <div>
              <small>
                <MapPin size={16} /> Phoenix, Arizona
              </small>
              <h1>We put AI to work for your business</h1>
              <h2 className="ct-hero-description">
                CamelTech gives small and growing businesses access to the same AI and automation
                capabilities as larger companies. From customer communication to financial reporting,
                we build practical solutions without the complexity or cost of an in-house technology
                team.
              </h2>
              <a className="ct-btn" href="#contact">
                Request a free consult <ArrowRight size={18} />
              </a>
              <div className="ct-trust">
                {["30 minute free consult", "Upfront pricing", "In person or online"].map((t) => (
                  <span key={t}>
                    <Check size={16} />
                    {t}
                  </span>
                ))}
              </div>
            </div>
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
        <div className="ct-tools">
          <small>Tools you might already use</small>
          <div>
            {[
              { name: "Gmail", logo: gmailLogo, wordmark: false },
              { name: "QuickBooks", logo: quickbooksLogo, wordmark: true },
              { name: "Google Sheets", logo: sheetsLogo, wordmark: false },
              { name: "HubSpot", logo: hubspotLogo, wordmark: true },
              { name: "Excel", logo: excelLogo, wordmark: false },
              { name: "Slack", logo: slackLogo, wordmark: false },
            ].map((tool) => (
              <span className="ct-tool" key={tool.name}>
                <img
                  src={tool.logo.url}
                  alt={tool.name}
                  width={tool.wordmark ? 128 : 32}
                  height={32}
                  loading="lazy"
                  className={tool.wordmark ? "ct-tool-wordmark" : "ct-tool-icon"}
                />
                {!tool.wordmark && <strong aria-hidden="true">{tool.name}</strong>}
              </span>
            ))}
          </div>
        </div>
        <section id="what-we-do" className="ct-wrap ct-what">
          <div className="ct-what-intro">
            <small>What we do</small>
            <h2>Practical AI help. Built around your business.</h2>
            <p>We connect the tools you already use, take repetitive work off your plate, and help your team put AI to use with confidence.</p>
          </div>
          <div className="ct-pillars">
            {pillars.map(({ id, title, text, icon: Icon }) => (
              <div className="ct-pillar" id={id} key={id}>
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="help" className="ct-wrap">
          <small>Services</small>
          <h2>How we can help</h2>
          <div className="ct-list">
            {services.map(([title, text, i]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <a
                  href={`#${pillars[i]!.id}`}
                >
                  Explore: {pillars[i]!.title} <ArrowRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>
        <Calculator />
        <section id="how" className="ct-wrap ct-grid">
          <div>
            <small>Working together</small>
            <h2>Start with one task.</h2>
            {[
              "Show me how you do it today.",
              "Review a plan, price and timeline.",
              "Test a working version together.",
              "Walk your team through it step by step.",
            ].map((s, i) => (
              <p key={s}>
                <b>0{i + 1}　</b>
                {s}
              </p>
            ))}
          </div>
          <article>
            <small>Meet your local consultant</small>
            <h2>Hi, I’m Grady.</h2>
            <p>
              I’ve worked in operations, data analytics and software. I know what it’s like to spend
              Monday morning piecing a report together when customers are waiting.
            </p>
            <p>
              I’ll sit down with you and find the simplest way to get that time back. If a
              spreadsheet solves the problem, that’s what I’ll recommend.
            </p>
            <a href="#contact">
              Let’s meet over coffee <ArrowRight size={16} />
            </a>
          </article>
        </section>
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
            <img src={logo.url} alt="" className="mx-auto mb-6 h-16 w-auto brightness-0 invert" />
            <h2 className="text-3xl font-semibold md:text-4xl">Let's find your first time-saver</h2>
            <p className="mx-auto mt-4 max-w-xl opacity-90">
              A free 30-minute chat — in person anywhere around the Valley, or by video call. No
              technical knowledge needed, and no obligation — just ideas you can use.
            </p>
            <ContactForm />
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
.ct nav,.ct-trust,.ct-tools div{display:flex;gap:26px;flex-wrap:wrap}
.ct nav a{font-size:15px;color:inherit}
.ct .ct-brand{font:700 24px Fraunces,Georgia,serif;color:inherit}
.ct-brand img{width:107px}
.ct-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ct .ct-btn{background:#195fac;color:white;border-radius:32px;padding:15px 23px;font-size:16px;box-shadow:0 4px 0 #123f73}
.ct header .ct-btn{padding:10px 18px;font-size:14px}
.ct .ct-btn:hover{background:#104982;text-decoration:none}
.ct-link{margin:14px;font-size:15px;border-bottom:1px solid}
.ct-grid{display:grid;grid-template-columns:1.06fr 1fr;align-items:center;gap:6%}
.ct-grid>*{min-width:0}
.ct-hero{padding-top:56px;background:linear-gradient(#fffaf0 65%,#ffe8c9)}
.ct-hero-content{text-align:center}
.ct .ct-hero-content h1{max-width:900px;margin:19px auto 24px}
.ct-hero-content .ct-trust{justify-content:center}
.ct-hero>svg{display:block;width:100%;height:clamp(80px,10vw,165px);margin-top:16px}
.ct small{font-size:12px;text-transform:uppercase;letter-spacing:1.5px}
.ct h1,.ct h2,.ct h3{font:600 clamp(42px,5.65vw,76px)/1.06 Fraunces,Georgia,serif;letter-spacing:-.045em;margin:19px 0}
.ct h1 em,.ct b{color:#185ba6}
.ct h2{font-size:clamp(33px,4vw,50px);margin-bottom:32px}
.ct h3{font-size:25px;letter-spacing:-.025em;margin:10px 0 20px}
.ct p{margin:0 0 20px}
.ct h2.ct-hero-description{max-width:800px;font:400 19px/1.55 Nunito,system-ui,sans-serif;letter-spacing:normal;margin:0 auto 25px}
.ct-trust{margin-top:26px;gap:14px}
.ct-trust span{color:#34594f;font-size:13px}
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
.ct-tools{text-align:center;background:white;padding:32px 5%}
.ct-tools div{justify-content:center;gap:14px 5%;margin-top:16px;color:#475e75;font-size:20px}
.ct-tool{display:inline-flex;align-items:center;gap:9px;min-height:40px}
.ct-tool img{display:block;flex-shrink:0;object-fit:contain}
.ct-tool-icon{width:32px;height:32px}
.ct-tool-wordmark{width:128px;height:32px}
.ct section{padding:64px 0}
.ct-what-intro{text-align:center;max-width:760px;margin:0 auto 48px}
.ct-what-intro h2{margin-bottom:22px}
.ct-what-intro p{max-width:680px;margin:0 auto}
.ct-pillars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:48px}
.ct-pillar{scroll-margin-top:32px}
.ct-pillar>svg{color:#175ba5;display:block;margin-bottom:20px}
.ct-pillar h3{margin:0 0 14px;line-height:1.2}
.ct-pillar p{margin:0}
.ct-list{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ct article{display:flex;flex-direction:column;align-items:start}
.ct article a{margin-top:auto;font-size:15px}
.ct-result{background:#164e87;color:white;padding:10%;border-radius:24px}
.ct-result a,.ct-result small{color:#ffdcac}
.ct-result h2{overflow-wrap:anywhere}
.ct label{display:block;margin-bottom:18px;font-weight:600}
.ct input{width:100%;accent-color:#195fac;cursor:pointer}
.ct #faq{max-width:760px}
.ct details{border-top:1px solid #dad6ca}
.ct summary{cursor:pointer;padding:19px 0;font-weight:bold}
@media(max-width:1000px){.ct nav{display:none}.ct-grid{grid-template-columns:1fr;gap:38px}.ct-wrap{max-width:670px}.ct-list{grid-template-columns:1fr 1fr}.ct-hero{padding-top:30px}.ct h1{font-size:clamp(38px,10.4vw,66px)}}
@media(max-width:560px){.ct-list{grid-template-columns:1fr}.ct-demo{padding:15px}.ct-tabs button{font-size:12px;padding:8px 3px}.ct-brand img{width:64px}.ct .ct-brand{font-size:19px}.ct header .ct-btn{padding:9px 12px}.ct section{padding:38px 0}.ct-pillars{grid-template-columns:1fr;gap:36px}.ct-what-intro{margin-bottom:36px}.ct-trust{gap:7px}.ct-link{margin:18px 6px}.ct small{font-size:10px}.ct h2.ct-hero-description{font-size:17px}.ct-tools div{font-size:16px}.ct-demo small{letter-spacing:.7px}}
`;
