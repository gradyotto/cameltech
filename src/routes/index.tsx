import { createFileRoute } from '@tanstack/react-router';
import { MapPin, ArrowRight } from 'lucide-react';
import { JourneySelector } from '@/components/journey-selector';
import { ServicePanel } from '@/components/service-panel';
import { JourneyDemo } from '@/components/journey-demo';
import { SiteHeader } from '@/components/site-header';
import { PhoenixLandscape } from '@/components/phoenix-landscape';
import { Calculator } from '@/components/savings-calculator';
import { ConsultationLink } from '@/components/consultation-link';
import { parseJourneySearch, services, type JourneyPath, type Scenario } from '@/lib/services';
import { capturePostHog } from '@/lib/posthog';
export const Route=createFileRoute('/')({
  validateSearch: parseJourneySearch,
  staticData:{sitemap:true},
  head:()=>({meta:[{title:'CamelTech — AI help, built around your business'},{name:'description',content:'AI consulting and training, workflow automation and custom AI development. Friendly, practical help in Phoenix and online.'},{property:'og:title',content:'CamelTech — We make AI work for your business.'},{property:'og:description',content:'Find your starting point with AI. Practical tools, connected workflows and custom software, with hands-on team support.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}],links:[{rel:'canonical',href:'https://cameltech.ai/'}]}),component:Index,
});
const faqs=[
 ['How much will it cost?','The first 30 minutes are free. We agree on the project scope, setup price and any ongoing software costs before you decide.'],
 ['Will this work with my current software?','We start with what you use today and confirm integration access before planning a connection. Any new subscription is discussed first.'],
 ['What information can AI access?','Together we decide what information each tool can access, where it goes and who has permission to use it. We can start with fictional or redacted examples.'],
 ['Will you teach my team how to use it?','Yes. Hands-on practice, review checklists and operating instructions are part of the plan. You should know how to use and review the work, not just receive a tool.'],
 ['Who approves what AI does?','You do. We agree which steps require human review. Sending messages, making purchases or changing records can stay behind an approval step.'],
 ['What happens if a workflow needs support?','We agree on support and monitoring needs before the build. A failed step goes to a named person for review, with retry instructions and a manual fallback.'],
 ['Can we meet if I’m outside Phoenix?','Yes. We work in person around Phoenix and remotely by video. No technical background is needed.'],
];
function Index(){
 const search=Route.useSearch(); const navigate=Route.useNavigate(); const path=search.path??'daily'; const interest=search.path??'unsure'; const scenario=search.scenario??'inquiries';
 const choosePath=(next:JourneyPath)=>{if(next===search.path)return; void capturePostHog('ai_path_selected','/',{path:next}); void navigate({to:'.',search:prev=>({...prev,path:next}),resetScroll:false}).then(()=>{if(window.matchMedia('(max-width: 767px)').matches){const heading=document.getElementById('service-heading'); heading?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});heading?.focus({preventScroll:true});}});};
 const chooseScenario=(next:Scenario)=>{if(next===scenario)return;void capturePostHog('demo_selected','/',{path:interest,scenario:next});void navigate({to:'.',search:prev=>({...prev,scenario:next}),resetScroll:false});};
 return <div className="ct" id="top"><SiteHeader interest={interest}/><main>
  <div className="ct-hero"><div className="ct-wrap ct-hero-content"><small><MapPin size={15}/>Based in Phoenix · In person or online</small><h1>We make AI work for your business.</h1><h2 className="ct-hero-description">Whether you're exploring AI for the first time, using it every day, or ready to transform how your business operates, CamelTech meets you where you are and takes you where you want to go.</h2><div className="ct-hero-actions"><a href="#help" className="ct-btn">Find my starting point <ArrowRight size={17}/></a><ConsultationLink interest={interest} location="hero">Request a free consultation <ArrowRight size={15}/></ConsultationLink></div><p className="ct-reassurance">30 minutes with Grady. No technical background needed.</p></div><PhoenixLandscape/></div>
  <JourneySelector selected={search.path} choose={choosePath}/><p className="sr-only" role="status">{search.path ? `${services[path].label} selected. Your starting point and example have been updated.` : ''}</p><ServicePanel path={path} selected={Boolean(search.path)}/><JourneyDemo path={path} selected={Boolean(search.path)} scenario={scenario} choosePath={choosePath} chooseScenario={chooseScenario}/>
  <Calculator interest={interest}/>
  <section id="how" className="ct-wrap ct-how"><div><small>Working together</small><h2>How we work</h2><p>We agree on scope, ongoing costs and approval steps before we build.</p></div><ol>{['Show us the work','Agree on a plan and price','Try it together','Teach your team'].map((step,i)=><li key={step}><span>0{i+1}</span><h3>{step}</h3></li>)}</ol></section>
  <section id="about" className="ct-wrap ct-about"><div className="ct-about-art" aria-hidden="true"><PhoenixLandscape/><span>Phoenix, Arizona</span></div><div><small>Meet Grady</small><h2>Hi, I’m Grady.</h2><p>I’ve worked in operations, analytics and software. I know how much time disappears between a customer email, a spreadsheet and a report. I’ll sit down with you, learn how the work gets done and help you find the simplest fix.</p><ConsultationLink interest={interest} location="about">{search.path?services[path].cta:'Request a free consultation'} <ArrowRight size={16}/></ConsultationLink></div></section>
  <section id="faq" className="ct-wrap ct-faq"><small>A few things you might be wondering</small><h2>Common questions</h2>{faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>
  <section id="contact" className="ct-wrap"><div className="ct-contact"><small>Let’s find your next step</small><h2>What’s one task you’d like to make easier?</h2><p>Bring your questions. We’ll talk through your goal and find a practical starting point.</p><ConsultationLink className="ct-btn" interest={interest} location="closing">{search.path?services[path].cta:'Request a free consultation'} <ArrowRight size={16}/></ConsultationLink></div></section>
 </main><footer className="ct-footer">© {new Date().getFullYear()} CamelTech · Proudly based in Phoenix, AZ</footer></div>;
}
