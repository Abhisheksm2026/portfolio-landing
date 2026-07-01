import React, { useState, useRef, useEffect } from 'react';
import { gsap, ScrollTrigger } from '../../gsapSetup';
import './Header.css';

const Header = ({ activeSection, scrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const navItems = [
    'home',
    'skills',
    'work-experience',
    'certifications',
    'contact',
    'connect'
  ];

  const formatName = (name) => {
    if (name === 'home') return 'Home';
    if (name === 'work-experience') return 'Experience';
    return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const handleLinkClick = (section) => {
    scrollToSection(section);
    setMenuOpen(false);
  };

  useEffect(() => {
    // Entrance drop-in on first load
    gsap.fromTo(headerRef.current, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' });

    // Compact / shrink header once the page scrolls past the hero
    const st = ScrollTrigger.create({
      start: 100,
      end: 99999,
      onUpdate: (self) => {
        headerRef.current?.classList.toggle('scrolled', self.scroll() > 100);
      },
    });

    return () => st.kill();
  }, []);

  return (
    <header className="header" ref={headerRef}>
      <div className="nav-container">
        <img src="/images/logo.png" alt="Logo" className="logo-image" />

        {/* Hamburger icon (visible only on mobile) */}
        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation links - desktop normal, mobile slides from right */}
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(section => (
            <div
              key={section}
              className={`nav-link ${activeSection === section ? 'active' : ''}`}
              onClick={() => handleLinkClick(section)}
            >
              {formatName(section)}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
