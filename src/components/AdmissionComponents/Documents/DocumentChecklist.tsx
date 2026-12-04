'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck } from 'lucide-react';
import styles from './DocumentChecklist.module.css';

const docs = [
  'Four recent passport size photographs (Blue background).',
  'Three attested photocopies of Matric/SSC Certificate.',
  'Three attested photocopies of Intermediate/HSSC Certificate.',
  'Attested photocopy of CNIC or B-Form.',
  'Attested photocopy of Father/Guardian CNIC.',
  'Original Character Certificate from the head of the last institution.',
  'Original LAT Result Card (for LLB applicants).',
  'NOC/Migration Certificate (if applicable).'
];

const DocumentChecklist = () => {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.header}>
            <ClipboardCheck size={48} className={styles.mainIcon} />
            <h2>Document Checklist</h2>
            <p>Please ensure you have the following documents ready for a smooth admission process.</p>
          </div>

          <div className={styles.listGrid}>
            {docs.map((doc, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className={styles.docItem}
              >
                <div className={styles.bullet}></div>
                <p>{doc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentChecklist;
