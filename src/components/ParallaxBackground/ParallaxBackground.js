import React, { useRef, useEffect } from 'react';
import { gsap } from '../../gsapSetup';
import './ParallaxBackground.css';

const ParallaxBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Animate wrapper layers (not the circles themselves) so GSAP's scroll-linked
    // transform never fights with the circles' own CSS "float" keyframe animation.
    const layers = containerRef.current.querySelectorAll('.circle-layer');
    const tweens = Array.from(layers).map((layer, i) => {
      const depth = 0.15 + i * 0.12; // deeper layers drift further for a real parallax feel
      return gsap.to(layer, {
        y: () => -window.innerHeight * depth,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    });

    return () => tweens.forEach((t) => t.scrollTrigger && t.scrollTrigger.kill());
  }, []);

  return (
    <div className="parallax-bg" ref={containerRef}>
      <div className="circle-layer" style={{ position: 'absolute', top: '10%', left: '-100px' }}>
        <div className="circle" style={{ width: '300px', height: '300px', animationDelay: '0s' }}></div>
      </div>
      <div className="circle-layer" style={{ position: 'absolute', bottom: '20%', right: '-50px' }}>
        <div className="circle" style={{ width: '200px', height: '200px', animationDelay: '5s' }}></div>
      </div>
      <div className="circle-layer" style={{ position: 'absolute', top: '50%', right: '20%' }}>
        <div className="circle" style={{ width: '150px', height: '150px', animationDelay: '2s' }}></div>
      </div>
    </div>
  );
};

export default ParallaxBackground;
