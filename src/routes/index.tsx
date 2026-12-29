import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { JourneySelector } from '@/components/journey-selector';
import { SiteHeader } from '@/components/site-header';
import { PhoenixLandscape } from '@/components/phoenix-landscape';
import { Calculator } from '@/components/savings-calculator';
import { ConsultationLink } from '@/components/consultation-link';
import { BookingLink } from '@/components/booking-link';
import { ToolsStrip } from '@/components/tools-strip';

export const Route=createFileRoute('/')({
  staticData:{sitemap:true},
  head:()=>({meta:[
    {title:'CamelTech | AI automation for home service, trade and professional firms in Phoenix'},
    {name:'description',content:'CamelTech helps home service companies, contractors and professional firms follow up on estimates, reduce manual office work and build practical AI systems around the tools they already use.'},
    {property:'og:title',content:'CamelTech | Practical AI systems for service businesses'},
    {property:'og:description',content:'Book a free 20-minute call, then get a clear Operations Review and fixed-price build plan.'},
    {property:'og:type',content:'website'},
    {name:'twitter:card',content:'summary_large_image'},
  ],links:[{rel:'canonical',href:'https://cameltech.ai/'}]}),
  component:Index,
});

const steps = [
  ['Free 20-minute call.', 'We talk through the problem and whether we can help. No pitch deck.'],
  ['Paid Operations Review (2–3 weeks).', 'We interview the people who do the work, map the process and put a yearly cost on the manual work. You get a prioritized build plan with a fixed price.'],
  ['Build.', 'Delivered in phases—data, then automations, then AI where it helps, then the screens your team uses—with progress shown every week.'],
  ['Train and support.', 'Your team is trained on everything we build. Recommended ongoing support includes a monthly report showing hours saved.'],
] as const;

const faqs = [
  ['What does it cost?', 'The first call is free. The Operations Review and any build are fixed-price, agreed before we start, so there are no surprise invoices.'],
  ['We’re already trying to build AI stuff ourselves.', 'Great, we can help. We’ll map where it pays off, set guardrails, train your team, and make sure someone owns and maintains what gets built.'],
  ['Do we have to switch software?', 'No. We build inside the tools you already use.'],
  ['Who is this for?', 'Home service companies, trades and contractors, and professional service firms. If you’re something else, book a call anyway.'],
  ['What information can AI access?', 'Together we decide what information each tool can access, where it goes and who has permission to use it. We can start with fictional or redacted examples.'],
  ['Who approves what AI does?', 'You do. Sending messages, making purchases or changing records can stay behind an approval step.'],
  ['Can we meet if I’m outside Phoenix?', 'Yes. We work in person around Phoenix and remotely by video. No technical background is needed.'],
] as const;

function Index(){
 return <div className="ct" id="top"><SiteHeader/><main>
  <div className="ct-hero"><div className="ct-wrap ct-hero-content"><small>AI help for home service companies, contractors and professional firms · Phoenix, AZ</small><h1>We make AI work for your business.</h1><h2 className="ct-hero-description">Whether you're exploring AI for the first time, using it every day, or ready to transform how your business operates, CamelTech meets you where you are and takes you where you want to go.</h2><div className="ct-hero-actions"><BookingLink className="ct-btn" location="hero">Book a 20-minute call <ArrowRight size={17}/></BookingLink><Link to="/" hash="how-it-works">See how it works</Link></div></div><PhoenixLandscape/></div>
  <section id="how-it-works" className="ct-wrap ct-how"><div><small>Working together</small><h2>Know what to build before you pay to build it.</h2><p>Every project starts with a clear review and a fixed-price plan. Every project includes training for your team.</p><Link to="/operations-review">See what the Operations Review includes <ArrowRight size={16}/></Link></div><ol>{steps.map(([title,text],i)=><li key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></section>
  <JourneySelector/>
  <Calculator/>
  <section id="about" className="ct-wrap ct-about"><div className="ct-about-art" aria-hidden="true"><PhoenixLandscape/><span>Phoenix, Arizona</span></div><div><small>Meet Grady</small><h2>Hi, I’m Grady.</h2><p>I’ve spent about seven years building tools and scaling operations inside high-growth startups: I scaled a delivery operation 8x, from 300 to 2,500+ orders a day, and rolled out reporting across every business unit at a distribution company. I work in SQL, Python and modern AI tools, and I run my own AI assistants day to day. CamelTech is how I bring that to service businesses in Phoenix and beyond.</p><BookingLink location="about">Book a 20-minute call <ArrowRight size={16}/></BookingLink></div></section>
  <ToolsStrip/>
  <section id="faq" className="ct-wrap ct-faq"><small>A few things you might be wondering</small><h2>Common questions</h2>{faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
  <section id="contact" className="ct-wrap"><div className="ct-contact"><small>Let’s find your next step</small><h2>What’s one task you’d like to make easier?</h2><p>Book a free 20-minute call. If there’s a fit, the next step is a paid Operations Review with a fixed-price build plan.</p><div className="ct-hero-actions"><BookingLink className="ct-btn" location="closing">Book a 20-minute call <ArrowRight size={16}/></BookingLink><ConsultationLink location="closing">Prefer to write? Send a note</ConsultationLink></div></div></section>
 </main><footer className="ct-footer">© {new Date().getFullYear()} CamelTech · Proudly based in Phoenix, AZ</footer></div>;
}
