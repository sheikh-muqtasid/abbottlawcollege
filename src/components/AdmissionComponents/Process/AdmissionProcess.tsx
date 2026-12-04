'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Upload, Search, CheckCircle, CreditCard } from 'lucide-react';
import styles from './AdmissionProcess.module.css';

const steps = [
  {
    id: 1,
    icon: <FileText size={32} />,
    title: 'Online Application',
    desc: 'Complete the "Application Details" form on our official admissions portal.'
  },
  {
    id: 2,
    icon: <Upload size={32} />,
    title: 'Document Submission',
    desc: 'Upload digital copies of your matric/intermediate transcripts and LAT result.'
  },
  {
    id: 3,
    icon: <Search size={32} />,
    title: 'Institutional Review',
    desc: 'The admissions committee evaluates your academic record and LAT marks.'
  },
  {
    id: 4,
    icon: <CheckCircle size={32} />,
    title: 'Admission Decision',
    desc: 'Decisions are released via email and our portal according to the schedule.'
  },
  {
    id: 5,
    icon: <CreditCard size={32} />,
    title: 'Enrollment Confirmation',
    desc: 'Selected students must confirm their admission by the specified deadline.'
  }
];

const AdmissionProcess = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tagline}>ADMISSION GUIDE</span>
          <h2>Your Path to a Legal Career</h2>
          <p>Follow these five simple steps to secure your future at Abbott Law College.</p>
        </div>

        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={styles.stepCard}
            >
              <div className={styles.number}>{step.id}</div>
              <div className={styles.iconBox}>{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcess;
