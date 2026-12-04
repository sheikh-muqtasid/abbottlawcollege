'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, Briefcase, GraduationCap, Award } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import styles from './AlumniGrid.module.css';

const alumniData = [
  {
    id: 1,
    name: 'Advocate Legal Practitioner',
    graduationYear: 'LLB Batch',
    profession: 'Senior High Court Advocate',
    organization: 'High Court & District Bar',
    linkedin: '#',
    email: 'alumni@alcmansehra.edu.pk'
  },
  {
    id: 2,
    name: 'Corporate Legal Counsel',
    graduationYear: 'LLB Graduate',
    profession: 'Legal Consultant',
    organization: 'Corporate Advisory Firm',
    linkedin: '#',
    email: 'alumni@alcmansehra.edu.pk'
  },
  {
    id: 3,
    name: 'Judicial Officer Candidate',
    graduationYear: 'Law Alumnus',
    profession: 'Civil Judge / Judicial Scholar',
    organization: 'Judicial Services',
    linkedin: '#',
    email: 'alumni@alcmansehra.edu.pk'
  },
  {
    id: 4,
    name: 'Public Prosecutor Alumnus',
    graduationYear: 'LLB Graduate',
    profession: 'District Prosecutor',
    organization: 'Prosecution Department',
    linkedin: '#',
    email: 'alumni@alcmansehra.edu.pk'
  }
];

const AlumniGrid = () => {
  return (
    <section className="section pt-0">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge-pill">ALUMNI NETWORK</span>
          <h2 style={{ fontSize: '2.5rem', marginTop: '10px', color: 'var(--primary)' }}>Mansehra Alumni</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '10px auto 0' }}>
            Our graduates serve as distinguished advocates, corporate legal advisors, and judicial professionals across Pakistan.
          </p>
        </div>

        <div className={styles.grid}>
          {alumniData.map((person, index) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, #061529 0%, #0a2240 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--secondary)'
                }}>
                  <Award size={64} style={{ opacity: 0.85 }} />
                </div>
                <div className={styles.overlay}>
                  <div className={styles.socials}>
                    <a href={`mailto:${person.email}`} title="Email"><Mail size={20} /></a>
                    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn"><FaLinkedin size={20} /></a>
                  </div>
                </div>
              </div>
              <div className={styles.info}>
                <div className={styles.gradYear}>
                  <GraduationCap size={14} />
                  <span>{person.graduationYear}</span>
                </div>
                <h3>{person.name}</h3>
                <div className={styles.profession}>
                  <Briefcase size={16} />
                  <p>{person.profession} • {person.organization}</p>
                </div>
                <button className={styles.connectBtn}>Alumni Directory</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AlumniGrid;
