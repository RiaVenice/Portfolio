'use client';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, type ReactNode } from 'react';
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || reduce) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.16) {
        controls.start('visible');
      } else if (!entry.isIntersecting) {
        controls.start('hidden');
      }
    }, { threshold: [0, 0.16] });
    observer.observe(element);
    return () => observer.disconnect();
  }, [controls, reduce]);

  return <motion.div ref={elementRef} className={className} initial={reduce ? false : 'hidden'} animate={reduce ? 'visible' : controls} variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reduce ? 0 : 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
