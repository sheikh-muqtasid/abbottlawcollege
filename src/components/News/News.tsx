'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowRight, X, Maximize2 } from 'lucide-react';
import styles from './News.module.css';

import { curatedNewsData } from '@/data/newsData';

const News = () => {
  const [news, setNews] = React.useState<any[]>(curatedNewsData.slice(0, 3));
  const [loading, setLoading] = React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState<{ src: string; title: string } | null>(null);

  React.useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch('/api/news');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setNews(data.slice(0, 3));
          }
        }
      } catch (error) {
        // Fallback already set to curatedNewsData
      }
    };
    fetchNews();
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className={styles.sectionHeader}>
          <div>
            <span className="badge-pill">LATEST UPDATES</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '10px', color: 'var(--primary)' }}>News & Events</h2>
          </div>
          <Link href="/news-events" className={styles.viewAll}>
            View All News <ArrowRight size={18} />
          </Link>
        </div>

        <div className={styles.newsGrid}>
          {news.map((item, index) => {
            const imageUrl = item.image && (item.image.startsWith('http') || item.image.startsWith('/')) 
              ? item.image 
              : '/images/college-garden-hero-v3.png';

            return (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className={styles.newsCard}
              >
                <div 
                  className={styles.imageWrapper}
                  onClick={() => setSelectedImage({ src: imageUrl, title: item.title })}
                  title="Click to view full image"
                >
                  <Image 
                    src={imageUrl} 
                    alt={item.title} 
                    fill 
                    className={styles.image} 
                  />
                  <div className={styles.imageOverlayHint}>
                    <Maximize2 size={22} />
                    <span>View Full Image</span>
                  </div>
                  <div className={styles.dateTag}>
                    <Calendar size={14} /> {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <div className={styles.cardContent}>
                  <h3>{item.title}</h3>
                  <p>{item.content.substring(0, 110)}...</p>
                  <Link href={`/news-events`} className={styles.readMore}>
                    Read Details <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full Screen Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              className={styles.modalContent}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className={styles.closeButton} 
                onClick={() => setSelectedImage(null)}
                aria-label="Close full image view"
              >
                <X size={24} />
              </button>
              <div className={styles.modalImageWrapper}>
                <img 
                  src={selectedImage.src} 
                  alt={selectedImage.title} 
                  className={styles.modalImage} 
                />
              </div>
              <p className={styles.modalTitle}>{selectedImage.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default News;
