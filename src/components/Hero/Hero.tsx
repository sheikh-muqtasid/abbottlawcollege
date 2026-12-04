'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  Award, 
  BookOpen, 
  GraduationCap, 
  ArrowDown, 
  Sparkles,
  CheckCircle2,
  ChevronRight as ArrowRight
} from 'lucide-react';
import styles from './Hero.module.css';

const slides = [
  {
    id: 1,
    image: '/images/college-garden-hero-v3.png',
    badge: 'Premier Legal Institution • Mansehra',
    title: 'Shaping Legal Leaders with Integrity & Distinction',
    subtitle: 'Step into a 30-year legacy of legal excellence, rigorous academic training, and unmatched advocacy mentorship in Mansehra.',
    primaryCta: 'Explore Programs',
    primaryLink: '/programs',
    secondaryCta: 'Apply Online',
    secondaryLink: '/apply'
  },
  {
    id: 2,
    image: '/images/college-drone-hero-v3.png',
    badge: 'State-of-the-Art Legal Facilities',
    title: 'Modern Moot Courts & Inspiring Academic Environment',
    subtitle: 'Experience world-class courtroom simulation, extensive law libraries, and personalized legal guidance.',
    primaryCta: 'Discover Campus',
    primaryLink: '/about',
    secondaryCta: 'View Scholarships',
    secondaryLink: '/scholarships'
  }
];

const highlights = [
  { icon: <Award size={22} />, title: '30+ Years', desc: 'Legal Excellence Legacy' },
  { icon: <GraduationCap size={22} />, title: 'Recognized', desc: 'PBC & HEC Approved' },
  { icon: <BookOpen size={22} />, title: 'Moot Court', desc: 'Practical Advocacy Training' }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <section className={styles.hero}>
      {/* Background Ambient Glows */}
      <div className={styles.ambientGlowPrimary} />
      <div className={styles.ambientGlowSecondary} />

      {/* Smooth Cross-fading Image Layers */}
      <div className={styles.imageContainer}>
        {slides.map((slide, index) => (
          <motion.div
            key={slide.id}
            initial={false}
            animate={{
              opacity: index === current ? 1 : 0,
              scale: index === current ? 1.05 : 1
            }}
            transition={{
              opacity: { duration: 0.9, ease: 'easeInOut' },
              scale: { duration: 9, ease: 'linear' }
            }}
            className={styles.bgSlide}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              quality={95}
              className={styles.mainImage}
            />
          </motion.div>
        ))}
        <div className={styles.overlay} />
      </div>

      <div className="container">
        <div className={styles.heroLayout}>
          {/* Main Text Content */}
          <div className={styles.contentArea}>
            <AnimatePresence mode="popLayout">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: direction > 0 ? 40 : -40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: direction > 0 ? -40 : 40, filter: 'blur(8px)' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={styles.content}
              >
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className={styles.badgeWrapper}
                >
                  <span className={styles.heroBadge}>
                    <Sparkles size={15} className={styles.sparkleIcon} />
                    {slides[current].badge}
                  </span>
                </motion.div>

                <motion.h1 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className={styles.heroTitle}
                >
                  {slides[current].title}
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className={styles.heroDescription}
                >
                  {slides[current].subtitle}
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className={styles.ctaGroup}
                >
                  <Link href={slides[current].primaryLink} className={`${styles.btnPrimaryHero} btn-primary`}>
                    <span>{slides[current].primaryCta}</span>
                    <ArrowRight size={18} />
                  </Link>
                  <Link href={slides[current].secondaryLink} className={`${styles.btnSecondaryHero} btn-secondary`}>
                    <span>{slides[current].secondaryCta}</span>
                  </Link>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className={styles.trustPills}
                >
                  <span><CheckCircle2 size={16} color="var(--secondary)" /> Recognized Degrees</span>
                  <span><CheckCircle2 size={16} color="var(--secondary)" /> Experienced Faculty</span>
                  <span><CheckCircle2 size={16} color="var(--secondary)" /> Modern Legal Lab</span>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side Glass Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className={styles.highlightsColumn}
          >
            {highlights.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.04, translateX: 5 }}
                className={styles.highlightGlassCard}
              >
                <div className={styles.highlightIconWrapper}>{item.icon}</div>
                <div className={styles.highlightText}>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Slide Navigation Controls */}
      <div className={styles.controls}>
        <button onClick={prevSlide} className={styles.controlBtn} aria-label="Previous slide">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className={styles.controlBtn} aria-label="Next slide">
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className={styles.indicators}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator} ${index === current ? styles.active : ''}`}
            onClick={() => {
              setDirection(index > current ? 1 : -1);
              setCurrent(index);
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Down Hint */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className={styles.scrollDownHint}
      >
        <a href="#stats-section">
          <span>Scroll to Explore</span>
          <ArrowDown size={14} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
