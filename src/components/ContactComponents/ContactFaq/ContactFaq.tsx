'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Clock, MapPin, Phone, Mail } from 'lucide-react';
import styles from './ContactFaq.module.css';

const contactFaqs = [
  {
    q: 'What are the official campus operating and office visiting hours?',
    a: 'The administrative and admissions offices operate Monday through Saturday from 8:00 AM to 3:30 PM. The campus is closed on Sundays and gazetted public holidays.'
  },
  {
    q: 'Can prospective students and parents schedule an in-person campus tour?',
    a: 'Yes, visitors are warmly welcomed. You can walk in during office hours or call ahead at +92 371 5967227 to schedule an appointment with the Admissions Counselor and view our Moot Courtroom, Law Library, and lecture halls.'
  },
  {
    q: 'How do I reach the campus from the Mansehra General Bus Stand or Hazara Motorway?',
    a: 'The college is situated opposite the WAPDA Grid Station, Dhangri Chowk, on the main arterial road in Mansehra. It is easily accessible via local cab, auto-rickshaw, or student vans within 7–10 minutes from the main Mansehra Bus Terminal and Hazara Motorway Interchange.'
  },
  {
    q: 'How quickly does the administration respond to contact form inquiries?',
    a: 'Online contact inquiries sent via the form above are typically reviewed and answered within 24 to 48 business hours by our admissions desk or registrar office.'
  },
  {
    q: 'Who should I contact for student transcript or degree verification?',
    a: 'Degree verification and transcript inquiries should be directed to the Controller of Examinations Desk via email at abbotlawcollagemansehra@gmail.com with your student registration number and scanned copy of your DMC.'
  },
  {
    q: 'Can I submit admission forms and documents directly at the campus counter?',
    a: 'Yes. While online application via the website is fast and recommended, candidates can also collect hard-copy prospectuses and submit physical application packets directly to the Admissions Counter at Dhangri Chowk.'
  },
  {
    q: 'Is parking available on-campus for visitors and students?',
    a: 'Yes, designated parking spaces are provided on campus grounds for visitors, faculty, and student vehicles.'
  }
];

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tagline}>VISIT & CONTACT INQUIRIES</span>
          <h2>Frequently Asked Questions About Visiting & Contacting</h2>
          <p className={styles.subtitle}>
            Essential details regarding campus access, administrative timings, and support channels.
          </p>
        </div>

        <div className={styles.faqList}>
          {contactFaqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`${styles.item} ${openIndex === idx ? styles.itemActive : ''}`}
            >
              <button 
                className={styles.questionBtn} 
                onClick={() => toggle(idx)}
                aria-expanded={openIndex === idx}
              >
                <span>{faq.q}</span>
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
