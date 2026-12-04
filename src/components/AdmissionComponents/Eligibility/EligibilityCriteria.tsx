'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import styles from './EligibilityCriteria.module.css';

const criteria = [
  {
    title: 'Admission Requirements',
    requirements: [
      'Candidate must have passed Intermediate with at least 45% Marks',
      'Candidate having intermediate equivalent degree/certification (national or international), such as A-Levels, Diploma of Associate Engineering (DAE) etc. are also eligible, conditional upon, providing equivalence certification issued by the concerned Authority',
      'Intermediate result awaiting students are also eligible (but not encouraged to apply) subject to acceptance of Provisional/ Conditional Admission terms/conditions',
      'Candidates with supply/compartment in any subject of intermediate at the time of admission are not eligible to apply. However, they will be eligible for next academic year after passing supply/compartment.',
      'Candidates having 3rd Division are not eligible to apply for admission in any circumstances',
      'Candidates with higher degree fulfilling Age limit and LAT qualified are eligible'
    ]
  }
];

const EligibilityCriteria = () => {
  return (
    <section className={`${styles.eligibility} section`}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.contentSide}>
            <span className={styles.tagline}>WHO CAN APPLY?</span>
            <h2>Eligibility Criteria</h2>
            <p>At Abbott Law College, we maintain high academic standards. Please ensure you meet the following requirements before applying.</p>
            
            <div className={styles.latNotice}>
              <AlertCircle size={24} />
              <div>
                <h4>LAT Notice</h4>
                <p>As per the orders of the Supreme Court of Pakistan, the Law Admission Test (LAT) is mandatory for all students seeking admission to the LLB program.</p>
              </div>
            </div>
          </div>

          <div className={styles.cardsSide}>
            {criteria.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                viewport={{ once: true }}
                className={styles.card}
              >
                <h3>{item.title}</h3>
                <ul className={styles.list}>
                  {item.requirements.map((req, i) => (
                    <li key={i}>
                      <CheckCircle2 size={18} />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* LAT Form Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className={styles.latFormSection}
        >
          <div className={styles.latFormContent}>
            <h3>LAT Form</h3>
            <p>LAW ADMISSION TEST FOR UNDERGRADUATE LLB DEGREE PROGRAM</p>
          </div>
          <a 
            href="https://etc.hec.gov.pk/#/webpage" 
            target="_blank" 
            rel="noopener noreferrer" 
            className={styles.latBtn}
          >
            Click here
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default EligibilityCriteria;
