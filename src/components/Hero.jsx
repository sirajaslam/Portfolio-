'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/profile';
import FloatingSkills from './FloatingSkills';

export default function Hero() {
  const root = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.from('.intro', { opacity: 0, y: 18, duration: 0.8, stagger: 0.12 });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={root}>
      <div className="eyebrow intro">PORTFOLIO / DEVELOPMENT · DESIGN · VIDEO</div>
      <FloatingSkills />
      <p className="intro">Hello, I'm {profile.name}.</p>
      <h1 className="intro">Creative Developer<br /><em>&amp; Designer.</em></h1>
      <p className="lead intro">{profile.introduction}</p>
      <div className="actions intro">
        <a className="primary" href="#work">Explore my work <FiArrowUpRight aria-hidden="true" /></a>
        <a className="outline" href={profile.resume} download>Download CV</a>
      </div>
    </section>
  );
}
