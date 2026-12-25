import { NotebookPen, Cable, PanelsTopLeft, Check, ArrowRight } from 'lucide-react';
import { pathKeys, services, type JourneyPath } from '@/lib/services';
import { ConsultationLink } from './consultation-link';
const icons = { curious: NotebookPen, daily: Cable, 'all-in': PanelsTopLeft };
export function JourneySelector({ selected, choose }: { selected: JourneyPath | undefined; choose: (path: JourneyPath) => void }) {
  return <section id="help" className="ct-wrap ct-journey">
    <div className="ct-section-intro"><small>Three ways to put AI to work</small><h2>Where are you with AI today?</h2><p>Pick the one that sounds most like you. You can switch anytime.</p></div>
    <div className="ct-paths">{pathKeys.map((path, i) => { const service = services[path]; const Icon=icons[path]; return <button key={path} className="ct-path" aria-pressed={selected===path} aria-label={service.label} onClick={() => choose(path)}>
      <div className="ct-path-top"><span>{service.label}</span><span aria-hidden="true">{selected===path ? <Check size={20}/> : `0${i+1}`}</span></div>
      <Icon className="ct-path-art" size={44} strokeWidth={1.3} aria-hidden="true"/>
      <h3>{service.statement}</h3><p>{service.supporting}</p><span className="ct-path-service">{service.name} <ArrowRight size={17}/></span>
    </button>; })}</div>
    <p className="ct-unsure"><ConsultationLink location="selector">Not sure? Tell Grady what’s slowing you down.</ConsultationLink></p>
  </section>;
}
