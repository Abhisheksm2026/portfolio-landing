import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';

/**
 * Animates every element matching `selector` inside `containerRef` with a
 * staggered, slightly 3D reveal as it scrolls into view. Designed for card
 * grids (skills, work experience, certifications, articles, connect links).
 */
export const useScrollReveal = (containerRef, selector, opts = {}) => {
  const optsRef = useRef(opts);
  optsRef.current = opts;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const {
      y = 60,
      rotateX = -12,
      scale = 0.94,
      duration = 0.9,
      stagger = 0.12,
      start = 'top 85%',
      once = true,
    } = optsRef.current;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll(selector);
      if (!items.length) return;

      gsap.set(items, { transformPerspective: 900 });
      gsap.fromTo(
        items,
        { opacity: 0, y, rotateX, scale },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start,
            toggleActions: once ? 'play none none none' : 'play none none reverse',
          },
        }
      );
    }, container);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === container) st.kill();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, selector]);
};

export default useScrollReveal;
