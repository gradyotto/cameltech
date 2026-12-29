import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { BookingLink } from '@/components/booking-link';
import { PhoenixLandscape } from '@/components/phoenix-landscape';

export const Route = createFileRoute('/home-services')({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: 'AI automation for home service companies | CamelTech' },
    { name: 'description', content: 'Estimate follow-up, missed-call text-back, invoice entry and simple reporting for home service companies, built inside the tools you already use.' },
    { property: 'og:title', content: 'Every open estimate gets followed up | CamelTech' },
    { property: 'og:description', content: 'Practical AI systems for HVAC, plumbing, electrical, roofing, landscaping and other home service companies.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://cameltech.ai/home-services' }] }),
  component: HomeServicesPage,
});

const faqs = [
  ['Do I need new software?', 'No. We build inside the CRM, field service software and office tools you already use.'],
  ['Will it text customers without us knowing?', 'No. You approve the messages and the rules. Customer communication can stay behind an office approval step.'],
  ['How long does it take?', 'The Operations Review takes 2–3 weeks. Build timing depends on the agreed phases and is included in your fixed-price plan.'],
] as const;

function HomeServicesPage() {
  return <div className="ct"><SiteHeader/><main><section className="ct-wrap ct-service-page">
    <small>Home services · Phoenix and online</small><h1>Every open estimate gets followed up, without anyone remembering to.</h1><p>For HVAC, plumbing, electrical, roofing, landscaping and other home service companies. Built into the CRM or field service software you already use, including Jobber, Housecall Pro, ServiceTitan and QuickBooks.</p><BookingLink className="ct-btn" location="home-services">Book a 20-minute call <ArrowRight size={17}/></BookingLink>
    <div className="ct-offer"><small>The problems you already know</small><h2>Good work shouldn’t get lost in the office.</h2><ul><li>Quotes die after the site visit because nobody has time to follow up.</li><li>Missed calls turn into missed jobs.</li><li>Office staff retype job and invoice details between systems.</li><li>There’s no simple view of close rate by technician or job type.</li></ul></div>
    <div className="ct-offer"><small>What we build</small><h2>Follow-up and office work that keep moving.</h2><ul><li>Estimate follow-up sequences the office approves.</li><li>Missed-call text-back with rules your team controls.</li><li>Job and invoice entry prepared for review.</li><li>A simple close-rate and revenue dashboard.</li></ul></div>
    <div className="ct-offer"><small>How it works</small><h2>Call, review, build, train.</h2><p>Start with a free 20-minute call. If there’s a fit, the paid Operations Review takes 2–3 weeks and gives you a process map, yearly cost estimate and fixed-price build plan. Builds are delivered in phases, and every project includes training.</p><Link to="/operations-review">See the Operations Review <ArrowRight size={16}/></Link></div>
    <div className="ct-offer"><small>Common questions</small>{faqs.map(([question, answer]) => <div key={question}><h2>{question}</h2><p>{answer}</p></div>)}</div>
    <div className="ct-offer"><small>Start with one problem</small><h2>Which jobs are slipping through today?</h2><BookingLink className="ct-btn" location="home-services">Book a 20-minute call</BookingLink></div>
  </section><div className="ct-hero"><PhoenixLandscape/></div></main><footer className="ct-footer">CamelTech · Based in Phoenix · In person or online</footer></div>;
}
