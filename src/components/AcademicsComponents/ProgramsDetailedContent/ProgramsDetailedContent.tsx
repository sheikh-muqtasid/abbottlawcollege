'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scale, 
  BookOpen, 
  GraduationCap, 
  Gavel, 
  FileCheck, 
  Clock, 
  CheckCircle2, 
  ChevronDown, 
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import styles from './ProgramsDetailedContent.module.css';

const programFaqs = [
  {
    q: 'What is the official duration and academic structure of the LLB program?',
    a: 'Under Pakistan Bar Council (PBC) Legal Education Rules and the Supreme Court mandate, the Bachelor of Laws (LL.B.) is a 5-Year collegiate program comprising 10 academic semesters. Each academic year consists of two semesters covering foundational, substantive, procedural, and clinical legal education.'
  },
  {
    q: 'Is passing the HEC Law Admission Test (LAT) mandatory for admission?',
    a: 'Yes. Passing the HEC LAT with at least 50% marks is a strict statutory prerequisite mandated by the Supreme Court of Pakistan and the Pakistan Bar Council. No recognized law institution can grant provisional or permanent admission without a verified LAT result card.'
  },
  {
    q: 'Is the degree recognized by the Pakistan Bar Council and Higher Education Commission?',
    a: 'Absolutely. Abbott Law College Mansehra is formally recognized by the Pakistan Bar Council (PBC) and permanently affiliated with Hazara University Mansehra, which is recognized by the Higher Education Commission (HEC). Graduates are fully entitled to enroll with Provincial Bar Councils.'
  },
  {
    q: 'How are semester examinations conducted and degrees awarded?',
    a: 'All semester terminal examinations are conducted under the official auspices, supervision, and paper-setting standards of the Hazara University Controller of Examinations. Degrees and official transcripts are conferred directly by Hazara University.'
  },
  {
    q: 'What practical moot court and clinical legal training is offered?',
    a: 'Students undergo mandatory clinical advocacy training in our on-campus Moot Courtroom. Training includes drafting plaints, written statements, constitutional petitions, and appellate briefs, followed by oral arguments and mock trials before panels of seasoned litigators and sitting judges.'
  },
  {
    q: 'What are the minimum attendance and assessment criteria to sit for exams?',
    a: 'Students must maintain a minimum of 75% lecture attendance in each registered course. Course assessment comprises sessional marks (quizzes, legal research assignments, class presentations, and mid-term exams) along with the terminal university examination.'
  },
  {
    q: 'Can students transfer credits from other recognized law colleges?',
    a: 'Migration or credit transfer is permissible in strict accordance with Hazara University migration statutes and PBC regulations, subject to availability of seats, equivalence of completed coursework, and an official No Objection Certificate (NOC) from the parent institution.'
  },
  {
    q: 'What career and postgraduate opportunities are available after completing the LLB?',
    a: 'Graduates can pursue professional advocacy before the District and High Courts upon clearing the Law-GAT and pupilage. Other premier pathways include competitive judicial examinations (Civil Judge / Judicial Magistrate), civil superior services (CSS / PMS), corporate counsel, and postgraduate Master of Laws (LL.M.) studies.'
  }
];

export default function ProgramsDetailedContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className={styles.programsDetailedSection}>
      <div className="container">
        {/* Doctrinal Overview */}
        <div className={styles.overviewBlock}>
          <div className={styles.header}>
            <span className={styles.tagline}>ACADEMIC FRAMEWORK</span>
            <h2>Comprehensive Legal Scholarship & Practical Training</h2>
            <p className={styles.lead}>
              The Bachelor of Laws (LL.B.) program at Abbott Law College Mansehra combines doctrinal depth, 
              constitutional consciousness, and rigorous clinical advocacy to prepare students for the demands 
              of modern legal practice.
            </p>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailCard}>
              <div className={styles.detailIcon}><Scale size={24} /></div>
              <h3>Substantive Legal Doctrine</h3>
              <p>
                Students develop deep understanding of contract law, torts, criminal law, constitutional jurisprudence, 
                Islamic personal law, and public international law through Socratic classroom dialogue.
              </p>
            </div>

            <div className={styles.detailCard}>
              <div className={styles.detailIcon}><Gavel size={24} /></div>
              <h3>Procedural & Evidentiary Codes</h3>
              <p>
                Advanced years focus extensively on statutory procedural mechanisms: the Code of Civil Procedure (CPC), 
                Code of Criminal Procedure (CrPC), and Qanun-e-Shahadat Order 1984 (Law of Evidence).
              </p>
            </div>

            <div className={styles.detailCard}>
              <div className={styles.detailIcon}><BookOpen size={24} /></div>
              <h3>Legal Research & Statutory Interpretation</h3>
              <p>
                Hands-on training in computerized legal databases, case-law citation, ratio decidendi analysis, 
                and comparative legal research using the Pakistan Law Site (PLS).
              </p>
            </div>

            <div className={styles.detailCard}>
              <div className={styles.detailIcon}><Award size={24} /></div>
              <h3>Trial Advocacy & Mooting</h3>
              <p>
                Practical litigation readiness developed inside our dedicated courtroom facility through 
                witness examination drills, legal notice drafting, and bilingual appellate mock trials.
              </p>
            </div>
          </div>
        </div>

        {/* Teaching Methodology & Assessment */}
        <div className={styles.methodologyBlock}>
          <div className={styles.methodologyCard}>
            <div className={styles.methodologyHeader}>
              <span className={styles.tagline}>PEDAGOGY & RIGOR</span>
              <h2>Teaching Methodology & Assessment Standards</h2>
            </div>
            <div className={styles.methodologyBody}>
              <p>
                Legal education at Abbott Law College is delivered through a balanced blend of classical 
                lectures, the Socratic inquiry method, and case-study analysis. Rather than passive note-taking, 
                professors challenge students to dissect landmark judgments of the Supreme Court of Pakistan 
                and foreign common-law jurisdictions.
              </p>
              <p>
                Academic performance is evaluated comprehensively through continuous sessional assessments, 
                mid-term examinations, research dissertations, and final terminal examinations conducted by 
                Hazara University. This rigorous regime guarantees that graduates possess the analytical poise 
                and statutory mastery required to pass the Law-GAT and succeed before the bar and bench.
              </p>
            </div>
            <div className={styles.methodologyFooter}>
              <Link href="/programs/llb" className="btn-secondary">
                View Detailed 5-Year Syllabus & Subjects <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Program FAQs */}
        <div className={styles.faqBlock}>
          <div className={styles.header}>
            <span className={styles.tagline}>FREQUENTLY ASKED QUESTIONS</span>
            <h2>LLB Program & Curricular Inquiries</h2>
            <p className={styles.subtitle}>
              Clear, transparent answers to the most common academic questions regarding the Bachelor of Laws.
            </p>
          </div>

          <div className={styles.faqAccordion}>
            {programFaqs.map((faq, index) => (
              <div 
                key={index} 
                className={`${styles.faqItem} ${openFaq === index ? styles.faqItemOpen : ''}`}
              >
                <button 
                  className={styles.faqQuestion} 
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.q}</span>
                  <ChevronDown 
                    size={20} 
                    className={`${styles.faqChevron} ${openFaq === index ? styles.faqChevronRotate : ''}`} 
                  />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className={styles.faqAnswer}
                    >
                      <p>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
