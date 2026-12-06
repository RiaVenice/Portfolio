import type { Metadata } from 'next';
import { ArrowDown, ArrowUpRight, ExternalLink, Play, Sparkles } from 'lucide-react';
import { ProjectGallery } from '@/components/project-gallery';
import { Reveal } from '@/components/reveal';
import { designWorks, projects } from '@/data/portfolio';
export const metadata: Metadata = { title: 'My Work', description: 'Development projects, graphic design, and video editing by Ria Venice Cruz.' };
export default function ProjectsPage() {
  return <main className="page-shell dark-page work-page"><section className="page-heading"><p className="eyebrow">A FEW THINGS I’VE MADE</p><h1>Selected <em>work.</em></h1><p className="heading-copy">Code, color, and a curiosity for how things come together.</p><span className="heading-index">03—04</span></section>
    <nav className="work-nav" aria-label="Work sections"><a href="#development">Development <ArrowDown size={13}/></a><a href="#design">Graphic design <ArrowDown size={13}/></a><a href="#video">Video editing <ArrowDown size={13}/></a></nav>
    <section id="development" className="work-section"><div className="section-title"><p className="eyebrow">01 / DIGITAL PRODUCTS</p><h2>Development <em>projects.</em></h2></div><div className="project-list">{projects.map((project, i) => <ProjectGallery key={project.title} project={project} index={i} />)}</div></section>
    <section id="design" className="work-section design-section"><div className="section-title"><p className="eyebrow">02 / VISUAL EXPLORATIONS</p><h2>Graphic <em>design.</em></h2><p className="body-copy">A collection of illustrations, identities, posters, and little experiments.</p></div><div className="design-grid">{designWorks.map((work, i) => <ProjectGallery key={work.title} project={work} index={i} compact />)}</div><p className="gallery-hint"><Sparkles size={15}/> Select a piece to see it up close.</p></section>
    <section id="video" className="video-feature"><div className="video-mark"><Play fill="currentColor" size={25}/></div><div><p className="eyebrow">03 / MOTION &amp; STORY</p><h2>Video Editing</h2><p>Explore my video editing projects and creative multimedia work.</p></div><a className="button button-dark" href="https://drive.google.com/drive/folders/1ntVHBcNeTV1oliGHLaf2arNMM2ZLh-pz?usp=sharing" target="_blank" rel="noreferrer">View Video Projects <ExternalLink size={15}/></a></section>
  </main>;
}
