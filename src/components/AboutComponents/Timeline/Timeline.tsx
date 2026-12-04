'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Timeline.module.css';

const events = [
  { year: '1995', title: 'Founding of Abbott Law College', desc: 'Established in the Hazara Division with a pioneering mission to provide premier legal education and training.' },
  { year: '2003', title: 'Inception of Mansehra Campus', desc: 'Established our dedicated campus at Dhangri Chowk, Mansehra, bringing accessible legal education to northern KP.' },
  { year: '2010', title: 'Regional Outreach & Clinical Growth', desc: 'Expanded legal training facilities, on-campus moot courtroom, and computerized research libraries.' },
  { year: 'Today', title: '30+ Years of Academic Excellence', desc: 'Proudly serving as the premier private law college in Mansehra with over 1,400 alumni in the judiciary and bar.' }
];

const Timeline = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tagline}>OUR HISTORY</span>
          <h2>30 years of Excellence</h2>
        </div>

        <div className={styles.timeline}>
          {events.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${styles.container} ${index % 2 === 0 ? styles.left : styles.right}`}
            >
              <div className={styles.content}>
                <span className={styles.year}>{event.year}</span>
                <h3>{event.title}</h3>
                <p>{event.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
