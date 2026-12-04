import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/Common/PageHero/PageHero';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import styles from '../privacy/LegalPage.module.css';

export const metadata: Metadata = {
  title: 'Disclaimer | Abbott Law College Mansehra',
  description:
    'Official Disclaimer for Abbott Law College Mansehra. Review our policies regarding legal advice, academic information, and third-party links.',
  alternates: {
    canonical: 'https://www.abbottlawcollegemansehra.com/disclaimer',
  },
};

export default function DisclaimerPage() {
  const lastUpdatedDate = 'September 14, 2026';

  return (
    <div className={styles.legalWrapper}>
      <PageHero title="Disclaimer" image="/images/about-hero-v3.png" />

      <section className={styles.contentSection}>
        <div className="container">
          <div className={styles.legalLayout}>
            {/* Table of Contents Sidebar */}
            <aside className={styles.tableOfContents} aria-label="Disclaimer Sections">
              <div className={styles.tocTitle}>Table of Contents</div>
              <ul className={styles.tocList}>
                <li><a href="#general-disclaimer" className={styles.tocLink}>1. General Disclaimer</a></li>
                <li><a href="#no-legal-advice" className={styles.tocLink}>2. No Legal Advice</a></li>
                <li><a href="#academic-disclaimer" className={styles.tocLink}>3. Academic Information</a></li>
                <li><a href="#third-party-links" className={styles.tocLink}>4. Third-Party Links & Ads</a></li>
                <li><a href="#fair-use" className={styles.tocLink}>5. Fair Use Statement</a></li>
                <li><a href="#contact" className={styles.tocLink}>6. Contact Information</a></li>
              </ul>

              <div className={styles.relatedBox}>
                <p>Related Legal Terms</p>
                <Link href="/terms" className={styles.relatedLink}>
                  Terms of Service <ArrowRight size={14} />
                </Link>
                <Link href="/privacy" className={styles.relatedLink}>
                  Privacy Policy <ArrowRight size={14} />
                </Link>
              </div>
            </aside>

            {/* Main Policy Document */}
            <article className={styles.document}>
              <div className={styles.docMeta}>
                <span className={styles.badge}>Official Document</span>
                <span className={styles.lastUpdated}>Effective &amp; Last Updated: {lastUpdatedDate}</span>
              </div>

              {/* Section 1 */}
              <section id="general-disclaimer" className={styles.sectionBlock}>
                <h2>1. General Information Disclaimer</h2>
                <p>
                  The information provided by Abbott Law College Mansehra ("ALC", "we", "us", or "our") on{' '}
                  <Link href="/" style={{ textDecoration: 'underline', color: 'inherit' }}>
                    https://www.abbottlawcollegemansehra.com
                  </Link>
                  {' '}is for general informational and educational purposes only. All information on the Site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
                </p>
                <p>
                  Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the site or reliance on any information provided on the site. Your use of the site and your reliance on any information on the site is solely at your own risk.
                </p>
              </section>

              {/* Section 2 */}
              <section id="no-legal-advice" className={styles.sectionBlock}>
                <h2>2. No Legal Advice Disclaimer</h2>
                <p>
                  The materials available on this website, including articles, blog posts, syllabus outlines, LAT preparation guides, and academic opinions, are intended for educational and general information purposes only. They do not constitute legal advice, nor are they a substitute for professional legal counsel.
                </p>
                <p>
                  Accessing or reading the content on this website does not create an attorney-client relationship between you and Abbott Law College, its faculty, or its authors. If you require legal advice or representation, you must consult with a duly licensed advocate or legal professional in your jurisdiction.
                </p>
              </section>

              {/* Section 3 */}
              <section id="academic-disclaimer" className={styles.sectionBlock}>
                <h2>3. Academic & Admissions Information</h2>
                <p>
                  While we strive to keep all academic information, fee structures, program details, and admission criteria up to date, information on this website is provided for general guidance only and is subject to change without prior notice.
                </p>
                <p>
                  Official admission offers remain subject to eligibility verification, HEC LAT results, Pakistan Bar Council (PBC) regulations, and university affiliation requirements. The college reserves the right to amend the curriculum, fee structures, or administrative policies as mandated by regulatory bodies.
                </p>
              </section>

              {/* Section 4 */}
              <section id="third-party-links" className={styles.sectionBlock}>
                <h2>4. Third-Party Links & Advertising Disclaimer</h2>
                <p>
                  The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising (such as Google AdSense). Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
                </p>
                <p>
                  We do not warrant, endorse, guarantee, or assume responsibility for the accuracy or reliability of any information offered by third-party websites linked through the site or any website or feature linked in any banner or other advertising. We will not be a party to or in any way be responsible for monitoring any transaction between you and third-party providers of products or services.
                </p>
              </section>

              {/* Section 5 */}
              <section id="fair-use" className={styles.sectionBlock}>
                <h2>5. Fair Use Statement</h2>
                <p>
                  This website may contain copyrighted material, the use of which may not always have been specifically authorized by the copyright owner. Such material is made available for educational purposes, criticism, comment, news reporting, teaching, scholarship, or research.
                </p>
                <p>
                  We believe this constitutes a "fair use" of any such copyrighted material as provided for in copyright laws. If you wish to use copyrighted material from the Site for purposes of your own that go beyond fair use, you must obtain permission from the copyright owner.
                </p>
              </section>

              {/* Section 6 */}
              <section id="contact" className={styles.sectionBlock}>
                <h2>6. Contact Information</h2>
                <p>
                  If you have any feedback, comments, requests for technical support, or other inquiries regarding this Disclaimer, please contact us:
                </p>
                <div className={styles.contactCard}>
                  <h3>Abbott Law College Mansehra</h3>
                  <ul>
                    <li>
                      <MapPin size={18} />
                      <span>Opposite to WAPDA Grid station, Dhangri Chowk, Mansehra, Khyber Pakhtunkhwa, Pakistan</span>
                    </li>
                    <li>
                      <Phone size={18} />
                      <span>+92 371 5967227 / +92 300 9113312</span>
                    </li>
                    <li>
                      <Mail size={18} />
                      <a href="mailto:abbotlawcollagemansehra@gmail.com">
                        abbotlawcollagemansehra@gmail.com
                      </a>
                    </li>
                  </ul>
                </div>
              </section>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
