'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { Calendar, X, Maximize2, MapPin, Tag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NewsItem } from '@/data/newsData';
import styles from './NewsEvents.module.css';

const CATEGORIES = [
  'All',
  'Admissions',
  'Seminars & Workshops',
  'Student Achievements',
  'Campus Life'
] as const;

interface Props {
  initialNews: NewsItem[];
}

export default function NewsEventsClient({ initialNews }: Props) {
  const [news, setNews] = useState<NewsItem[]>(initialNews);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    // Optionally fetch dynamic news from DB in background if available
    const fetchDynamic = async () => {
      try {
        const res = await fetch('/api/news');
        if (res.ok) {
          const dbData = await res.json();
          if (Array.isArray(dbData) && dbData.length > 0) {
            const dbTitles = new Set(dbData.map((d: any) => d.title.toLowerCase().trim()));
            const uniqueInitial = initialNews.filter(
              c => !dbTitles.has(c.title.toLowerCase().trim())
            );
            setNews([...dbData, ...uniqueInitial]);
          }
        }
      } catch (err) {
        // Fallback is already initialNews
      }
    };
    fetchDynamic();
  }, [initialNews]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredNews = useMemo(() => {
    if (selectedCategory === 'All') return news;
    return news.filter(item => item.category === selectedCategory || item.type === selectedCategory);
  }, [news, selectedCategory]);

  return (
    <>
      {/* Category Filter Tabs */}
      <div className={styles.filterContainer}>
        {CATEGORIES.map(category => (
          <button
            key={category}
            className={`${styles.filterBtn} ${selectedCategory === category ? styles.filterBtnActive : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredNews.length > 0 ? (
        <div className={styles.newsGrid}>
          {filteredNews.map((item, index) => {
            const imageUrl = item.image && (item.image.startsWith('http') || item.image.startsWith('/')) 
              ? item.image 
              : '/images/college-garden-hero-v3.png';

            return (
              <article
                key={item._id || index}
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
                  <div className={styles.typeBadge}>{item.category || item.type}</div>
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.metaRow}>
                    <div className={styles.date}>
                      <Calendar size={15} />
                      <time dateTime={item.date}>
                        {new Date(item.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </time>
                    </div>
                    {item.location && (
                      <div className={styles.location}>
                        <MapPin size={14} />
                        <span>{item.location}</span>
                      </div>
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.content}</p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>No announcements found under &quot;{selectedCategory}&quot;. Please select another category.</p>
        </div>
      )}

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
    </>
  );
}
