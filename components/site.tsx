'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
const links = [{ href: '/about', label: 'About Me' }, { href: '/credentials', label: 'Credentials' }, { href: '/projects', label: 'My Work' }, { href: '/contact', label: 'Contact' }];
export function Navbar() {
  const path = usePathname(); const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="navbar" aria-label="Main navigation"><Link href="/" className="wordmark" onClick={() => setOpen(false)}><span className="monogram">RV</span><span>RIA CRUZ<small>PORTFOLIO</small></span></Link><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button><div className={`nav-links ${open ? 'nav-open' : ''}`}>{links.map((item) => <Link key={item.href} href={item.href} aria-current={path === item.href ? 'page' : undefined} className={path === item.href ? 'active' : ''} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link className="nav-hello" href="/contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></Link></div></nav></header>;
}
export function Footer() { return <footer className="site-footer"><Link href="/" className="wordmark"><span className="monogram">RV</span><span>RIA CRUZ<small>PORTFOLIO</small></span></Link><p>Made with curiosity &amp; care <span>© {new Date().getFullYear()} Ria Venice Cruz</span></p><Link href="/contact" className="footer-top">Say hello <ArrowUpRight size={14}/></Link></footer>; }
