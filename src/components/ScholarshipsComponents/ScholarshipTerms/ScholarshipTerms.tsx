'use client';

import React from 'react';
import { 
  FileText, 
  ShieldAlert, 
  RefreshCw, 
  CheckCircle2, 
  Users, 
  Scale, 
  DollarSign, 
  AlertTriangle 
} from 'lucide-react';
import styles from './ScholarshipTerms.module.css';

const termsList = [
  {
    icon: <DollarSign size={24} />,
    title: 'Scope & Applicability',
    points: [
      'Scholarship fee concessions apply exclusively to tuition fees.',
      'One-time admission registration, Hazara University examination fees, and annual library funds are non-exemptible.',
      'Awards cannot be converted into cash or transferred to another individual.'
    ]
  },
  {
    icon: <RefreshCw size={24} />,
    title: 'Semester Review & Academic Standing',
    points: [
      'All scholarships are subject to mandatory semester-by-semester performance reviews.',
      'Merit scholarship recipients must maintain a minimum semester GPA of 3.00 (or 65%+ marks in university terminal examinations).',
      'A minimum of 80% lecture attendance across all registered law modules is strictly required.'
    ]
  },
  {
    icon: <AlertTriangle size={24} />,
    title: 'Grounds for Suspension or Forfeiture',
    points: [
      'Academic failure or a "Supply" in any paper results in immediate suspension of fee concession.',
      'Any disciplinary violation, involvement in misconduct, or breach of the college code of conduct warrants permanent cancellation.',
      'Submission of false income data or fabricated credentials leads to retroactive fee recovery and expulsion.'
    ]
  },
  {
    icon: <FileText size={24} />,
    title: 'Renewal & Verification Protocol',
    points: [
      'Recipients must submit their verified semester Detailed Marks Certificate (DMC) within 10 days of university result declaration.',
      'Need-based applicants must furnish an updated verified income certificate or salary slip annually.',
      'Kinship discount requires proof of ongoing enrollment of both siblings.'
    ]
  }
];

export default function ScholarshipTerms() {
  return (
    <section className={styles.termsSection}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tagline}>REGULATORY TRANSPARENCY</span>
          <h2>Scholarship Terms, Conditions & Renewal Policy</h2>
          <p className={styles.subtitle}>
            Official institutional guidelines governing merit awards, need-based financial aid, and continuous eligibility.
          </p>
        </div>

        <div className={styles.termsGrid}>
          {termsList.map((item, idx) => (
            <div key={idx} className={styles.termCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconCircle}>{item.icon}</div>
                <h3>{item.title}</h3>
              </div>
              <ul className={styles.pointsList}>
                {item.points.map((pt, pIdx) => (
                  <li key={pIdx}>
                    <CheckCircle2 size={16} className={styles.checkIcon} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Oversight Committee Note */}
        <div className={styles.oversightCard}>
          <div className={styles.oversightIcon}>
            <Scale size={28} />
          </div>
          <div className={styles.oversightContent}>
            <h4>Institutional Financial Aid Committee (IFAC)</h4>
            <p>
              All scholarship quotas, waivers, and hardship appeals are evaluated independently by the 5-member 
              Institutional Financial Aid Committee comprising the Managing Director, Senior Faculty Representative, 
              Registrar, and Chief Finance Officer. The committee’s decisions are final, impartial, and documented in official minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
