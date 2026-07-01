import React, { useRef } from 'react';
import { FaAward } from 'react-icons/fa';
import TiltCard from '../TiltCard/TiltCard';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Certifications.css';

const Certifications = () => {
  const gridRef = useRef(null);
  useScrollReveal(gridRef, '.cert-item', { y: 40, rotateX: -18, scale: 0.9, stagger: 0.08 });

  const certifications = [
    // Previous certifications
    'UI/UX Design Advance Global Certification',
    'Certified in Google Analytics',
    'Frontend Development',
    'Masters ChatGPT',
    // New certifications
    'AI Fluency: Framework & Foundations (Anthropic)',
    'Claude Code in Action',
    'Introduction to Claude Cowork (Anthropic)',
    'Claude Code 101',
    'Claude 101 (Anthropic)'
  ];

  return (
    <section id="certifications" className="section">
      <h2 className="section-title">Certifications</h2>
      <div className="cert-grid" ref={gridRef}>
        {certifications.map((cert, index) => (
          <TiltCard key={index} className="cert-item" max={8} liftScale={1.04}>
            <span className="cert-icon"><FaAward /></span>
            <span className="cert-text">{cert}</span>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
