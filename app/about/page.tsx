import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Award, Code2, Palette, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { InterestGrid } from '@/components/interest-grid';
export const metadata: Metadata = { title: 'About Me', description: 'Meet Ria Venice Cruz and learn about her education and interests.' };
export default function AboutPage() {
  return <main className="page-shell dark-page"><section className="page-heading"><p className="eyebrow">A LITTLE INTRODUCTION</p><h1>About <em>me.</em></h1></section>
    <section className="about-intro"><Reveal><p className="eyebrow">NICE TO MEET YOU <Sparkles size={14} /></p><h2>Hi! My name is <em>Ria Venice Cruz.</em></h2><p className="about-lead">I’m a passionate person who doesn’t give up easily :3</p><p className="body-copy">I enjoy combining technology and creativity—building useful web experiences, checking the details, and exploring visual ideas along the way.</p></Reveal><div className="about-stamp" aria-label="Curious by nature"><span>CURIOUS<br/>BY NATURE</span><Sparkles /></div></section>
    <section className="education-section"><p className="eyebrow">EDUCATION</p><Reveal className="education-card"><div className="school-logo"><Image src="/pictures/tech_logo.png" alt="FEU Institute of Technology logo" width={120} height={120} /></div><div><p className="eyebrow">2023 — 2027 · EXPECTED</p><h2>FEU Institute of Technology</h2><p>Bachelor of Science in Information Technology<br/>Specializing in Web and Mobile Applications</p></div><span className="education-arrow"><ArrowUpRight /></span></Reveal></section>
    <InterestGrid />
    <section className="team-section" aria-labelledby="team-heading">
      <Reveal className="team-intro">
        <p className="eyebrow">HOW I WORK</p>
        <h2 id="team-heading">What I Bring <em>to the Team</em></h2>
        <p>A mix of technical skills, creativity, and collaboration shaped throughout my college journey.</p>
      </Reveal>
      <div className="team-grid">
        <Reveal className="team-card">
          <div className="team-card-meta"><Code2 aria-hidden="true"/><span>01 / BUILD</span></div>
          <h3>Frontend Development</h3>
          <p>During our capstone project, Biosnap, I have successfully used my skills to design and develop the website interface that will be used by our client, City Environment Management Office - Environmental Protection Division (CEMO - EPD)</p>
        </Reveal>
        <Reveal className="team-card" delay={0.12}>
          <div className="team-card-meta"><Palette aria-hidden="true"/><span>02 / CREATE</span></div>
          <h3>Creative Design</h3>
          <p>I have utilized Canva and CapCut to create a trailer for our capstone project, along with illustrations for posters, stickers, and event frames.</p>
        </Reveal>
        <Reveal className="team-card" delay={0.24}>
          <div className="team-card-meta"><Award aria-hidden="true"/><span>03 / LEARN</span></div>
          <h3>Continuous Learning</h3>
          <p>I’ve earned industry-recognized certifications that extend my learning beyond the classroom and continue to build my technical foundation.</p>
        </Reveal>
        <Reveal className="team-card" delay={0.36}>
          <div className="team-card-meta"><Sparkles aria-hidden="true"/><span>04 / ADAPT</span></div>
          <h3>Adaptability</h3>
          <p>I explore emerging technologies and use AI tools to support my creative and technical workflow.</p>
        </Reveal>
      </div>
    </section>
  </main>;
}
