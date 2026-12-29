import { createFileRoute } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { BookingLink } from '@/components/booking-link';
import { operationsReview } from '@/lib/services';

export const Route = createFileRoute('/operations-review')({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: 'Operations Review | CamelTech' },
    { name: 'description', content: 'A paid 2–3 week Operations Review maps your process, estimates the yearly cost of manual work and delivers a prioritized fixed-price build plan.' },
    { property: 'og:title', content: 'Know what to build before you pay to build it | CamelTech' },
    { property: 'og:description', content: 'A process map, yearly cost estimate, prioritized build plan and training and support plan.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://cameltech.ai/operations-review' }] }),
  component: OperationsReviewPage,
});

function OperationsReviewPage() {
  return <div className="ct"><SiteHeader/><main><section className="ct-wrap ct-service-page">
    <small>Paid Operations Review · {operationsReview.duration}</small><h1>Know what to build before you pay to build it.</h1><p>You shouldn’t pay to automate the wrong thing. The Operations Review shows how the work runs today, what the manual work costs and which build is worth doing first.</p><BookingLink className="ct-btn" location="operations-review">Book a 20-minute call <ArrowRight size={17}/></BookingLink>
    <div className="ct-offer"><small>Who we talk to</small><h2>The people doing the work.</h2><p>We interview the people who handle the estimates, invoices, scheduling, documents or reports—not just the owner. Their daily steps show where the real delays and rework happen.</p></div>
    <div className="ct-offer"><small>What we look at</small><h2>Process, tools, data and approvals.</h2><p>We map the process, the tools you already use, the information each step needs, who approves the work, how long it takes and what it costs.</p></div>
    <div className="ct-offer"><small>What you get</small><h2>A useful plan, even if you don’t build with us.</h2><ul>{operationsReview.deliverables.map(item => <li key={item}>{item}</li>)}</ul><p className="ct-magnet"><b>{operationsReview.priceLine}</b> No dollar figure is published; the price is agreed before the review starts.</p></div>
    <div className="ct-offer"><small>What happens next</small><h2>You decide whether to build.</h2><p>The review is useful on its own. If you approve a build, it is delivered in phases with training for your team. Recommended ongoing support includes monthly reporting and ongoing training.</p><BookingLink className="ct-btn" location="operations-review">Book a 20-minute call</BookingLink></div>
  </section></main><footer className="ct-footer">CamelTech · Based in Phoenix · In person or online</footer></div>;
}
