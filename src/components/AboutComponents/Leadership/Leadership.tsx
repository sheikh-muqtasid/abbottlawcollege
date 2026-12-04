'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ArrowRight, X, Award } from 'lucide-react';
import styles from './Leadership.module.css';

interface Leader {
  id: string;
  role: string;
  badge: string;
  name: string;
  image: string;
  imagePosition: string;
  qualification: string;
  organization: string;
  excerpt: string;
  fullMessage: React.ReactNode;
}

const leaders: Leader[] = [
  {
    id: 'chief-executive',
    role: 'Chief Executive',
    badge: 'CHIEF EXECUTIVE',
    name: 'Adv. Afaq Saleem',
    image: '/afaq_saleem.jpeg',
    imagePosition: 'center 48%',
    qualification: 'LL.B., Advocate High Court',
    organization: 'Abbott Law College Mansehra',
    excerpt: 'Over 25 years of active legal practice and academic leadership. Dedicated to institutional excellence, bar regulatory compliance, and mentoring the next generation of legal luminaries.',
    fullMessage: (
      <>
        <p><strong>Message from the Chief Executive:</strong></p>
        <p>At Abbott Law College Mansehra, our commitment is to provide quality legal education that combines academic excellence with professional development and strong ethical values. Over my decades in the legal profession, I have witnessed the immense responsibility carried by advocates in safeguarding fundamental rights and championing the rule of law.</p>
        <p>We aim to create an environment where students are encouraged to think critically, develop practical legal skills, and prepare themselves for the responsibilities of the legal profession. Through dedicated faculty, disciplined learning, and continuous institutional development, we strive to equip our students with the knowledge and confidence required to succeed in an evolving legal landscape.</p>
        <p><strong>Professional Background:</strong> Advocate High Court; Member Khyber Pakhtunkhwa Bar Council; Specialization in Constitutional Jurisprudence, Civil Litigation, and Institutional Regulatory Governance.</p>
        <p>I welcome our students to Abbott Law College and encourage them to pursue their legal education with dedication, integrity, and a strong sense of purpose.</p>
      </>
    )
  },
  {
    id: 'managing-director',
    role: 'Managing Director',
    badge: 'MANAGING DIRECTOR',
    name: 'Adv. Zarak Ahmed Khan',
    image: '/MD.jpeg',
    imagePosition: 'center 28%',
    qualification: 'LL.B., LL.M., Advocate High Court',
    organization: 'Abbott Law College Mansehra',
    excerpt: 'Spearheading campus development and student welfare in Mansehra since 2003. Leading the clinical legal training, courtroom simulation programs, and academic administration.',
    fullMessage: (
      <>
        <p><strong>Welcome to Abbott Law College Mansehra.</strong></p>
        <p>Since the establishment of our dedicated Mansehra campus in 2003, our institution has been committed to providing quality legal education and preparing competent, ethical, and confident legal professionals. As the premier private law college in Mansehra, we take pride in our 30-year institutional legacy across the Hazara Division and remain dedicated to academic excellence, integrity, and innovation.</p>
        <p>Our mission is to create an environment where students develop the knowledge, skills, and values needed to succeed in the legal profession and contribute positively to society. Under our administrative leadership, we have integrated computerized legal libraries, introduced specialized LAT clinics, and forged close ties with district and high court bar associations.</p>
        <p><strong>Areas of Expertise:</strong> Criminal Trial Advocacy, Law of Evidence, Procedural Codes, and Clinical Legal Training Administration.</p>
        <p>I warmly welcome all students, parents, and visitors to Abbott Law College and invite you to be part of our journey towards excellence.</p>
      </>
    )
  },
  {
    id: 'executive-director',
    role: 'Executive Director',
    badge: 'EXECUTIVE DIRECTOR',
    name: 'Barrister Osama Bin Yousaf',
    image: '/executivedirector.jpeg',
    imagePosition: 'center 28%',
    qualification: 'Barrister-at-Law, Bar Transfer & International Law',
    organization: 'Abbott Law College Mansehra',
    excerpt: 'Bringing international legal training, common law advocacy standards, and modern research methodologies to undergraduate law curricula.',
    fullMessage: (
      <>
        <p><strong>Perspective from the Executive Director:</strong></p>
        <p>Legal education has become increasingly important in today’s rapidly changing world, where strong legal institutions and competent professionals are essential for the administration of justice and good governance. At Abbott Law College Mansehra, our mission is to provide quality legal education that prepares students to meet the evolving challenges of the legal profession.</p>
        <p>We believe that legal education must extend beyond textbooks and classrooms. Therefore, we place strong emphasis on practical learning, advocacy skills, moot court activities, legal research, and professional ethics. Our dedicated faculty and supportive academic environment are focused on developing confident, capable, and responsible future lawyers.</p>
        <p><strong>Professional Background:</strong> Barrister-at-Law; Specialization in International Trade Law, Commercial Arbitration, Human Rights, and Comparative Constitutional Law.</p>
        <p>I warmly welcome you to Abbott Law College Mansehra and assure you of our continued commitment to making your academic journey meaningful, productive, and memorable.</p>
      </>
    )
  }
];

