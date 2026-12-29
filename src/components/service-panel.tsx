import { Link } from '@tanstack/react-router';
import { ArrowRight, Check } from 'lucide-react';
import { operationsReview, services, type JourneyPath } from '@/lib/services';
import { BookingLink } from './booking-link';

export function ServicePanel({ path }: { path: JourneyPath; selected?: boolean }) {
  const service = services[path];
  return <section className="ct-wrap ct-service-panel" aria-label="Service starting point"><div className="ct-panel">
    <div><small>{service.label} · {service.name}</small><h2 id="service-heading" tabIndex={-1}>{service.headline}</h2><p>{service.pitch}</p>
    <p className="ct-magnet"><b>{operationsReview.name}</b> Every build starts with the same paid review after a free 20-minute call.</p>
    <div className="ct-actions"><BookingLink location="panel" className="ct-btn">Book a 20-minute call <ArrowRight size={16}/></BookingLink><Link to={service.route}>More about {service.name} <ArrowRight size={16}/></Link></div></div>
    <div className="ct-deliverables"><small>{service.offer}</small><ul>{service.deliverables.map(item => <li key={item}><Check size={18} aria-hidden="true"/><span>{item}</span></li>)}</ul></div>
    <div className="ct-offerings"><small>{service.label} · {service.tagline}</small><ul className="ct-offerings-list">{service.offerings.map(item => <li key={item}>{item}</li>)}</ul></div>
  </div></section>;
}
