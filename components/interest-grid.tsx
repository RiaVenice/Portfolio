'use client';

import { Award, Code2, Palette, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';

const interests = [
  { number: '01', title: 'Graphic Design', description: 'Visual ideas, thoughtful layouts, and making things feel just right.', Icon: Palette },
  { number: '02', title: <>Business Processes <small>(SAP)</small></>, description: 'How technology can make the way we work clearer and better.', Icon: Code2 },
  { number: '03', title: 'Marketing & Customer Appeal', description: 'How design, messaging, and presentation can connect with customers and make products more appealing.', Icon: Sparkles },
];

type Offset = { x: number; y: number };

function InterestCard({ item, index, offset, progress, reduce, cardRef }: {
  item: (typeof interests)[number];
  index: number;
  offset: Offset;
  progress: MotionValue<number>;
  reduce: boolean;
  cardRef: (element: HTMLElement | null) => void;
}) {
  const x = useTransform(progress, [0, 0.72, 1], [reduce ? 0 : offset.x, 0, 0]);
  const y = useTransform(progress, [0, 0.72, 1], [reduce ? 0 : offset.y, 0, 0]);
  const scale = useTransform(progress, [0, 0.72, 1], [reduce ? 1 : 0.97, 1, 1]);
  const opacity = useTransform(progress, [0, 0.45, 1], [reduce ? 1 : 0.86, 1, 1]);
  const { Icon } = item;

  return (
    <motion.article ref={cardRef} className="interest-card" style={{ x, y, scale, opacity, zIndex: interests.length - index }}>
      <div className="interest-card-meta"><Icon aria-hidden="true"/><span>{item.number}</span></div>
      <strong>{item.title}</strong>
      <p>{item.description}</p>
    </motion.article>
  );
}

export function InterestGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [offsets, setOffsets] = useState<Offset[]>(interests.map(() => ({ x: 0, y: 0 })));
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 95%', 'start 32%'] });

  useLayoutEffect(() => {
    const measure = () => {
      const grid = gridRef.current;
      if (!grid) return;
      const centerX = grid.clientWidth / 2;
      const centerY = grid.clientHeight / 2;
      setOffsets(cardRefs.current.map((card) => card ? ({
        x: centerX - (card.offsetLeft + card.offsetWidth / 2),
        y: centerY - (card.offsetTop + card.offsetHeight / 2),
      }) : ({ x: 0, y: 0 })));
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (gridRef.current) observer.observe(gridRef.current);
    cardRefs.current.forEach((card) => { if (card) observer.observe(card); });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="interest-section" ref={sectionRef}>
      <div><p className="eyebrow">CURIOSITY, OUTSIDE THE CODE</p><h2>Despite being in the IT field, I am also interested in the following:</h2></div>
      <div className="interest-grid" ref={gridRef}>
        {interests.map((item, index) => (
          <InterestCard
            key={item.number}
            item={item}
            index={index}
            offset={offsets[index]}
            progress={scrollYProgress}
            reduce={reduce}
            cardRef={(element) => { cardRefs.current[index] = element; }}
          />
        ))}
      </div>
    </section>
  );
}
