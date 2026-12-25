import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from './site-header';
import { PhoenixLandscape } from './phoenix-landscape';
import { ConsultationLink } from './consultation-link';
import { services, type JourneyPath } from '@/lib/services';
export function ServicePage({path}: {path:JourneyPath}) {
 const service=services[path];
 return <div className="ct"><SiteHeader interest={path}/><main><section className="ct-wrap ct-service-page"><small>{service.label} · {service.name}</small><h1>{service.headline}</h1><p>{service.pitch}</p><ConsultationLink className="ct-btn" interest={path} location="service">{service.cta} <ArrowRight size={17}/></ConsultationLink><div className="ct-offer"><small>What we’ll work on together</small><h2>{service.offer}</h2><ul>{service.deliverables.map(item=><li key={item}>{item}</li>)}</ul></div><div className="ct-offer"><small>Sample project · Not a client story</small><h2>A practical example</h2><p>{service.sample}</p><Link to="/" search={{path}} hash="demo">See the interactive comparison <ArrowRight size={16}/></Link></div><div className="ct-offer"><h2>What’s in scope?</h2><p>{service.boundary}</p><p>Project scope, costs and approval steps are agreed before we build. The free consultation is a starting conversation, not a finished technical design.</p></div><div className="ct-offer"><h2>{service.faq}</h2><p>{service.answer}</p><ConsultationLink className="ct-btn" interest={path} location="service">{service.cta}</ConsultationLink></div></section><div className="ct-hero"><PhoenixLandscape/></div></main><footer className="ct-footer">CamelTech · Based in Phoenix · In person or online</footer></div>;
}
