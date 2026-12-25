import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from '@/assets/arcadia_logo_blue.png.asset.json';
import { services, pathKeys, type Interest } from '@/lib/services';
import { ConsultationLink } from './consultation-link';
export function SiteHeader({ interest = 'unsure' }: { interest?: Interest }) {
  const [open, setOpen] = useState(false);
  return <header className="ct-wrap ct-header">
    <Link to="/" className="ct-brand"><img src={logo.url} alt="" width="107" height="48" />CamelTech</Link>
    <button className="ct-menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="site-navigation" className={open ? 'ct-nav is-open' : 'ct-nav'} aria-label="Main navigation">
      <details className="ct-services-menu"><summary>Services <ChevronDown size={14}/></summary><div>{pathKeys.map(path => <Link key={path} to={services[path].route} onClick={() => setOpen(false)}><b>{services[path].label}</b> {services[path].name}</Link>)}</div></details>
      {([['demo', 'Examples'], ['how', 'How it works'], ['about', 'About'], ['faq', 'FAQ']] as const).map(([hash,label]) => <Link key={hash} to="/" hash={hash} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <ConsultationLink className="ct-btn ct-header-cta" interest={interest} location="header">Free consultation</ConsultationLink>
  </header>;
}
