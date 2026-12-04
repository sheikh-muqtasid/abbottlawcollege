'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, Compass, BookOpen, HeartHandshake, ShieldCheck, Scale } from 'lucide-react';
import styles from './DetailedAboutNarrative.module.css';

export default function DetailedAboutNarrative() {
  return (
    <section className={styles.detailedSection}>
      <div className="container">
        {/* Block 1: Detailed History Narrative */}
        <div className={styles.historyBlock}>
          <div className={styles.header}>
            <span className={styles.tagline}>THREE DECADES OF DEDICATION</span>
            <h2>Our History & Institutional Legacy</h2>
            <div className={styles.divider}></div>
          </div>

          <div className={styles.historyContent}>
            <p>
              The journey of Abbott Law College began in 1995 with a pioneering vision: to establish an academic 
              sanctuary in Khyber Pakhtunkhwa where ambitious young minds could acquire world-class legal education 
              rooted in professional ethics and constitutional values. At a time when legal education in the northern 
              regions was severely underserved, forcing local students to migrate to distant metropolitan centers, 
              our founding leadership took the historic initiative to bring structured legal academia directly to the 
              Hazara Division.
            </p>
            <p>
              Recognizing the critical educational and socio-economic needs of the historic city of Mansehra, the 
              institution established its dedicated Mansehra campus in 2003. Situated strategically at Dhangri Chowk 
              near the district judicial headquarters, the college quickly became a beacon of excellence for aspiring 
              lawyers across Mansehra, Balakot, Battagram, Kohistan, and adjoining areas. Over the subsequent two decades, 
              the Mansehra campus has grown from a humble cohort into a distinguished institution accredited by the 
              <strong> Pakistan Bar Council (PBC)</strong> and permanently affiliated with <strong>Hazara University</strong>.
            </p>
            <p>
              Throughout our 30-year legacy, Abbott Law College has continually evolved to meet modern statutory and 
              technological standards. When the Supreme Court of Pakistan and the Pakistan Bar Council mandated the 
              transition from the legacy 3-year LL.B. to the standardized 5-Year collegiate law degree, our college 
              was among the earliest institutions in Khyber Pakhtunkhwa to fully revamp its infrastructure, establish an 
              advanced on-campus Moot Courtroom, and introduce digital access to national and international legal databases.
            </p>
            <p>
              Today, with more than 1,400 alumni actively serving the nation as High Court advocates, Civil Judges, 
              Judicial Magistrates, prosecutors, and corporate advisors, Abbott Law College Mansehra remains steadfast 
              in its foundational mission: empowering every graduate with intellectual acuity, unwavering courtroom 
              integrity, and a deep reverence for the Constitution of Pakistan.
            </p>
          </div>
        </div>

        {/* Block 2: Institutional Philosophy */}
        <div className={styles.philosophyBlock}>
          <div className={styles.header}>
            <span className={styles.tagline}>CORE PRINCIPLES</span>
            <h2>Institutional Philosophy & Ethical Anchors</h2>
            <p className={styles.subtitle}>
              Our pedagogical philosophy is built on five foundational pillars that shape both classroom teaching 
              and professional character.
            </p>
          </div>

          <div className={styles.philosophyGrid}>
            <div className={styles.philosophyCard}>
              <div className={styles.iconBox}><Scale size={24} /></div>
              <h3>Rigorous Legal Education</h3>
              <p>
                We reject superficial rote memorization. Our academic framework emphasizes doctrinal mastery, statutory 
                interpretation, and rigorous Socratic dialogue that trains students to deconstruct complex judicial precedents.
              </p>
            </div>

            <div className={styles.philosophyCard}>
              <div className={styles.iconBox}><ShieldCheck size={24} /></div>
              <h3>Professional Ethics & Decorum</h3>
              <p>
                A lawyer’s integrity is their greatest asset. We instill the highest standards of legal ethics, client confidentiality, 
                courtroom etiquette, and accountability to the bar and bench from day one.
              </p>
            </div>

            <div className={styles.philosophyCard}>
              <div className={styles.iconBox}><Landmark size={24} /></div>
              <h3>Practical Courtroom Advocacy</h3>
              <p>
                Law must be experienced, not just read. Through mandatory trial advocacy simulations, bail hearings, 
                and legal draftsmanship, our students develop practical trial readiness before graduation.
              </p>
            </div>

            <div className={styles.philosophyCard}>
              <div className={styles.iconBox}><BookOpen size={24} /></div>
              <h3>Scholarly Legal Research</h3>
              <p>
                We train students in comparative legal research using the Pakistan Law Site (PLS), constitutional digests, 
                and international treaties, fostering original analysis of contemporary public interest questions.
              </p>
            </div>

            <div className={styles.philosophyCard}>
              <div className={styles.iconBox}><HeartHandshake size={24} /></div>
              <h3>Community Responsibility & Pro Bono</h3>
              <p>
                Justice belongs to all. We encourage our scholars to champion fundamental human rights, public interest 
                litigation, and legal aid clinics for underprivileged segments of society.
              </p>
            </div>
          </div>
        </div>

        {/* Block 3: Academic Environment & Student Life */}
        <div className={styles.environmentBlock}>
          <div className={styles.environmentCard}>
            <div className={styles.environmentHeader}>
              <span className={styles.tagline}>THE STUDENT EXPERIENCE</span>
              <h2>Academic Environment & Daily Campus Life</h2>
            </div>
            <div className={styles.environmentBody}>
              <p>
                Life at Abbott Law College is characterized by an intellectually vibrant, collaborative, and disciplined 
                collegiate atmosphere. Students begin their mornings in modern lecture halls engaging with expert faculty 
                on substantive law, followed by research sessions in our central law library and digital computing lab.
              </p>
              <p>
                Afternoons are frequently dedicated to clinical legal workshops, guest lectures by sitting judicial 
                magistrates, and mock trials in our simulated courtroom. Beyond academic pursuits, our student body 
                actively participates in the Annual Bilingual Declamation Contests, Law Students Society debates, 
                and the Annual Sports Gala. This balanced environment ensures that our law graduates emerge as confident, 
                well-rounded advocates prepared to lead both inside and outside the courtroom.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
