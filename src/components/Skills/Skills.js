import React, { useRef } from 'react';
import TiltCard from '../TiltCard/TiltCard';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Skills.css';

const Skills = () => {
  const gridRef = useRef(null);
  useScrollReveal(gridRef, '.tech-card', { y: 50, rotateX: -20, stagger: 0.08 });

  const technologies = [
    { name: 'Figma', role: 'Design', icon: '/images/figma-icon.png' },
    { name: 'Adobe Express', role: 'Creative', icon: '/images/adobe-express-icon.png' },
    { name: 'Miro', role: 'Collaboration', icon: '/images/miro-icon.png' },
    { name: 'React', role: 'Frontend', icon: '/images/react-icon.png' },
    { name: 'MongoDB', role: 'Database', icon: '/images/mongodb-icon.png' },
    { name: 'Express.js', role: 'Backend', icon: '/images/express-icon.png' },
    { name: 'Node.js', role: 'Runtime', icon: '/images/nodejs-icon.png' },
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technologies I Work With</h2>
      <div className="tech-grid" ref={gridRef}>
        {technologies.map((tech, index) => (
          <TiltCard key={index} className="tech-card" max={14} liftScale={1.06}>
            <img src={tech.icon} alt={tech.name} className="tech-icon-img" />
            <div className="tech-name">{tech.name}</div>
            <div className="tech-role">{tech.role}</div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};

export default Skills;
