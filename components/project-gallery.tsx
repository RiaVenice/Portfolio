'use client';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { GalleryItem, PortfolioProject } from '@/data/portfolio';

export function ProjectGallery({ project, index, compact = false, galleryItems, galleryIndex = 0 }: { project: PortfolioProject; index: number; compact?: boolean; galleryItems?: GalleryItem[]; galleryIndex?: number }) {
  const lightboxProject = galleryItems ? { ...project, images: galleryItems } : project;
  const [active, setActive] = useState(false); const [current, setCurrent] = useState(galleryIndex); const reduce = useReducedMotion();
  const change = useCallback((direction: number) => setCurrent((value) => (value + direction + lightboxProject.images.length) % lightboxProject.images.length), [lightboxProject.images.length]);
  useEffect(() => { if (!active) return; const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(false); if (e.key === 'ArrowRight') change(1); if (e.key === 'ArrowLeft') change(-1); }; window.addEventListener('keydown', key); return () => { document.body.style.overflow = old; window.removeEventListener('keydown', key); }; }, [active, change]);
  const image = project.images[0];
  if (compact) return <><button className={`artwork-card artwork-${index % 5}`} onClick={() => { setCurrent(galleryIndex); setActive(true); }} aria-label={`View ${project.title}`}><img className="artwork-image" src={image.image} alt={image.title} loading="lazy" /><span className="artwork-caption"><strong>{project.title}</strong><small>{image.category}</small><ArrowUpRight size={17}/></span></button><Lightbox project={lightboxProject} active={active} setActive={setActive} current={current} setCurrent={setCurrent} change={change} reduce={reduce}/></>;
  return <><article className="project-row"><button className="project-image" onClick={() => { setCurrent(0); setActive(true); }} aria-label={`Open ${project.title} image gallery`}><Image src={image.image} alt={image.title} fill sizes="(max-width: 700px) 92vw, 45vw" /><span className="image-count">{project.images.length > 1 ? `${project.images.length} IMAGES` : 'VIEW IMAGE'} <ArrowUpRight size={14}/></span></button><div className="project-info"><p className="eyebrow">PROJECT {String(index + 1).padStart(2, '0')} <span>·</span> DEVELOPMENT</p><h3>{project.url ? <a href={project.url} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight size={19}/></a> : project.title}</h3><p className="project-role">{project.role}</p><p className="project-description">{project.description}</p><div className="tech-list">{project.technologies?.map((tech) => <span key={tech}>{tech}</span>)}</div><button className="gallery-link" onClick={() => { setCurrent(0); setActive(true); }}>Explore project images <ArrowRight size={15}/></button></div></article><Lightbox project={project} active={active} setActive={setActive} current={current} setCurrent={setCurrent} change={change} reduce={reduce}/></>;
}
function Lightbox({ project, active, setActive, current, setCurrent, change, reduce }: { project: PortfolioProject; active: boolean; setActive: (v: boolean) => void; current: number; setCurrent: (v: number) => void; change: (v: number) => void; reduce: boolean | null }) {
  const [start, setStart] = useState<number | null>(null); const item = project.images[current]; const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active) return;
    const priorFocus = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLElement>('button')?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const controls = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])'));
      const first = controls[0], last = controls[controls.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', trapFocus);
    return () => { window.removeEventListener('keydown', trapFocus); priorFocus?.focus(); };
  }, [active]);
  return <AnimatePresence>{active && <motion.div className="lightbox-backdrop" role="dialog" aria-modal="true" aria-label={`${project.title} gallery`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setActive(false); }}><motion.div ref={dialogRef} className="lightbox" initial={reduce ? false : { y: 16, scale: 0.985 }} animate={{ y: 0, scale: 1 }} exit={{ y: 10, scale: 0.99 }} transition={{ duration: reduce ? 0 : 0.25 }} onTouchStart={(e) => setStart(e.touches[0].clientX)} onTouchEnd={(e) => { if (start === null) return; const delta = e.changedTouches[0].clientX - start; if (Math.abs(delta) > 55) change(delta < 0 ? 1 : -1); setStart(null); }}><div className="lightbox-head"><div><p className="eyebrow">{item.category || 'PROJECT GALLERY'}</p><h2>{item.title}</h2></div><button className="lightbox-close" onClick={() => setActive(false)} aria-label="Close gallery"><X/></button></div><div className="lightbox-image"><AnimatePresence mode="wait" initial={false}><motion.div key={item.image} className="lightbox-image-inner" initial={reduce ? false : { opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, x: -22 }} transition={{ duration: reduce ? 0 : 0.22 }}><Image src={item.image} alt={item.title} fill sizes="90vw" priority /></motion.div></AnimatePresence>{project.images.length > 1 && <><button className="lightbox-arrow prev" onClick={() => change(-1)} aria-label="Previous image"><ArrowLeft/></button><button className="lightbox-arrow next" onClick={() => change(1)} aria-label="Next image"><ArrowRight/></button></>}</div><div className="lightbox-foot"><span>{current + 1} / {project.images.length}</span>{project.images.length > 1 && <div className="lightbox-thumbs">{project.images.map((galleryItem, i) => <button key={galleryItem.image} onClick={() => setCurrent(i)} aria-label={`Show image ${i + 1}`} aria-current={i === current}><Image src={galleryItem.image} alt="" fill sizes="48px" /></button>)}</div>}<span>ESC TO CLOSE</span></div></motion.div></motion.div>}</AnimatePresence>;
}
