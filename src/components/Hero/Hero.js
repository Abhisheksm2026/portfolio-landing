import React, { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger } from '../../gsapSetup';
import TiltCard from '../TiltCard/TiltCard';
import './Hero.css';

const Hero = ({ scrollToSection }) => {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      // Entrance timeline on load
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(visualRef.current, { opacity: 0, scale: 0.9, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 1 })
        .fromTo(
          textRef.current.querySelectorAll('.reveal-item'),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
          '-=0.6'
        )
        .fromTo(
          statsRef.current.querySelectorAll('.stat'),
          { opacity: 0, y: 20, scale: 0.85 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1 },
          '-=0.3'
        );

      // Scroll-linked parallax: image drifts slower than the page, text drifts a touch faster
      gsap.to(visualRef.current, {
        yPercent: 12,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(textRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section id="home" className="hero-section" ref={sectionRef}>
      <div className="hero-container">
        <div className="hero-visual" ref={visualRef}>
          <div className="image-backdrop">
            <div className="glow-bg"></div>
            <TiltCard className="profile-card" max={6} liftScale={1.015}>
              <img src="/images/profile.jpg" alt="Abhishek Malangaonkar" />
            </TiltCard>
          </div>
        </div>
        <div className="hero-text" ref={textRef}>
          <h1 className="reveal-item">
            <span className="greeting">Hey. I'm</span><br />
            Abhishek Sunil Malangaonkar
          </h1>
          <div className="designation reveal-item">A UI/UX & Brand DESIGNER</div>
          <p className="hero-description reveal-item">
            I am a globally certified UI/UX designer with over 5 years of experience crafting user‑centric digital products. My expertise spans the entire design process – from user research, information architecture, and wireframing to high‑fidelity prototyping, usability testing, and iterative design. I thrive on transforming complex requirements into intuitive, visually engaging interfaces that deliver measurable improvements in usability and user satisfaction. Proficient in Figma, FigJam, HTML, CSS, Reactjs, Tailwind CSS, Angular (Material UI), I stay at the forefront of design trends and front‑end technologies. Whether it’s a mobile app, a web platform, or a complete design system, I bring a blend of analytical thinking and creative passion to every project. Let’s build experiences that users love.
          </p>
          <div className="stats-container" ref={statsRef}>
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">20+</span>
              <span className="stat-label">Projects Delivered</span>
            </div>
            <div className="stat">
              <span className="stat-number">99%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
            <div className="stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">Clients Worldwide</span>
            </div>
          </div>
          <button className="cta-button reveal-item" onClick={() => scrollToSection('work-experience')}>
            Know More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
