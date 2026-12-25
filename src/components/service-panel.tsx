import { Link } from '@tanstack/react-router';
import { ArrowRight, Check } from 'lucide-react';
import { services, type JourneyPath } from '@/lib/services';
import { ConsultationLink } from './consultation-link';
export function ServicePanel({ path, selected }: { path: JourneyPath; selected: boolean }) {
  const service = services[path];
  return <section className="ct-wrap ct-service-panel" aria-label="Your starting point"><div className="ct-panel" key={path}>
    <div><small>{selected ? `Your starting point · ${service.label}` : `Featured starting point · ${service.label}`}</small><h2 id="service-heading" tabIndex={-1}>{service.headline}</h2><p>{service.pitch}</p>
    <p className="ct-magnet"><b>{service.leadMagnet}</b> Ask for it when you request your consultation.</p>
    <div className="ct-actions"><ConsultationLink interest={selected ? path : 'unsure'} location="panel" className="ct-btn">{selected ? service.cta : 'Request a free consultation'} <ArrowRight size={16}/></ConsultationLink><Link to={service.route}>More about {service.name} <ArrowRight size={16}/></Link></div></div>
    <div className="ct-deliverables"><small>{service.offer}</small><ul>{service.deliverables.map(item => <li key={item}><Check size={18} aria-hidden="true"/><span>{item}</span></li>)}</ul></div>
    <div className="ct-offerings"><small>{service.label} · {service.tagline}</small><ul className="ct-offerings-list">{service.offerings.map(item => <li key={item}>{item}</li>)}</ul></div>
  </div></section>;
}