const Leadership = () => {
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedLeader(null);
      }
    };
    if (selectedLeader) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedLeader]);

  return (
    <section className={`${styles.leadershipSection} section`}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <span className="badge-pill">OUR LEADERSHIP</span>
          <h2 className={styles.mainTitle}>Owners / Directors</h2>
          <p className={styles.subHeader}>
            Guiding Abbott Law College Mansehra with vision, integrity, and dedication to excellence in legal education.
          </p>
        </div>

        {/* 3 Leaders Grid - All in One Line on Desktop & Mobile */}
        <div className={styles.leadersGrid}>
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className={styles.leaderCard}
              onClick={() => setSelectedLeader(leader)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedLeader(leader);
                }
              }}
              aria-label={`Read full message from ${leader.name}`}
            >
              {/* Image Container */}
              <div className={styles.imageContainer}>
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  sizes="(max-width: 768px) 33vw, 33vw"
                  className={styles.image}
                  style={{ objectPosition: leader.imagePosition }}
                  priority={index === 0}
                />
                <div className={styles.imageOverlay} />
              </div>

              {/* Card Body */}
              <div className={styles.cardBody}>
                <div className={styles.leaderMeta}>
                  <h3 className={styles.leaderName}>{leader.name}</h3>
                </div>

                {/* Excerpt Quote (Desktop / Tablet) */}
                <div className={styles.quoteBox}>
                  <Quote size={18} className={styles.quoteIcon} />
                  <p className={styles.excerptText}>"{leader.excerpt}"</p>
                </div>

                {/* Card Action Button (Desktop / Tablet) */}
                <button
                  type="button"
                  className={styles.readMoreBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLeader(leader);
                  }}
                  aria-label={`Read full message from ${leader.name}`}
                >
                  <span>Read Full Message</span>
                  <ArrowRight size={15} className={styles.btnArrow} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Leadership Message Modal */}
      <AnimatePresence>
        {selectedLeader && (
          <div className={styles.modalOverlay} onClick={() => setSelectedLeader(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={styles.modalDialog}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setSelectedLeader(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className={styles.modalHeader}>
                <div className={styles.modalAvatarWrapper}>
                  <Image
                    src={selectedLeader.image}
                    alt={selectedLeader.name}
                    fill
                    sizes="75px"
                    className={styles.modalAvatar}
                    style={{ objectPosition: selectedLeader.imagePosition }}
                  />
                </div>
                <div className={styles.modalHeaderInfo}>
                  <div className={styles.modalRoleBadge}>OWNER / DIRECTOR</div>
                  <h3 className={styles.modalLeaderName}>{selectedLeader.name}</h3>
                  <p className={styles.modalRoleSub}>{selectedLeader.organization}</p>
                </div>
              </div>

              {/* Modal Body */}
              <div className={styles.modalContent}>
                <div className={styles.messageTitleRow}>
                  <Quote size={28} className={styles.modalQuoteIcon} />
                  <h4 className={styles.messageTitle}>Message from {selectedLeader.name}</h4>
                </div>
                <div className={styles.modalMessageText}>
                  {selectedLeader.fullMessage}
                </div>
              </div>

              {/* Modal Footer */}
              <div className={styles.modalFooter}>
                <div className={styles.modalSignature}>
                  <div className={styles.signatureName}>{selectedLeader.name}</div>
                  <div className={styles.signatureOrg}>{selectedLeader.organization}</div>
                </div>
                <button
                  type="button"
                  className={styles.modalCloseActionBtn}
                  onClick={() => setSelectedLeader(null)}
                >
                  Close Message
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Leadership;
