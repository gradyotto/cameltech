import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { pathKeys, services } from '@/lib/services';
import { ConsultationLink } from './consultation-link';
import { PillarArt } from './pillar-art';

export function JourneySelector() {
  return <section id="what-we-build" className="ct-wrap ct-journey">
    <div className="ct-section-intro"><small>What we build</small><h2>Three ways to put the plan into practice.</h2><p>Your Operations Review identifies the right starting point. That might mean training your team, connecting a workflow or building a custom system.</p></div>
    <div className="ct-paths">{pathKeys.map(path => { const service = services[path]; return <Link key={path} to={service.route} className="ct-pillar">
      <PillarArt path={path}/>
      <span className="ct-pillar-title">{service.title}</span>
      <span className="ct-pillar-sub">{service.statement}</span>
      <span className="ct-pillar-text">{service.supporting}</span>
      <span className="ct-pillar-cta">More about {service.name} <ArrowRight size={17} aria-hidden="true"/></span>
    </Link>; })}</div>
    <p className="ct-unsure"><ConsultationLink location="selector">Not sure? Tell us what’s slowing you down.</ConsultationLink></p>
  </section>;
}
