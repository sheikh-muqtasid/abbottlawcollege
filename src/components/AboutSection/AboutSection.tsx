'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import styles from './AboutSection.module.css';

const AboutSection = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.aboutWrapper}>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={styles.imageSide}
          >
            <div className={styles.imageContainer}>
              <Image 
                src="/images/hero-2-v3.png" 
                alt="Abbott Law College Campus" 
                fill 
                className={styles.mainImg}
              />
            </div>
            <div className={styles.experienceBadge}>
              <span>30+</span>
              <p>Years of Legacy</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={styles.contentSide}
          >
            <span className="badge-pill">WELCOME TO ABBOTT LAW COLLEGE</span>
            <h2 style={{ marginTop: '12px', fontSize: '2.8rem' }}>Shaping Legal Minds for a Better Future</h2>
            <p className={styles.description}>
              Abbott Law College Mansehra is dedicated to 30 years of excellence in legal education. 
              We provide a stimulating environment where students develop their analytical, 
              writing, and advocacy skills under the guidance of experienced legal faculty.
            </p>
            
            <ul className={styles.features}>
              <li>
                <CheckCircle2 className={styles.icon} />
                <div>
                  <h4>Experienced Faculty</h4>
                  <p>Learn from leading legal practitioners and renowned scholars.</p>
                </div>
              </li>
              <li>
                <CheckCircle2 className={styles.icon} />
                <div>
                  <h4>Modern Infrastructure</h4>
                  <p>Equipped with state-of-the-art libraries and moot court facilities.</p>
                </div>
              </li>
              <li>
                <CheckCircle2 className={styles.icon} />
                <div>
                  <h4>Placement Support</h4>
                  <p>Strong connections with top law firms and legal institutions.</p>
                </div>
              </li>
            </ul>

            <Link href="/about" className="btn-primary">Learn More About Us</Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
