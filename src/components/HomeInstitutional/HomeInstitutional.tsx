'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Scale,
  Gavel,
  BookOpen,
  Award,
  Users,
  Building,
  MapPin,
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import styles from './HomeInstitutional.module.css';

const pillars = [
  {
    icon: <ShieldCheck size={28} />,
    title: 'Pakistan Bar Council (PBC) & University Affiliation',
    desc: 'Our 5-Year LLB program is formally accredited by the Pakistan Bar Council and affiliated with Hazara University. Graduates are immediately eligible to pursue bar council licensing and courtroom practice.'
  },
  {
    icon: <Gavel size={28} />,
    title: 'High Court Litigators & Distinguished Faculty',
    desc: 'Instruction is led by practicing advocates of the High Court and legal scholars who bridge statutory doctrine with practical procedural tactics, cross-examination, and appellate brief writing.'
  },
  {
    icon: <Scale size={28} />,
    title: 'On-Campus Moot Court & Clinical Training',
    desc: 'Our dedicated courtroom simulation lab enables law students to argue mock constitutional appeals, draft plaints and bail petitions, and develop poise under judicial cross-questioning.'
  },
  {
    icon: <BookOpen size={28} />,
    title: 'Comprehensive Digital & Physical Law Library',
    desc: 'Students utilize extensive physical holdings alongside full online subscriptions to the Pakistan Law Site (PLS), Supreme Court Monthly Review (SCMR), PLD, and foreign common law digests.'
  },
  {
    icon: <Award size={28} />,
    title: 'Law Admission Test (LAT) & Law-GAT Preparation',
    desc: 'We provide specialized workshops and preparatory clinics to help students excel in the HEC LAT entrance test and successfully clear the post-graduation Law-GAT bar licensing exam.'
  },
  {
    icon: <GraduationCap size={28} />,
    title: 'Merit Scholarships & Accessible Fee Structure',
    desc: 'Committed to social mobility, Abbott Law College offers generous academic merit scholarships (up to 50% tuition reduction), sibling concessions, and need-based financial aid.'
  },
  {
    icon: <Users size={28} />,
    title: '1,400+ Alumni Serving in Judiciary & High Courts',
    desc: 'Over three decades of institutional heritage have produced judicial magistrates, civil judges, public prosecutors, corporate legal advisors, and distinguished private advocates.'
  }
];

export default function HomeInstitutional() {
  return (
    <section className={styles.institutionalSection}>
      <div className="container">
        {/* Section 1: Detailed About Narrative */}
        <div className={styles.narrativeBlock}>
          <div className={styles.narrativeHeader}>
            <span className={styles.tagline}>INSTITUTIONAL EXCELLENCE</span>
            <h2>About Abbott Law College Mansehra</h2>
            <div className={styles.accentLine}></div>
          </div>

          <div className={styles.narrativeText}>
            <p>
              Established with an enduring commitment to academic rigor and professional integrity,
              <strong> Abbott Law College Mansehra</strong> stands as the foremost institution for legal education
              in the Hazara Division of Khyber Pakhtunkhwa. Operating as the premier specialized private law college
              in Mansehra, our campus provides an immersive collegiate environment where prospective advocates
              and judicial aspirants cultivate critical thinking, statutory interpretation, and ethical trial advocacy.
            </p>
            <p>
              Located opposite the WAPDA Grid Station at Dhangri Chowk, our campus is purpose-built to facilitate
              both traditional doctrinal instruction and modern clinical legal education. Under the visionary
              guidance of Chief Executive Adv. Afaq Saleem and Managing Director Adv. Zarak Ahmed Khan, Abbott Law
              College bridges the gap between lecture hall theory and real-world courtroom practice. Our curriculum
              is meticulously structured in accordance with Pakistan Bar Council Legal Education Rules, ensuring
              that every student masters the foundational pillars of jurisprudence, constitutional law, procedural codes,
              and legal drafting.
            </p>
            <p>
              What truly sets our institution apart is our deeply student-centric ecosystem. We maintain a low
              student-to-faculty ratio, guaranteeing personalized mentorship from seasoned litigators and academic scholars.
              From regular courtroom simulation exercises in our on-campus Moot Court Hall to guided research on the
              Pakistan Law Site, we empower our students with the intellectual stamina and professional demeanor required
              to excel in competitive judicial service examinations, civil litigation, and corporate counsel.
            </p>
          </div>
        </div>

        {/* Section 2: Why Study Law at Abbott Law College? (7 Detailed Points) */}
        <div className={styles.pillarsBlock}>
          <div className={styles.narrativeHeader}>
            <span className={styles.tagline}>WHY CHOOSE US</span>
            <h2>Why Study Law at Abbott Law College?</h2>
            <p className={styles.subtitle}>
              Discover the distinctive academic advantages, practical facilities, and institutional traditions
              that define our legal education.
            </p>
          </div>

          <div className={styles.pillarsGrid}>
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className={styles.pillarCard}
              >
                <div className={styles.pillarIconWrapper}>{pillar.icon}</div>
                <div className={styles.pillarContent}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 3: Law Education in Mansehra & Regional Context */}
        <div className={styles.contextBlock}>
          <div className={styles.contextCard}>
            <div className={styles.contextHeader}>
              <div className={styles.pinIcon}>
                <MapPin size={28} />
              </div>
              <div>
                <span className={styles.tagline}>REGIONAL IMPACT</span>
                <h2>Legal Education in Mansehra & Hazara Division</h2>
              </div>
            </div>

            <div className={styles.contextBody}>
              <p>
                The Hazara Division—comprising Mansehra, Abbottabad, Haripur, and surrounding northern districts—has
                a rich tradition of civic leadership and judicial service. For decades, ambitious students from
                Mansehra and the Northern Areas often had to relocate to distant urban metropolises to access quality
                legal instruction, placing heavy financial burdens on families.
              </p>
              <p>
                Abbott Law College transformed this educational landscape by establishing a dedicated campus in
                Mansehra in 2003. Situated near the district judicial complex, bar associations, and administrative
                centers, the college provides local students with direct proximity to trial courts, senior advocates,
                and legal aid organizations. This regional accessibility has opened doors for hundreds of students,
                fostering localized legal talent committed to upholding the rule of law, protecting fundamental constitutional
                rights, and serving the communities of Khyber Pakhtunkhwa.
              </p>
            </div>

            <div className={styles.contextFooter}>
              <Link href="/programs/llb" className="btn-secondary">
                Explore LLB 4-Year Curriculum <ArrowRight size={16} />
              </Link>
              <Link href="/admissions" className={styles.secondaryLink}>
                Review Admissions Process & LAT Guidelines &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
