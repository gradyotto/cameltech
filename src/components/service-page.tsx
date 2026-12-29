import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from './site-header';
import { PhoenixLandscape } from './phoenix-landscape';
import { BookingLink } from './booking-link';
import { operationsReview, services, type JourneyPath } from '@/lib/services';

export function ServicePage({path}: {path:JourneyPath}) {
 const service=services[path];
 return <div className="ct"><SiteHeader/><main><section className="ct-wrap ct-service-page">
  <small>{service.label} · {service.name}</small><h1>{service.headline}</h1><p>{service.pitch}</p><BookingLink className="ct-btn" location="service">Book a 20-minute call <ArrowRight size={17}/></BookingLink>
  <div className="ct-offer"><small>Who this is for</small><h2>{service.statement}</h2><p>{service.supporting}</p></div>
  <div className="ct-offer"><small>Step 1 · Free 20-minute call</small><h2>Start with the problem, not a pitch.</h2><p>We talk through the manual work, the tools you use and whether CamelTech can help. If there’s a fit, the next step is an Operations Review.</p></div>
  <div className="ct-offer"><small>Step 2 · Paid {operationsReview.name}</small><h2>{operationsReview.name} · {operationsReview.duration}</h2><ul>{operationsReview.deliverables.map(item=><li key={item}>{item}</li>)}</ul><p className="ct-magnet"><b>{operationsReview.priceLine}</b> The review is useful on its own; you decide whether to build.</p><Link to="/operations-review">See the full Operations Review <ArrowRight size={16}/></Link></div>
  <div className="ct-offer"><small>Step 3 · Build</small><h2>{service.offer}</h2><ul>{service.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div>
  <div className="ct-offer"><small>{service.tagline}</small><h2>{service.label} services</h2><ul className="ct-offerings-list">{service.offerings.map(item=><li key={item}>{item}</li>)}</ul></div>
  <div className="ct-offer"><small>Practical example · Not a client story</small><h2>What this can look like</h2><p>{service.sample}</p></div>
  <div className="ct-offer"><small>Training and recommended support</small><h2>Your team knows how to run it.</h2><p>Every project includes training and documentation. Recommended ongoing support includes a monthly report showing hours saved and ongoing team training. Support terms are agreed separately.</p></div>
  <div className="ct-offer"><h2>What’s in scope?</h2><p>{service.boundary}</p></div>
  <div className="ct-offer"><h2>{service.faq}</h2><p>{service.answer}</p><BookingLink className="ct-btn" location="service">Book a 20-minute call</BookingLink></div>
 </section><div className="ct-hero"><PhoenixLandscape/></div></main><footer className="ct-footer">CamelTech · Based in Phoenix · In person or online</footer></div>;
}
