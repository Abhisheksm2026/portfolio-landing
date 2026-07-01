import React, { useRef, useCallback } from 'react';
import { gsap } from '../../gsapSetup';
import './TiltCard.css';

/**
 * Wraps its children in a card that tilts in 3D space toward the cursor,
 * and gently glides back to rest when the pointer leaves. Pure GSAP,
 * no extra libraries.
 */
const TiltCard = ({ children, className = '', max = 10, liftScale = 1.035, glare = true, as: Component = 'div', ...rest }) => {
  const ref = useRef(null);

  const handleMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    gsap.to(el, {
      rotateY: (px - 0.5) * max * 2,
      rotateX: (0.5 - py) * max * 2,
      scale: liftScale,
      transformPerspective: 800,
      duration: 0.4,
      ease: 'power2.out',
    });

    if (glare) {
      const glareEl = el.querySelector('.tilt-card-glare');
      if (glareEl) {
        glareEl.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.16), transparent 60%)`;
      }
    }
  }, [max, liftScale, glare]);

  const handleLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6, ease: 'power3.out' });
    const glareEl = el.querySelector('.tilt-card-glare');
    if (glareEl) glareEl.style.background = 'transparent';
  }, []);

  return (
    <Component
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {glare && <span className="tilt-card-glare" aria-hidden="true" />}
      {children}
    </Component>
  );
};

export default TiltCard;
