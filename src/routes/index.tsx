import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/arcadia_logo_blue.png.asset.json";

const TITLE = "CamelTech — Friendly AI help for Phoenix small businesses";
const DESC =
  "A Phoenix-based team helping small and growing businesses save hours every week by automating everyday tasks with AI — explained in plain language, no tech skills needed.";

export const Route = createFileRoute("/")({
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

const helps = [
  { emoji: "📬", title: "Inbox & customer replies", text: "Answer common questions instantly and route the rest to the right person — politely, in your voice." },
  { emoji: "🧾", title: "Invoices & paperwork", text: "Pull details from receipts, forms and emails straight into your spreadsheets or accounting tool." },
  { emoji: "📅", title: "Scheduling & follow-ups", text: "Booking reminders, thank-you notes and check-ins that send themselves, right on time." },
  { emoji: "📊", title: "Simple weekly reports", text: "A clear summary of how the week went, written for humans, waiting for you every Monday." },
];

const steps = [
  { n: "1", title: "A friendly chat", text: "Over coffee or at your shop, tell us how your days look. No jargon, no pressure — just a conversation about what slows you down." },
  { n: "2", title: "A clear, simple plan", text: "We suggest a few small wins, explain them in plain English, and give you an honest price up front." },
  { n: "3", title: "We set it up with you", text: "We build it, test it, and show your team in person how it works. You stay in control the whole time." },
];

const faqs = [
  { q: "We're not in Phoenix — can we still work together?", a: "Absolutely! We love working face to face with Valley businesses, but we happily work with businesses anywhere over video calls and screen sharing." },
  { q: "Do I need to be good with technology?", a: "Not at all. If you can send an email, you're ready. We handle the technical side and teach you only what's useful." },
  { q: "Will AI replace my team?", a: "Our goal is the opposite: take the boring, repetitive tasks off your team's plate so they can focus on customers and the work they enjoy." },
  { q: "Is my business information safe?", a: "Yes. We use trusted tools, keep your data private, and walk you through exactly where your information goes." },
  { q: "How quickly will I see results?", a: "Most clients have their first time-saver running within a couple of weeks." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img src={logo.url} alt="" className="h-8 w-auto shrink-0" />
          <span className="truncate font-display text-xl font-semibold">CamelTech</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-muted-foreground md:flex">
          <a href="#help" className="hover:text-foreground">How we help</a>
          <a href="#how" className="hover:text-foreground">How it works</a>
          <a href="#faq" className="hover:text-foreground">Questions</a>
        </nav>
        <a href="#contact" className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:opacity-90">
          Say hello
        </a>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 text-center md:pt-20">
          <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
            🌵 Phoenix-based AI help for local small businesses
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Spend less time on busywork, and more on what you love.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            CamelTech is a friendly Phoenix team that helps small and growing businesses put AI to work on everyday tasks. We come to you, explain everything in plain language and set it up right alongside you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-md transition hover:opacity-90">
              Book a free, no-pressure chat
            </a>
            <a href="#how" className="rounded-full border border-border bg-card px-7 py-3.5 font-bold transition hover:bg-muted">
              See how it works
            </a>
          </div>
          <img src={logo.url} alt="CamelTech mountain logo" fetchPriority="high" className="mx-auto mt-16 w-full max-w-3xl" />
        </section>

        <section id="help" className="bg-sky py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-semibold md:text-4xl">Little helpers for the jobs nobody loves</h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              You don't need a big tech budget. Here are a few of the everyday tasks we commonly take off our clients' hands.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {helps.map((h) => (
                <div key={h.title} className="rounded-2xl bg-card p-6 shadow-sm">
                  <div className="text-3xl" aria-hidden>{h.emoji}</div>
                  <h3 className="mt-4 text-lg font-semibold">{h.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{h.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-semibold md:text-4xl">Three easy steps, at your pace</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-peach font-display text-2xl font-semibold text-accent-foreground">{s.n}</div>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="grid items-center gap-10 rounded-3xl bg-accent p-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold text-accent-foreground md:text-4xl">Your neighbors in Phoenix</h2>
              <p className="mt-4 text-accent-foreground">
                We're a local team, and we believe new technology is easier with a real person beside you. We'll visit your office, shop or kitchen table anywhere around the Valley, learn how you work, and set things up together.
              </p>
            </div>
            <ul className="space-y-4 text-accent-foreground">
              <li className="rounded-2xl bg-card p-5"><strong>🤝 Hands-on and in person</strong><br /><span className="text-sm text-muted-foreground">Face-to-face visits across Phoenix, Scottsdale, Tempe, Mesa and nearby.</span></li>
              <li className="rounded-2xl bg-card p-5"><strong>🌎 Outside Phoenix? Still welcome</strong><br /><span className="text-sm text-muted-foreground">Not local? We'll gladly work with you over friendly video calls.</span></li>
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-20">
          <figure className="rounded-3xl bg-secondary p-10 text-center">
            <blockquote className="font-display text-2xl leading-snug text-secondary-foreground md:text-3xl">
              “I was nervous about AI. They made it feel easy, and now I get my Friday afternoons back.”
            </blockquote>
            <figcaption className="mt-5 text-sm font-semibold text-muted-foreground">— Example client, local bakery owner</figcaption>
          </figure>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-6 pb-20">
          <h2 className="text-center text-3xl font-semibold md:text-4xl">Questions people often ask</h2>
          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer list-none font-bold">
                  <span className="mr-2 text-primary group-open:hidden">+</span>
                  <span className="mr-2 hidden text-primary group-open:inline">–</span>
                  {f.q}
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="px-6 pb-24">
          <div className="mx-auto max-w-4xl rounded-3xl bg-primary px-8 py-14 text-center text-primary-foreground">
            <h2 className="text-3xl font-semibold md:text-4xl">Let's find your first time-saver</h2>
            <p className="mx-auto mt-4 max-w-xl opacity-90">
              A free 30-minute chat — in person anywhere around the Valley, or by video call. No technical knowledge needed, and no obligation — just ideas you can use.
            </p>
            <a href="mailto:hello@cameltech.com" className="mt-8 inline-block rounded-full bg-background px-8 py-3.5 font-bold text-foreground transition hover:opacity-90">
              hello@cameltech.com
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} CamelTech · Proudly based in Phoenix, AZ
      </footer>
    </div>
  );
}
