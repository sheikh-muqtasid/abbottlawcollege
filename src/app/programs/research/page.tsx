'use client';

import React from 'react';
import { motion } from 'framer-motion';
import PageHero from "@/components/Common/PageHero/PageHero";
import { Search, Lightbulb, Users, Globe } from 'lucide-react';
import styles from './Research.module.css';

const researchAreas = [
  {
    title: 'Constitutional Law',
    desc: 'Deep dives into constitutional developments and judicial activism in Pakistan.'
  },
  {
    title: 'International Law',
    desc: 'Research on global legal frameworks and their local implications.'
  },
  {
    title: 'Criminal Justice',
    desc: 'Innovating legal procedures and analyzing crime trends for better justice delivery.'
  },
  {
    title: 'Human Rights',
    desc: 'Advocacy through research on protection of fundamental rights and social justice.'
  }
];

export default function ResearchDetails() {
  return (
    <div className={styles.researchPage}>
      <PageHero title="Legal Research & Development" image="/images/academics-hero-v3.png" />
      
      <section className="section">
        <div className="container">
          <div className={styles.introContent}>
            <div className={styles.textSide}>
              <span className="tagline">INNOVATION IN LAW</span>
              <h2>Pioneering Legal Thought</h2>
              <p>
                At Abbott Law College, research is at the heart of our academic mission. We encourage students and faculty to engage in rigorous scholarly activities that push the boundaries of legal knowledge and contribute to the development of a more just society.
              </p>
              
              <div className={styles.stats}>
                <div className={styles.statItem}>
                  <h3>50+</h3>
                  <p>Published Papers</p>
                </div>
                <div className={styles.statItem}>
                  <h3>10+</h3>
                  <p>Semester Symposiums</p>
                </div>
                <div className={styles.statItem}>
                  <h3>20+</h3>
                  <p>Expert Researchers</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.gridSection}>
            <div className={styles.header}>
              <h2>Core Research Areas</h2>
              <p>Specialized fields where our researchers are making a significant impact.</p>
            </div>

            <div className={styles.grid}>
              {researchAreas.map((area, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={styles.card}
                >
                  <Search className={styles.icon} />
                  <h3>{area.title}</h3>
                  <p>{area.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
