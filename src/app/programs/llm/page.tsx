import React from 'react';
import type { Metadata } from 'next';
import PageHero from "@/components/Common/PageHero/PageHero";
import { Scale, ArrowRight, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import styles from './LLMNotice.module.css';

export const metadata: Metadata = {
  title: 'Postgraduate Legal Studies & LL.M. Information',
  description:
    'Academic guidance and affiliation details regarding postgraduate LL.M. legal studies and our accredited 5-Year Bachelor of Laws (LL.B.) program in Mansehra.',
  keywords: [
    'LLM Abbott Law College',
    'Postgraduate Law Pakistan',
    'LLM Hazara University',
    'Master of Laws Mansehra',
    'LLB Abbott Law College',
  ],
  openGraph: {
    title: 'Postgraduate Legal Studies & LL.M. Information',
    description:
      'Information and guidance for students interested in postgraduate LL.M. studies through affiliated university programs.',
    url: 'https://www.abbottlawcollegemansehra.com/programs/llm',
    type: 'website',
  },
};

export default function LLMNoticePage() {
  return (
    <>
      <PageHero title="Postgraduate Legal Studies Notice" image="/images/academics-hero-v3.png" />
      
      <section className={styles.noticeSection}>
        <div className="container">
          <div className={styles.card}>
            <div className={styles.iconCircle}>
              <Scale size={42} />
            </div>

            <span className={styles.badge}>ACADEMIC AFFILIATION NOTICE</span>
            <h2>Postgraduate Legal Education & LL.M. Program Information</h2>

            <p className={styles.leadText}>
              Abbott Law College Mansehra is committed to delivering premier legal education accredited by the 
              <strong> Pakistan Bar Council (PBC)</strong> and affiliated with <strong>Hazara University</strong>.
            </p>

            <div className={styles.noticeBox}>
              <p>
                In strict accordance with Pakistan Bar Council legal education standards and university affiliation statutes, 
                our campus specializes in the core <strong>Bachelor of Laws (LL.B.)</strong> degree program, practical clinical advocacy, 
                and courtroom trial simulation.
              </p>
              <p>
                Postgraduate Master of Laws (LL.M.) coursework in the region is administered directly by university postgraduate faculties. 
                Aspirants seeking LL.M. admission guidelines or wanting to begin their legal journey with our accredited LL.B. degree 
                are encouraged to consult our academic advisory desk.
              </p>
            </div>

            <div className={styles.actionRow}>
              <Link href="/programs/llb" className="btn-secondary">
                Explore Bachelor of Laws (LL.B.) <ArrowRight size={18} />
              </Link>
              <Link href="/admissions" className={styles.outlineBtn}>
                Admissions Criteria & LAT Guide
              </Link>
            </div>

            <div className={styles.helpFooter}>
              <span>Need academic counseling?</span>
              <div className={styles.contactChips}>
                <a href="tel:+923715967227" className={styles.chip}>
                  <Phone size={14} /> +92 371 5967227
                </a>
                <a href="mailto:abbotlawcollagemansehra@gmail.com" className={styles.chip}>
                  <Mail size={14} /> abbotlawcollagemansehra@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
