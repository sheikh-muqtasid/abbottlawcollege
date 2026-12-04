import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/Common/PageHero/PageHero';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import styles from '../privacy/LegalPage.module.css';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Abbott Law College Mansehra',
  description:
    'Official Terms and Conditions for Abbott Law College Mansehra. Review institutional guidelines, acceptable use, academic disclaimers, and Google AdSense terms.',
  alternates: {
    canonical: 'https://www.abbottlawcollegemansehra.com/terms',
  },
};

export default function TermsPage() {
  const lastUpdatedDate = 'September 14, 2026';

  return (
    <div className={styles.legalWrapper}>
      {/* Exactly one H1 rendered by PageHero */}
      <PageHero title="Terms and Conditions" image="/images/academics-hero-v3.png" />

      <section className={styles.contentSection}>
        <div className="container">
          <div className={styles.legalLayout}>
            {/* Table of Contents Sidebar */}
            <aside className={styles.tableOfContents} aria-label="Terms and Conditions Sections">
              <div className={styles.tocTitle}>Table of Contents</div>
              <ul className={styles.tocList}>
                <li><a href="#acceptance" className={styles.tocLink}>1. Acceptance of Terms</a></li>
                <li><a href="#educational-purpose" className={styles.tocLink}>2. Educational Purpose &amp; Use</a></li>
                <li><a href="#intellectual-property" className={styles.tocLink}>3. Intellectual Property Rights</a></li>
                <li><a href="#admissions-disclaimer" className={styles.tocLink}>4. Admissions &amp; Academic Info</a></li>
                <li><a href="#third-party-ads" className={styles.tocLink}>5. Third-Party Ads &amp; AdSense</a></li>
                <li><a href="#user-conduct" className={styles.tocLink}>6. Prohibited Activities</a></li>
                <li><a href="#disclaimer-warranties" className={styles.tocLink}>7. Disclaimer of Warranties</a></li>
                <li><a href="#limitation-liability" className={styles.tocLink}>8. Limitation of Liability</a></li>
                <li><a href="#indemnification" className={styles.tocLink}>9. Indemnification</a></li>
                <li><a href="#governing-law" className={styles.tocLink}>10. Governing Law &amp; Jurisdiction</a></li>
                <li><a href="#modifications" className={styles.tocLink}>11. Modifications to Terms</a></li>
                <li><a href="#contact" className={styles.tocLink}>12. Contact Details</a></li>
              </ul>

              <div className={styles.relatedBox}>
                <p>Related Legal Policy</p>
                <Link href="/privacy" className={styles.relatedLink}>
                  Privacy Policy <ArrowRight size={14} />
                </Link>
              </div>
            </aside>

            {/* Main Terms Document */}
            <article className={styles.document}>
              <div className={styles.docMeta}>
                <span className={styles.badge}>Institutional Agreement</span>
                <span className={styles.lastUpdated}>Effective &amp; Last Updated: {lastUpdatedDate}</span>
              </div>

              {/* Section 1 */}
              <section id="acceptance" className={styles.sectionBlock}>
                <h2>1. Acceptance of Terms</h2>
                <p>
                  Welcome to the official website of Abbott Law College Mansehra (&quot;ALC&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;),
                  accessible at{' '}
                  <Link href="/" style={{ textDecoration: 'underline', color: 'inherit' }}>
                    https://www.abbottlawcollegemansehra.com
                  </Link>
                  . By accessing, browsing, or using this website, you acknowledge that you have read, understood, and
                  agree to be bound by these Terms and Conditions (&quot;Terms&quot;) along with our{' '}
                  <Link href="/privacy" style={{ textDecoration: 'underline', color: 'var(--primary)' }}>
                    Privacy Policy
                  </Link>
                  .
                </p>
                <p>
                  If you do not agree with any part of these terms, you must discontinue your use of our website
                  immediately.
                </p>
              </section>

              {/* Section 2 */}
              <section id="educational-purpose" className={styles.sectionBlock}>
                <h2>2. Educational Purpose &amp; Website Use</h2>
                <p>
                  This website is created and operated for the dissemination of academic information, law degree
                  curricula (such as the Bachelor of Laws (LL.B.) program), admissions notifications, datesheets, examination
                  results, and institutional announcements for students, faculty, and the public.
                </p>
                <p>
                  Permission is granted to view, download, or print informational materials solely for personal,
                  non-commercial, and academic purposes, provided that you do not modify or delete any copyright or
                  proprietary notices.
                </p>
              </section>

              {/* Section 3 */}
              <section id="intellectual-property" className={styles.sectionBlock}>
                <h2>3. Intellectual Property Rights</h2>
                <p>
                  Unless otherwise indicated, all content on this site, including but not limited to text, logos,
                  emblems, graphics, images, syllabi, software, audio, and video, is the property of Abbott Law College
                  Mansehra or its content suppliers and is protected under the copyright and trademark laws of Pakistan
                  and international intellectual property conventions.
                </p>
                <p>
                  Unauthorized copying, distribution, modification, reverse-engineering, or publication of any college
                  trademarks or material without prior written consent from Abbott Law College administration is strictly
                  prohibited.
                </p>
              </section>

              {/* Section 4 */}
              <section id="admissions-disclaimer" className={styles.sectionBlock}>
                <h2>4. Admissions &amp; Academic Information Disclaimer</h2>
                <p>
                  While we strive to keep all academic information, fee structures, program details, and admission
                  criteria up to date, information on this website is provided for general guidance only.
                </p>
                <div className={styles.highlightBox}>
                  <p>
                    <strong>Admissions Notice:</strong> Submission of an online application or inquiry form does not
                    guarantee admission to Abbott Law College. Official admission offers remain subject to eligibility
                    verification, LAT (Law Admission Test) results, Pakistan Bar Council regulations, and university
                    affiliation requirements.
                  </p>
                </div>
              </section>

              {/* Section 5 */}
              <section id="third-party-ads" className={styles.sectionBlock}>
                <h2>5. Third-Party Advertisements &amp; Future AdSense Terms</h2>
                <p>
                  This website does not currently display third-party commercial advertisements. In the future, the
                  administration may introduce third-party advertisements, including advertisements provided through
                  services such as Google AdSense, to assist in supporting digital infrastructure. Should advertising
                  be enabled, the following terms will govern:
                </p>
                <ul>
                  <li>
                    <strong>Third-Party Content:</strong> Advertisements delivered through Google AdSense or other
                    networks are served automatically based on user interests, cookies, and browsing history. Abbott Law
                    College does not endorse, control, or guarantee the products, services, or claims advertised by
                    third parties.
                  </li>
                  <li>
                    <strong>External Hyperlinks:</strong> Clicking on third-party advertisements or outbound links may
                    direct you to external websites. We bear no responsibility for the content, privacy policies, or
                    business practices of third-party platforms.
                  </li>
                  <li>
                    <strong>Ad Preferences:</strong> To learn more about how Google handles ad targeting or to opt out of
                    personalized advertising, please read our{' '}
                    <Link href="/privacy" style={{ textDecoration: 'underline', color: 'var(--primary)' }}>
                      Privacy Policy
                    </Link>{' '}
                    and visit Google Ads Settings.
                  </li>
                </ul>
              </section>

              {/* Section 6 */}
              <section id="user-conduct" className={styles.sectionBlock}>
                <h2>6. Prohibited Activities &amp; User Conduct</h2>
                <p>When interacting with this website, you agree not to:</p>
                <ul>
                  <li>Submit false, fraudulent, or misleading information through admission or contact forms.</li>
                  <li>Attempt to compromise the security, integrity, or availability of the website servers or databases.</li>
                  <li>Use any automated scraping tools, robots, or spiders to harvest data without authorization.</li>
                  <li>Transmit any viruses, malware, worms, or malicious code designed to disrupt institutional systems.</li>
                  <li>Use the website for any unlawful purpose under Pakistani law or international regulations.</li>
                </ul>
              </section>

              {/* Section 7 */}
              <section id="disclaimer-warranties" className={styles.sectionBlock}>
                <h2>7. Disclaimer of Warranties</h2>
                <p>
                  This website and all materials, information, and services provided herein are offered on an &quot;as is&quot;
                  and &quot;as available&quot; basis without warranties of any kind, either express or implied. Abbott Law College
                  Mansehra makes no representations or warranties that the website will be uninterrupted, error-free,
                  or completely secure at all times.
                </p>
              </section>

              {/* Section 8 */}
              <section id="limitation-liability" className={styles.sectionBlock}>
                <h2>8. Limitation of Liability</h2>
                <p>
                  In no event shall Abbott Law College Mansehra, its trustees, directors, faculty, or staff be liable
                  for any indirect, incidental, special, consequential, or punitive damages arising out of your access to,
                  use of, or inability to use this website, including any inaccuracies or technical errors.
                </p>
              </section>

              {/* Section 9 */}
              <section id="indemnification" className={styles.sectionBlock}>
                <h2>9. Indemnification</h2>
                <p>
                  You agree to defend, indemnify, and hold harmless Abbott Law College Mansehra, its affiliates, officers,
                  and employees from and against any claims, liabilities, damages, losses, and expenses (including legal
                  fees) arising out of or in connection with your violation of these Terms and Conditions or misuse of this
                  site.
                </p>
              </section>

              {/* Section 10 */}
              <section id="governing-law" className={styles.sectionBlock}>
                <h2>10. Governing Law &amp; Jurisdiction</h2>
                <p>
                  These Terms and Conditions shall be governed by and construed in accordance with the laws of the
                  Islamic Republic of Pakistan. Any dispute, controversy, or claim arising out of or relating to these
                  Terms shall be subject to the exclusive jurisdiction of the competent courts of Mansehra / Khyber
                  Pakhtunkhwa, Pakistan.
                </p>
              </section>

              {/* Section 11 */}
              <section id="modifications" className={styles.sectionBlock}>
                <h2>11. Modifications to Terms</h2>
                <p>
                  We reserve the right, at our sole discretion, to modify or replace these Terms and Conditions at any
                  time. Changes will be posted on this page with an updated revision date. Your continued use of the
                  website after any revisions constitutes acceptance of the updated Terms.
                </p>
              </section>

              {/* Section 12 */}
              <section id="contact" className={styles.sectionBlock}>
                <h2>12. Contact Information</h2>
                <p>
                  For any questions or legal inquiries regarding these Terms and Conditions, please contact us:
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
