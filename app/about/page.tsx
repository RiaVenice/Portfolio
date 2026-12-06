import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/reveal';
export const metadata: Metadata = { title: 'About Me', description: 'Meet Ria Venice Cruz and learn about her education and interests.' };
export default function AboutPage() {
  return <main className="page-shell dark-page"><section className="page-heading"><p className="eyebrow">A LITTLE INTRODUCTION</p><h1>About <em>me.</em></h1><span className="heading-index">01—04</span></section>
    <section className="about-intro"><Reveal><p className="eyebrow">NICE TO MEET YOU <Sparkles size={14} /></p><h2>Hi! My name is <em>Ria Venice Cruz.</em></h2><p className="about-lead">I’m a passionate person who doesn’t give up easily :3</p><p className="body-copy">I enjoy combining technology and creativity—building useful web experiences, checking the details, and exploring visual ideas along the way.</p></Reveal><div className="about-stamp" aria-label="Curious by nature"><span>CURIOUS<br/>BY NATURE</span><Sparkles /></div></section>
    <section className="education-section"><p className="eyebrow">EDUCATION</p><Reveal className="education-card"><div className="school-logo"><Image src="/pictures/tech_logo.png" alt="FEU Institute of Technology logo" width={120} height={120} /></div><div><p className="eyebrow">2023 — 2027 · EXPECTED</p><h2>FEU Institute of Technology</h2><p>Bachelor of Science in Information Technology<br/>Specializing in Web and Mobile Applications</p></div><span className="education-arrow"><ArrowUpRight /></span></Reveal></section>
    <section className="interest-section"><div><p className="eyebrow">CURIOSITY, OUTSIDE THE CODE</p><h2>Despite being in the IT field, I am also interested in the following:</h2></div><div className="interest-grid"><Reveal className="interest-card"><span>01</span><strong>Graphic Design</strong><p>Visual ideas, thoughtful layouts, and making things feel just right.</p></Reveal><Reveal className="interest-card" delay={0.12}><span>02</span><strong>Business Processes <small>(SAP)</small></strong><p>How technology can make the way we work clearer and better.</p></Reveal></div></section>
  </main>;
}
