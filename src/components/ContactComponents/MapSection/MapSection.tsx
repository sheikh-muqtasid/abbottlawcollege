'use client';

import React from 'react';
import styles from './MapSection.module.css';

const MapSection = () => {
  return (
    <section className={styles.mapSection}>
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3294.9801892264545!2d73.1904106!3d34.3255239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38de3c1810671e93%3A0x2695bf35a6e867b4!2sAbbott%20Law%20College%20Mansehra!5e0!3m2!1sen!2s!4v1778653884668!5m2!1sen!2s" 
        width="100%" 
        height="500" 
        style={{ border: 0 }} 
        allowFullScreen 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
};

export default MapSection;
