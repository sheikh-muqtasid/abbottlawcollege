'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import styles from './AdmissionsFaq.module.css';

const faqs = [
  {
    q: '1. Is the HEC Law Admission Test (LAT) mandatory for all applicants?',
    a: 'Yes. Under the directives of the Supreme Court of Pakistan and the Pakistan Bar Council (PBC) Legal Education Rules, passing the Law Admission Test (LAT) conducted by the Higher Education Commission (HEC) with at least 50% marks is compulsory. No candidate can be admitted without a valid LAT scorecard.'
  },
  {
    q: '2. What minimum academic marks are required in Intermediate?',
    a: 'Applicants must have passed the Higher Secondary School Certificate (FA, FSc, I.Com, ICS, or equivalent A-Levels with IBCC Equivalence) securing at least 45% aggregate marks (second division) from a recognized Board of Intermediate and Secondary Education (BISE).'
  },
  {
    q: '3. Can students who are currently awaiting their Intermediate results apply?',
    a: 'Yes. Candidates who have appeared in their final Intermediate examinations and are awaiting official board gazettes may apply on a provisional basis by submitting a Hope Certificate issued by their college principal, provided they have cleared the HEC LAT.'
  },
  {
    q: '4. What essential documents are required at the time of admission scrutiny?',
    a: 'Applicants must furnish original and verified photocopies of: Matric / SSC certificate and DMC, Intermediate / HSSC certificate and DMC, valid HEC LAT result card, candidate CNIC or Form-B, father/guardian CNIC, domicile certificate, character certificate, and 6 passport-sized photographs on blue background.'
  },
  {
    q: '5. What is the total duration and semester breakdown of the LLB degree?',
    a: 'The program is a standardized 5-Year Bachelor of Laws (LL.B.) consisting of 10 regular academic semesters. The legacy 3-year evening programs were phased out nationwide pursuant to Supreme Court legal education judgments.'
  },
  {
    q: '6. What are the daily class timings and lecture schedules?',
    a: 'Regular collegiate law lectures operate during the morning shift, generally from 8:30 AM to 1:30 PM, Monday through Friday. Practical moot court sessions and library research clinics are scheduled during afternoon blocks.'
  },
  {
    q: '7. What are the regulations regarding age limits for LLB admissions?',
    a: 'While historical guidelines suggested a 24-year ceiling, prevailing court judgments have granted provincial reliefs. Prospective candidates of all eligible age brackets are encouraged to consult our admissions desk regarding current session quotas.'
  },
  {
    q: '8. What scholarships or tuition fee concessions are offered?',
    a: 'Abbott Law College extends generous merit scholarships of up to 50% tuition waiver for high scorers in Intermediate (80%+). Additionally, kinship discounts for siblings and need-based financial aid for deserving or orphaned students are reviewed by our Financial Aid Board.'
  },
  {
    q: '9. Is Abbott Law College formally recognized by the Pakistan Bar Council?',
    a: 'Yes. Abbott Law College Mansehra is recognized by the Pakistan Bar Council (PBC) and affiliated with Hazara University Mansehra. Graduates are fully qualified to enroll as advocates with the Khyber Pakhtunkhwa Bar Council or any provincial bar council upon completing pupilage and passing Law-GAT.'
  },
  {
    q: '10. How do I apply online through the website?',
    a: 'Click on the "Apply Now" button on our homepage to access the multi-step online admission portal. Fill in your personal details, guardian information, academic marks, and upload scanned copies of your certificates and photo. You will receive an application tracking ID upon submission.'
  },
  {
    q: '11. Are student transport and hostel accommodations available?',
    a: 'The college assists out-of-district students by recommending secure, vetted private hostel facilities located within walking distance of the campus. Dedicated student commuter transport routes connect Mansehra with Abbottabad, Haripur, and surrounding towns.'
  },
  {
    q: '12. Where is the campus located and when can I visit for an in-person tour?',
    a: 'Our campus is located opposite the WAPDA Grid Station, Dhangri Chowk, Mansehra. The Admissions & Information Desk is open Monday through Saturday from 8:00 AM to 3:30 PM for campus tours, prospectus collection, and personalized counseling.'
  }
];

export default function AdmissionsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className={styles.faqSection}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tagline}>CLEAR GUIDANCE</span>
          <h2>Frequently Asked Questions About Admissions</h2>
          <p className={styles.subtitle}>
            Find detailed, statutory, and procedural answers to the most common queries from prospective law students and parents.
          </p>
        </div>

        <div className={styles.faqGrid}>
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`${styles.card} ${openIndex === idx ? styles.cardActive : ''}`}
            >
              <button 
                className={styles.questionButton} 
                onClick={() => toggle(idx)}
                aria-expanded={openIndex === idx}
              >
                <span className={styles.questionText}>{faq.q}</span>
                <ChevronDown 
                  size={20} 
                  className={`${styles.chevron} ${openIndex === idx ? styles.chevronRotate : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className={styles.answerWrapper}
                  >
                    <p>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
