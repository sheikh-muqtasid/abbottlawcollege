import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/Common/PageHero/PageHero';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import styles from './LegalPage.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | Abbott Law College Mansehra',
  description:
    'Official Privacy Policy of Abbott Law College Mansehra. Learn about how we collect, use, and protect your information, cookies usage, and Google AdSense compliance.',
  alternates: {
    canonical: 'https://www.abbottlawcollegemansehra.com/privacy',
  },
};

export default function PrivacyPolicyPage() {
  const lastUpdatedDate = 'September 14, 2026';

  return (
    <div className={styles.legalWrapper}>
      {/* Exactly one H1 rendered by PageHero */}
      <PageHero title="Privacy Policy" image="/images/about-hero-v3.png" />

      <section className={styles.contentSection}>
        <div className="container">
          <div className={styles.legalLayout}>
            {/* Table of Contents Sidebar */}
            <aside className={styles.tableOfContents} aria-label="Privacy Policy Sections">
              <div className={styles.tocTitle}>Table of Contents</div>
              <ul className={styles.tocList}>
                <li><a href="#introduction" className={styles.tocLink}>1. Introduction</a></li>
                <li><a href="#information-we-collect" className={styles.tocLink}>2. Information We Collect</a></li>
                <li><a href="#log-files" className={styles.tocLink}>3. Log Files</a></li>
                <li><a href="#cookies-web-beacons" className={styles.tocLink}>4. Cookies & Web Beacons</a></li>
                <li><a href="#google-adsense" className={styles.tocLink}>5. Google AdSense & Advertising</a></li>
                <li><a href="#third-party-policies" className={styles.tocLink}>6. Third-Party Privacy Policies</a></li>
                <li><a href="#how-we-use" className={styles.tocLink}>7. How We Use Your Information</a></li>
                <li><a href="#data-protection-rights" className={styles.tocLink}>8. GDPR & CCPA Rights</a></li>
                <li><a href="#children-privacy" className={styles.tocLink}>9. Children's Privacy (COPPA)</a></li>
                <li><a href="#data-security" className={styles.tocLink}>10. Data Security</a></li>
                <li><a href="#policy-updates" className={styles.tocLink}>11. Changes to This Policy</a></li>
                <li><a href="#contact-us" className={styles.tocLink}>12. Contact Information</a></li>
              </ul>

              <div className={styles.relatedBox}>
                <p>Related Legal Terms</p>
                <Link href="/terms" className={styles.relatedLink}>
                  Terms of Service <ArrowRight size={14} />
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
              <section id="introduction" className={styles.sectionBlock}>
                <h2>1. Introduction</h2>
                <p>
                  At Abbott Law College Mansehra ("ALC", "we", "us", or "our"), accessible from{' '}
                  <Link href="/" style={{ textDecoration: 'underline', color: 'inherit' }}>
                    https://www.abbottlawcollegemansehra.com
                  </Link>
                  , one of our main priorities is the privacy of our visitors and students. This Privacy Policy
                  document outlines the types of personal and non-personal information that is collected and recorded
                  by Abbott Law College Mansehra and how we use, safeguard, and disclose it.
                </p>
                <p>
                  If you have additional questions or require more information about our Privacy Policy, do not hesitate
                  to contact us through our official contact details provided below.
                </p>
              </section>

              {/* Section 2 */}
              <section id="information-we-collect" className={styles.sectionBlock}>
                <h2>2. Information We Collect</h2>
                <p>
                  We collect information to provide higher-standard legal educational services, respond to prospective
                  student inquiries, and maintain site functionality. The information collected may include:
                </p>
                <ul>
                  <li>
                    <strong>Personally Identifiable Information:</strong> When you fill out an admission form, inquiry
                    form, or contact form, we may collect your name, email address, phone number, academic records, CNIC/B-Form
                    details, and postal address.
                  </li>
                  <li>
                    <strong>Communications Data:</strong> Information you provide when contacting our admissions office,
                    faculty, or administration via email, phone, or website messaging.
                  </li>
                  <li>
                    <strong>Automatic Technical Data:</strong> When you navigate our website, our servers automatically
                    collect browser type, device information, and interaction records.
                  </li>
                </ul>
              </section>

              {/* Section 3 */}
              <section id="log-files" className={styles.sectionBlock}>
                <h2>3. Log Files</h2>
                <p>
                  Abbott Law College Mansehra follows standard procedures of using log files. These files log visitors
                  when they visit websites. The information collected by log files includes internet protocol (IP) addresses,
                  browser type, Internet Service Provider (ISP), date and time stamps, referring/exit pages, and possibly
                  the number of clicks.
                </p>
                <p>
                  These are not linked to any information that is personally identifiable. The purpose of the information
                  is for analyzing trends, administering the site, tracking users' movement on the website, and gathering
                  demographic information.
                </p>
              </section>

              {/* Section 4 */}
              <section id="cookies-web-beacons" className={styles.sectionBlock}>
                <h2>4. Cookies and Web Beacons</h2>
                <p>
                  Like any other website, Abbott Law College Mansehra uses &apos;cookies&apos;. These cookies are used to store
                  information including visitors&apos; preferences, and the pages on the website that the visitor accessed or
                  visited. The information is used to optimize the users&apos; experience by customizing our web page content
                  based on visitors&apos; browser type and/or other information.
                </p>
                <p>
                  You can choose to disable cookies through your individual browser options. Detailed information about
                  cookie management with specific web browsers can be found at the browsers&apos; respective websites.
                </p>
              </section>

              {/* Section 5 - Google AdSense */}
              <section id="google-adsense" className={styles.sectionBlock}>
                <h2>5. Third-Party Advertising &amp; Future AdSense Disclosure</h2>
                <div className={styles.highlightBox}>
                  <p>
                    <strong>Current Practice:</strong> Abbott Law College Mansehra does not currently display third-party
                    commercial advertisements or utilize advertising tracking cookies on this website.
                  </p>
                </div>
                <p>
                  In the event that third-party advertising services, such as Google AdSense, are enabled in the future to
                  support the maintenance and dissemination of academic materials, the following standards will govern:
                </p>
                <ul>
                  <li>
                    <strong>Prospective Cookie Usage:</strong> If third-party advertising is activated in the future, vendors
                    including Google may use cookies (such as DoubleClick DART cookies) to serve relevant advertisements based
                    on a user&apos;s prior visits to this website or other sites on the Internet.
                  </li>
                  <li>
                    <strong>Opt-Out Options:</strong> Users will be entitled to opt out of personalized advertising at any
                    time by visiting{' '}
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'underline', color: 'var(--primary)' }}
                    >
                      Google Ads Settings
                    </a>{' '}
                    or by visiting{' '}
                    <a
                      href="https://www.aboutads.info/choices/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'underline', color: 'var(--primary)' }}
                    >
                      www.aboutads.info/choices/
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Third-Party Ad Networks:</strong> In the future event of ad integration, third-party ad networks
                    may automatically receive user IP addresses through standard browser request headers for geotargeting and
                    delivery purposes.
                  </li>
                  <li>
                    <strong>No Direct Control:</strong> Abbott Law College Mansehra has no access to or control over cookies
                    utilized by third-party advertisers.
                  </li>
                </ul>
              </section>

              {/* Section 6 */}
              <section id="third-party-policies" className={styles.sectionBlock}>
                <h2>6. Third-Party Privacy Policies</h2>
                <p>
                  Abbott Law College Mansehra&apos;s Privacy Policy does not apply to other advertisers, external portals, or
                  websites. Thus, we advise you to consult the respective Privacy Policies of these third-party ad servers
                  for more detailed information. It may include their practices and instructions about how to opt-out of
                  certain options.
                </p>
              </section>

              {/* Section 7 */}
              <section id="how-we-use" className={styles.sectionBlock}>
                <h2>7. How We Use Your Information</h2>
                <p>We use the collected information in various ways, including to:</p>
                <ul>
                  <li>Provide, operate, and maintain our educational website</li>
                  <li>Process admission inquiries and send program information (LLB, academic schedules)</li>
                  <li>Improve, personalize, and expand website features and services</li>
                  <li>Understand and analyze how visitors utilize our website resources</li>
                  <li>Communicate with you for official academic notices, customer service, and updates</li>
                  <li>Prevent fraudulent submissions and protect site infrastructure security</li>
                </ul>
              </section>

              {/* Section 8 */}
              <section id="data-protection-rights" className={styles.sectionBlock}>
                <h2>8. GDPR &amp; CCPA Data Protection Rights</h2>
                <p>
                  We ensure that you are fully aware of all of your data protection rights. Every user is entitled to
                  the following:
                </p>
                <ul>
                  <li><strong>The right to access:</strong> You have the right to request copies of your personal data held by us.</li>
                  <li><strong>The right to rectification:</strong> You have the right to request that we correct any information you believe is inaccurate.</li>
                  <li><strong>The right to erasure:</strong> You have the right to request that we erase your personal data, under certain conditions.</li>
                  <li><strong>The right to restrict processing:</strong> You have the right to request that we restrict the processing of your personal data.</li>
                  <li><strong>The right to object to processing:</strong> You have the right to object to our processing of your personal data.</li>
                  <li><strong>The right to non-discrimination:</strong> We do not sell your personal data, and we do not discriminate against users exercising privacy rights.</li>
                </ul>
                <p>
                  If you make a request, we have one month to respond to you. If you would like to exercise any of these
                  rights, please contact us.
                </p>
              </section>

              {/* Section 9 */}
              <section id="children-privacy" className={styles.sectionBlock}>
                <h2>9. Children&apos;s Information (COPPA Compliance)</h2>
                <p>
                  Another part of our priority is adding protection for children while using the internet. We encourage
                  parents and guardians to observe, participate in, and/or monitor and guide their online activity.
                </p>
                <p>
                  Abbott Law College Mansehra does not knowingly collect any Personal Identifiable Information from
                  children under the age of 13. If you believe that your child provided this kind of information on our
                  website, we strongly encourage you to contact us immediately and we will make our best efforts to promptly
                  remove such information from our records.
                </p>
              </section>

              {/* Section 10 */}
              <section id="data-security" className={styles.sectionBlock}>
                <h2>10. Data Security</h2>
                <p>
                  We implement robust technical and organizational security measures to protect the integrity and
                  confidentiality of your personal information against unauthorized access, alteration, disclosure, or
                  destruction. However, please be aware that no electronic transmission over the Internet can be guaranteed
                  to be 100% secure.
                </p>
              </section>

              {/* Section 11 */}
              <section id="policy-updates" className={styles.sectionBlock}>
                <h2>11. Changes to This Privacy Policy</h2>
                <p>
                  We may update our Privacy Policy from time to time. Thus, we advise you to review this page periodically
                  for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These
                  changes are effective immediately after they are posted.
                </p>
              </section>

              {/* Section 12 */}
              <section id="contact-us" className={styles.sectionBlock}>
                <h2>12. Contact Information</h2>
                <p>
                  If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices,
                  please contact our administrative office:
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
