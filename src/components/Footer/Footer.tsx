'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerTop}>
          <div className={styles.footerInfo}>
            <Link href="/" className={styles.footerLogo}>
              <Image
                src="/logo.png"
                alt="Abbott Law College Mansehra"
                width={80}
                height={80}
                className={styles.logoImage}
              />
              <div className={styles.branding}>
                <span className={styles.logoText}>ABBOTT LAW</span>
                <span className={styles.logoSubText}>COLLEGE MANSEHRA</span>
              </div>
            </Link>
            <p className={styles.footerDesc}>
              Providing world-class legal education and shaping the future leaders of the legal profession.
              Our commitment to academic excellence and legal ethics defines our institution's legacy.
            </p>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook"><FaFacebook size={20} /></a>
              <a href="https://www.instagram.com/abbottlawcollagemansehra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" title="Instagram"><FaInstagram size={20} /></a>
              <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" title="TikTok"><FaTiktok size={20} /></a>
            </div>
          </div>

          <div className={styles.footerLinks}>
            <h3>Quick Links</h3>
            <ul>
              <li><Link href="/about"><ArrowRight size={14} /> About Us</Link></li>
              <li><Link href="/programs"><ArrowRight size={14} /> Programs</Link></li>
              <li><Link href="/admissions"><ArrowRight size={14} /> Admissions</Link></li>
              <li><Link href="/faculty"><ArrowRight size={14} /> Faculty & Staff</Link></li>
              <li><Link href="/contact"><ArrowRight size={14} /> Contact Us</Link></li>
            </ul>
          </div>

          <div className={styles.footerLinks}>
            <h3>Academic & Guides</h3>
            <ul>
              <li><Link href="/programs/llb"><ArrowRight size={14} /> Bachelor of Laws (LLB)</Link></li>
              <li><Link href="/articles"><ArrowRight size={14} /> Law Guides & Articles</Link></li>
              <li><Link href="/scholarships"><ArrowRight size={14} /> Scholarships</Link></li>
              <li><Link href="/news-events"><ArrowRight size={14} /> News & Events</Link></li>
            </ul>
          </div>

          <div className={styles.footerContact}>
            <h3>Contact Us</h3>
            <ul>
              <li>
                <MapPin size={20} />
                <a href="https://maps.app.goo.gl/4azoKHaQwG8JygiU6" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Opposite to WAPDA Grid station, Dhangri Chowk, Mansehra
                </a>
              </li>
              <li>
                <Phone size={20} />
                <span>+92 371 5967227</span>
              </li>
              <li>
                <Mail size={20} />
                <a href="mailto:abbotlawcollagemansehra@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                  abbotlawcollagemansehra@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Abbott Law College Mansehra. All Rights Reserved.</p>
          <div className={styles.footerBottomLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/contact">Contact Office</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
