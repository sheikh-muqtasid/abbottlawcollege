'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Mail, Search, Menu, X, ChevronDown } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import styles from './Header.module.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname === path || pathname.startsWith(path + '/');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className="container">
          <div className={styles.topBarContent}>
            <div className={styles.contactInfo}>
              <a href="tel:+92 371 5967227">
                <Phone size={14} /> <span>+92 371 5967227</span>
              </a>
              <a href="mailto:abbotlawcollagemansehra@gmail.com">
                <Mail size={14} /> <span>abbotlawcollagemansehra@gmail.com</span>
              </a>
            </div>
            <div className={styles.socialLinks}>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook"><FaFacebook size={14} /></a>
              <a href="https://www.instagram.com/abbottlawcollagemansehra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" title="Instagram"><FaInstagram size={14} /></a>
              <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" title="TikTok"><FaTiktok size={14} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navbarContent}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/logo.png"
                alt="Abbott Law College Mansehra"
                width={60}
                height={60}
                className={styles.logoImage}
                priority
              />
              <div className={styles.logoBranding}>
                <span className={styles.logoText}>ABBOTT LAW</span>
                <span className={styles.logoSubText}>COLLEGE MANSEHRA</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <ul className={styles.navLinks}>
              <li><Link href="/" className={isActive('/') ? styles.active : ''}>Home</Link></li>
              <li><Link href="/about" className={isActive('/about') ? styles.active : ''}>About Us</Link></li>
              <li><Link href="/programs" className={isActive('/programs') ? styles.active : ''}>Programs</Link></li>
              <li><Link href="/admissions" className={isActive('/admissions') ? styles.active : ''}>Admissions</Link></li>
              <li><Link href="/scholarships" className={isActive('/scholarships') ? styles.active : ''}>Scholarships</Link></li>
              <li><Link href="/news-events" className={isActive('/news-events') ? styles.active : ''}>News & Events</Link></li>
              <li><Link href="/faculty" className={isActive('/faculty') ? styles.active : ''}>Faculty & Staff</Link></li>

              <li className={styles.dropdown}>
                <div className={`${styles.dropdownTrigger} ${isActive('/downloads') ? styles.activeDropdown : ''}`}>
                  Downloads <ChevronDown size={14} />
                </div>
                <ul className={styles.dropdownMenu}>
                  <li><Link href="/downloads/datesheet" className={isActive('/downloads/datesheet') ? styles.active : ''}>Date Sheet</Link></li>
                  <li><Link href="/downloads/results" className={isActive('/downloads/results') ? styles.active : ''}>Result</Link></li>
                </ul>
              </li>

              <li><Link href="/contact" className={isActive('/contact') ? styles.active : ''}>Contact</Link></li>
            </ul>

            <div className={styles.navActions}>
              <Link href="/apply" className="btn-secondary">Apply Now</Link>
              <button
                className={styles.mobileMenuBtn}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Backdrop for Mobile Menu */}
      <div
        className={`${styles.backdrop} ${isMobileMenuOpen ? styles.show : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.open : ''}`}>
        <ul className={styles.mobileNavLinks}>
          <li><Link href="/" className={isActive('/') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
          <li><Link href="/about" className={isActive('/about') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>About Us</Link></li>
          <li><Link href="/programs" className={isActive('/programs') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Programs</Link></li>
          <li><Link href="/admissions" className={isActive('/admissions') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Admissions</Link></li>
          <li><Link href="/scholarships" className={isActive('/scholarships') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Scholarships</Link></li>
          <li><Link href="/news-events" className={isActive('/news-events') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>News & Events</Link></li>
          <li><Link href="/faculty" className={isActive('/faculty') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Faculty & Staff</Link></li>
          <li><Link href="/downloads/datesheet" className={isActive('/downloads/datesheet') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Date Sheet</Link></li>
          <li><Link href="/downloads/results" className={isActive('/downloads/results') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Result</Link></li>
          <li><Link href="/contact" className={isActive('/contact') ? styles.active : ''} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
          <li className={styles.mobileApply}>
            <Link href="/apply" className="btn-secondary" onClick={() => setIsMobileMenuOpen(false)}>Apply Now</Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
