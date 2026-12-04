'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Award } from 'lucide-react';
import styles from './VisionMission.module.css';

const items = [
  {
    id: 1,
    icon: <Eye size={40} />,
    title: 'Our Vision',
    desc: 'Abbott Law College aims to be a leading and distinguished institution, offering nationally recognized opportunities for legal education and discovery, empowering the next generation of versatile lawyers.'
  },
  {
    id: 2,
    icon: <Target size={40} />,
    title: 'Our Mission',
    desc: 'To achieve 30 years of excellence in legal education, foster scholarly advancement, and serve society through a commitment to justice, professionalism, and the highest ideals of the legal profession.'
  },
  {
    id: 3,
    icon: <Award size={40} />,
    title: 'Our Values',
    desc: 'Instilling justice, ethics, and social responsibility as core values. We nurture integrity in our students, preparing them to serve their communities with dedication and purpose.'
  }
];

const VisionMission = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.grid}>
          {items.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className={styles.card}
            >
              <div className={styles.iconWrapper}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
