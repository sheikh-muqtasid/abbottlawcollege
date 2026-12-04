'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Gavel, ShieldCheck, Landmark } from 'lucide-react';
import Link from 'next/link';
import styles from './Programs.module.css';

const programItems = [
  {
    id: 1,
    icon: <Scale size={40} />,
    title: 'Bachelor of Laws (LL.B)',
    badge: 'PBC Approved',
    desc: 'Our premier degree program accredited by the Pakistan Bar Council and affiliated with Hazara University, preparing graduates for professional advocacy and judiciary.',
    link: '/programs/llb'
  },
  {
    id: 2,
    icon: <Gavel size={40} />,
    title: 'Postgraduate Legal Studies',
    badge: 'Affiliated Guidance',
    desc: 'Information and guidance for students interested in postgraduate LL.M. studies through affiliated university programs.',
    link: '/programs/llm'
  },
  {
    id: 3,
    icon: <Landmark size={40} />,
    title: 'Legal Research & Law Library',
    badge: 'Academic Excellence',
    desc: 'Comprehensive access to the Pakistan Law Site (PLS), Supreme Court law digests, digital databases, and guided scholarly publication workshops.',
    link: '/programs'
  }
];

const Programs = () => {
  return (
    <section className={`${styles.programs} section`}>
      <div className="container">
        <div className={styles.header}>
          <span className="badge-pill">ACADEMIC PROGRAMS</span>
          <h2 style={{ fontSize: '2.8rem', marginTop: '10px', color: 'var(--primary)' }}>Our Programs</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '10px auto 0' }}>
            Discover our accredited law programs tailored to prepare you for a successful legal career as an advocate, advisor, or judge.
          </p>
        </div>

        <div className={styles.grid}>
          {programItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className={styles.card}
            >
              <div className={styles.cardBadge}>{item.badge}</div>
              <div className={styles.icon}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Link href={item.link} className={styles.learnMore}>Explore Program Details &rarr;</Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
