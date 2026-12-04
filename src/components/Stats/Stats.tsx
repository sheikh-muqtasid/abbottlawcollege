'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, Award, BookOpen } from 'lucide-react';
import styles from './Stats.module.css';

const statItems = [
  { id: 1, icon: <Users size={30} />, value: '500+', label: 'Legal Scholars' },
  { id: 2, icon: <GraduationCap size={30} />, value: '1400+', label: 'Graduates' },
  { id: 3, icon: <Award size={30} />, value: '30+', label: 'Years Excellence' },
  { id: 4, icon: <BookOpen size={30} />, value: '80+', label: 'Faculty & Staff' }
];

const Stats = () => {
  return (
    <section id="stats-section" className={styles.stats}>
      <div className="container">
        <div className={styles.statsGrid}>
          {statItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className={styles.statItem}
            >
              <div className={styles.iconWrapper}>{item.icon}</div>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
