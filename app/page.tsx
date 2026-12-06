import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/reveal';

export default function Home() {
  return <main className="home-page">
    <section className="hero">
      <div className="hero-grain" />
      <Reveal className="hero-portrait" delay={0.25}><Image src="/pictures/me_chair.png" alt="Portrait of Ria Venice Cruz seated on a chair" fill priority sizes="(max-width: 620px) 58vw, 400px" /></Reveal>
      <div className="hero-content">
        <Reveal className="signature">Ria Cruz’s</Reveal>
        <Reveal delay={0.15} className="hero-title-reveal"><h1 className="hero-title">PORTFOLIO<span className="hero-period">.</span></h1></Reveal>
        <Reveal delay={0.3} className="hero-subtitle-reveal"><p className="hero-subtitle">Imagine & Create</p></Reveal>
        <Reveal delay={0.45} className="hero-actions">
          <Link className="button button-dark" href="/projects">Explore my work <ArrowUpRight size={17} /></Link>
        </Reveal>
      </div>
      <div className="hero-social social-links"><a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/ria-cruz-aa9492400" target="_blank" rel="noreferrer"><Linkedin /></a><a aria-label="GitHub profile" href="https://github.com/RiaVenice" target="_blank" rel="noreferrer"><Github /></a></div>
      <div className="hero-note"><Sparkles size={17} /> FRONTEND · QA · DESIGN</div>
      <Link className="scroll-cue" href="/about" aria-label="Learn more about Ria"><ArrowDown size={17} /></Link>
      <span className="hero-side-label">SELECTED WORK · 2026</span>
    </section>
    <section className="home-intro section-light"><Reveal><p className="eyebrow">HELLO, I’M RIA</p><h2>Building thoughtful digital things <em>with a creative point of view.</em></h2><p className="body-copy">I’m a frontend developer who enjoys bringing ideas to life through clean interfaces, thoughtful details, and a little creative curiosity.</p><Link className="text-link" href="/about">A little more about me <ArrowUpRight size={16} /></Link></Reveal></section>
    <section className="home-links"><Link href="/projects"><span>01 / SELECTED WORK</span><strong>See what I make <ArrowUpRight /></strong></Link><Link href="/credentials"><span>02 / LEARNING JOURNEY</span><strong>My credentials <ArrowUpRight /></strong></Link></section>
  </main>;
}
