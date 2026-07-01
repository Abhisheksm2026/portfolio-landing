import React, { useState, useEffect, useRef } from 'react';
import { gsap } from '../../gsapSetup';
import TiltCard from '../TiltCard/TiltCard';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Articles.css';

const Articles = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const gridRef = useRef(null);
  const modalRef = useRef(null);

  useScrollReveal(gridRef, '.article-card', { y: 50, rotateX: -14, scale: 0.9, stagger: 0.07 });

  // 11 images (img1.png to img11.png)
  const images = Array.from({ length: 11 }, (_, i) => `/images/img${i + 1}.png`);

  const openModal = (src) => {
    setSelectedImage(src);
    document.body.style.overflow = 'hidden'; // prevent background scroll
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  // Close modal with Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    if (selectedImage && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.85, rotateX: 8 },
        { opacity: 1, scale: 1, rotateX: 0, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, [selectedImage]);

  return (
    <section id="articles" className="section">
      <h2 className="section-title">Featured Writings</h2>
      <div className="articles-grid" ref={gridRef}>
        {images.map((src, index) => (
          <TiltCard key={index} className="article-card" max={10} liftScale={1.04} onClick={() => openModal(src)}>
            <img
              src={src}
              alt={`Featured work ${index + 1}`}
              className="article-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
              }}
            />
          </TiltCard>
        ))}
      </div>

      {/* Full‑screen modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-container" ref={modalRef} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <img src={selectedImage} alt="Full view" className="modal-image" />
          </div>
        </div>
      )}
    </section>
  );
};

export default Articles;
