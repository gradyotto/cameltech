import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/arcadia_logo_blue.png.asset.json';
import { BookingLink } from './booking-link';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="ct-wrap ct-header">
    <Link to="/" className="ct-brand"><img src={logo.url} alt="" width="107" height="48" />CamelTech</Link>
    <button className="ct-menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="site-navigation" className={open ? 'ct-nav is-open' : 'ct-nav'} aria-label="Main navigation">
      <Link to="/" hash="how-it-works" onClick={() => setOpen(false)}>How it works</Link>
      <Link to="/home-services" onClick={() => setOpen(false)}>Home services</Link>
      <Link to="/" hash="about" onClick={() => setOpen(false)}>About</Link>
      <Link to="/" hash="faq" onClick={() => setOpen(false)}>FAQ</Link>
    </nav>
    <BookingLink className="ct-btn ct-header-cta" location="header">Book a call</BookingLink>
  </header>;
}
