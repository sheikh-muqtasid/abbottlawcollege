'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, BookOpen, UserCheck } from 'lucide-react';
import Link from 'next/link';
import styles from './ProgramTabs.module.css';

const PROGRAMS = [
  {
    id: 1,
    title: 'LL.B. (4 Years)',
    duration: '4 Years',
    timing: 'Morning',
    credits: 'Syllabus Based',
    intake: 'Semester',
    desc: 'A comprehensive law degree program meticulously designed to enhance students’ understanding of law in a structured and engaging manner.',
    link: '/programs/llb'
  }
];

const ProgramTabs = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.header}>
          <span className="tagline">UNDERGRADUATE PROGRAMS</span>
          <h2>Our Academic Offerings</h2>
          <p>Abbott Law College offers a premier legal education through our flagship LLB program.</p>
        </div>

        <div className={styles.grid}>
          {PROGRAMS.map((program) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={styles.card}
            >
              <h3>{program.title}</h3>
              <p className={styles.desc}>{program.desc}</p>
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <Clock size={18} />
                  <div>
                    <span>Duration</span>
                    <p>{program.duration}</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <Calendar size={18} />
                  <div>
                    <span>Timing</span>
                    <p>{program.timing}</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <BookOpen size={18} />
                  <div>
                    <span>Structure</span>
                    <p>{program.credits}</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <UserCheck size={18} />
                  <div>
                    <span>Intake</span>
                    <p>{program.intake}</p>
                  </div>
                </div>
              </div>
              <Link href={program.link} className={styles.detailsBtn}>
                View Details
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramTabs;
