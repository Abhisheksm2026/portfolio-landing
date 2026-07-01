import React, { useRef } from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Contact.css';

const Contact = () => {
  const listRef = useRef(null);
  useScrollReveal(listRef, '.contact-item', { y: 30, rotateX: -8, scale: 0.96, stagger: 0.1, start: 'top 90%' });

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Get in Touch</h2>
      <div className="contact-info" ref={listRef}>
        <div className="contact-item">
          <span className="contact-icon"><FaEnvelope /></span>
          <span>abhishekmalangaonkar4@gmail.com</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon"><FaPhoneAlt /></span>
          <span>+91-8888088430</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon"><FaMapMarkerAlt /></span>
          <span>India</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
