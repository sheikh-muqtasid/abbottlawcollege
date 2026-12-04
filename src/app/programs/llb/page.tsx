'use client';

import React from 'react';
import { motion } from 'framer-motion';
import PageHero from "@/components/Common/PageHero/PageHero";
import { Book, GraduationCap, CheckCircle2, ChevronRight } from 'lucide-react';
import styles from './LLBDetails.module.css';

const syllabus = [
  {
    part: 'LL.B. PART 1',
    subjects: [
      { name: 'English-I', marks: '100' },
      { name: 'Islamiat/Ethical Behaviour & Pak Studies', marks: '60/40' },
      { name: 'Introduction to Sociology/Economics', marks: '50/50' },
      { name: 'Introduction to LAW/Legal System of Pakistan', marks: '50/50' },
      { name: 'Principles of Political Science/History of South-Asia', marks: '50/50' },
      { name: 'Introduction to Logic & Reasoning/Psychology', marks: '50/50' }
    ]
  },
  {
    part: 'LL.B. PART 2',
    subjects: [
      { name: 'English-II', marks: '100' },
      { name: 'Islamic Jurisprudence', marks: '100' },
      { name: 'Constitutional Law-I (UK & US)', marks: '100' },
      { name: 'Jurisprudence', marks: '100' },
      { name: 'Law of Contract', marks: '100' },
      { name: 'Human-Rights Law/Skills Development', marks: '50/50' }
    ]
  },
  {
    part: 'LL.B. PART 3',
    subjects: [
      { name: 'Constitutional Law-II (Pakistan)', marks: '60/40' },
      { name: 'Law of Torts', marks: '100' },
      { name: 'Islamic Personal Law', marks: '100' },
      { name: 'Criminal Law', marks: '100' },
      { name: 'Law of Property', marks: '100' },
      { name: 'Law of Business Organization', marks: '100' }
    ]
  },
  {
    part: 'LL.B. PART 4',
    subjects: [
      { name: 'Public International Law', marks: '100' },
      { name: 'Law of Equity and Specific Relief', marks: '100' },
      { name: 'Civil Procedure', marks: '100' },
      { name: 'Criminal Procedure', marks: '100' },
      { name: 'Law of Evidence/Professional Ethics', marks: '80/20' },
      { name: 'Legal Drafting', marks: '100' }
    ]
  }
];

export default function LLBDetails() {
  return (
    <div className={styles.llbPage}>
      <PageHero title="LL.B. (4 Years) Program" image="/images/academics-hero-v3.png" />
      
      <section className="section">
        <div className="container">
          <div className={styles.introContent}>
            <div className={styles.textSide}>
              <span className="tagline">PROGRAM OVERVIEW</span>
              <h2>The Flagship Legal Degree</h2>
              <p>
                The comprehensive course outline of Abbott Law College has been meticulously designed to enhance students’ understanding of law in a structured and engaging manner, equipping them with the essential knowledge and skills that will not only deepen their legal acumen but also serve as a strong foundation for their future academic and professional endeavors.
              </p>
              
              <div className={styles.highlights}>
                <div className={styles.highlight}>
                  <CheckCircle2 className={styles.checkIcon} />
                  <span>HEC & Pakistan Bar Council Recognized</span>
                </div>
                <div className={styles.highlight}>
                  <CheckCircle2 className={styles.checkIcon} />
                  <span>Expert Faculty & Professional Mentors</span>
                </div>
                <div className={styles.highlight}>
                  <CheckCircle2 className={styles.checkIcon} />
                  <span>Practical Legal Training & Moot Courts</span>
                </div>
              </div>
            </div>
            
            <div className={styles.statsCard}>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><GraduationCap size={24} /></div>
                <div>
                  <label>Level</label>
                  <p>Undergraduate</p>
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><Book size={24} /></div>
                <div>
                  <label>Duration</label>
                  <p>4 Years (Semester)</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.syllabusSection}>
            <div className={styles.syllabusHeader}>
              <h2>Comprehensive Syllabus</h2>
              <p>A detailed breakdown of the four-year legal journey at Abbott Law College.</p>
            </div>

            <div className={styles.syllabusGrid}>
              {syllabus.map((part, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={styles.partCard}
                >
                  <div className={styles.partHeader}>
                    <h3>{part.part}</h3>
                  </div>
                  <ul className={styles.subjectList}>
                    {part.subjects.map((subject, sIndex) => (
                      <li key={sIndex}>
                        <ChevronRight size={16} className={styles.bullet} />
                        <span className={styles.subjectName}>{subject.name}</span>
                        <span className={styles.marks}>{subject.marks} Marks</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
