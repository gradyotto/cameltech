import { useEffect, useState } from 'react';
import { Check, Mail, ArrowRight } from 'lucide-react';
import { scenarios } from '@/lib/demo-scenarios';
import { pathKeys, scenarioKeys, services, type JourneyPath, type Scenario } from '@/lib/services';
import gmail from '@/assets/gmail.svg.asset.json';
import hubspot from '@/assets/hubspot.svg.asset.json';
import quickbooks from '@/assets/quickbooks.svg.asset.json';
import sheets from '@/assets/google-sheets.svg.asset.json';
import excel from '@/assets/microsoft-excel.svg.asset.json';
import slack from '@/assets/slack.svg.asset.json';
const tools: Record<string, { url: string; name: string }> = { gmail: {url:gmail.url,name:'Gmail'}, hubspot:{url:hubspot.url,name:'HubSpot'}, quickbooks:{url:quickbooks.url,name:'QuickBooks'}, 'google-sheets':{url:sheets.url,name:'Google Sheets'}, excel:{url:excel.url,name:'Excel'}, slack:{url:slack.url,name:'Slack'} };
export function JourneyDemo({ path, selected, scenario, choosePath, chooseScenario }: { path: JourneyPath; selected: boolean; scenario: Scenario; choosePath: (path: JourneyPath) => void; chooseScenario: (scenario: Scenario) => void }) {
  return <section id="demo" className="ct-wrap"><div className="ct-section-intro"><small>{selected ? `Your example · ${services[path].name}` : 'Featured example · Workflow automation'}</small><h2>One customer email. Three ways to handle it.</h2><p>Same starting point. Different levels of help. You stay in control.</p></div>
    <div className="ct-demo-tabs" role="group" aria-label="Example scenarios">{scenarioKeys.map(key => <button key={key} aria-pressed={scenario===key} onClick={() => chooseScenario(key)}>{scenarios[key].label}</button>)}</div>
    <div className="ct-levels" role="group" aria-label="Example AI level">{pathKeys.map(key => <button key={key} aria-pressed={selected && path===key} onClick={() => choosePath(key)}>{services[key].label}</button>)}</div>
    <DemoSequence key={`${path}-${scenario}`} path={path} scenario={scenario}/>
  </section>;
}
function DemoSequence({path,scenario}: {path: JourneyPath;scenario:Scenario}) {
  const example=scenarios[scenario]; const sequence=example.paths[path];
  const [visible,setVisible]=useState(0); const [playing,setPlaying]=useState(false);
  useEffect(() => { const media=window.matchMedia('(prefers-reduced-motion: reduce)'); if(media.matches) setVisible(sequence.steps.length); else setPlaying(true); const change=() => { if(media.matches) {setPlaying(false);setVisible(sequence.steps.length);} }; media.addEventListener('change',change); return () => media.removeEventListener('change',change); },[sequence.steps.length]);
  useEffect(() => { if(!playing || visible>=sequence.steps.length) return; const timer=setTimeout(() => setVisible(v=>v+1),1100); return () => clearTimeout(timer); },[playing,visible,sequence.steps.length]);
  const done=visible>=sequence.steps.length;
  return <div className="ct-demo-board"><div className="ct-demo-label"><small>Sample workflow</small><span>No real messages or customer data</span></div><div className="ct-demo-grid">
    <div className="ct-inbox"><div><Mail size={18}/><span>Incoming email</span></div><blockquote>“{example.message}”</blockquote><div className="ct-demo-tools">{example.tools.map(key=> { const tool=tools[key]; return tool ? <img key={key} src={tool.url} alt={tool.name} width="80" height="28" loading="lazy"/> : null; })}</div></div>
    <ol className="ct-sequence">{sequence.steps.map((step,i)=><li key={step} className={i<visible ? 'is-revealed' : ''}><span aria-hidden="true">{i<visible ? <Check size={16}/> : i+1}</span><p>{i<visible ? step : 'Next step'}</p></li>)}</ol>
    <div className="ct-work-product" aria-live="polite"><small>{done ? 'Ready for your review' : 'Working through the steps'}</small><h3>{done ? sequence.title : 'Your result will appear here.'}</h3><p className="ct-output">{done ? sequence.result : 'Watch the handoffs, or show all steps to see the result now.'}</p>{done && <span className="ct-approval"><Check size={16}/>People make the final decision</span>}</div>
  </div><div className="ct-demo-controls">{!done && <button onClick={()=>setPlaying(!playing)}>{playing ? 'Pause example' : 'Continue example'}</button>}<button onClick={()=>{setVisible(sequence.steps.length);setPlaying(false);}}>Show all steps <ArrowRight size={15}/></button></div></div>;
}
