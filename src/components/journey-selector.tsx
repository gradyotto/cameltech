import { Check, ArrowRight } from 'lucide-react';
import { pathKeys, services, type JourneyPath } from '@/lib/services';
import { ConsultationLink } from './consultation-link';
import { PillarArt } from './pillar-art';
export function JourneySelector({ selected, choose }: { selected: JourneyPath | undefined; choose: (path: JourneyPath) => void }) {
  return <section id="help" className="ct-wrap ct-journey">
    <div className="ct-section-intro"><h2>How far do you want to take AI?</h2><p>Whether you’re just getting started or ready to go all-in, we’ll meet you where you are.</p></div>
    <div className="ct-paths">{pathKeys.map(path => { const service = services[path]; return <button key={path} type="button" className="ct-pillar" aria-pressed={selected===path} onClick={() => choose(path)}>
      {selected===path && <span className="ct-pillar-check" aria-hidden="true"><Check size={16} strokeWidth={3}/></span>}
      <PillarArt path={path}/>
      <span className="ct-pillar-title">{service.title}</span>
      <span className="ct-pillar-sub">{service.statement}</span>
      <span className="ct-pillar-text">{service.supporting}</span>
      <span className="ct-pillar-cta">{service.name} <ArrowRight size={17} aria-hidden="true"/></span>
    </button>; })}</div>
    <p className="ct-unsure"><ConsultationLink location="selector">Not sure? Tell Grady what’s slowing you down.</ConsultationLink></p>
  </section>;
}
