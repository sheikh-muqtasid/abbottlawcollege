'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Clock, Calendar, ArrowRight, Search, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { articlesData, Article } from '@/data/articles';
import styles from './Articles.module.css';

const CATEGORIES = [
  'All',
  'Admissions & Tests',
  'Career Pathways',
  'Academic Curriculum',
  'Student Resources'
] as const;

export default function ArticlesClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredArticles = useMemo(() => {
    return articlesData.filter((article) => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section className={styles.articlesSection}>
      <div className="container">
        <div className={styles.introHeader}>
          <span className={styles.tagline}>LEGAL EDUCATION REPOSITORY</span>
          <h2>Comprehensive Guides for Law Students & Aspirants</h2>
          <p>
            Authoritative resources on HEC LAT preparation, Pakistan Bar Council regulations, 
            career trajectories, and academic success in the 5-Year LLB degree.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className={styles.controlBar}>
          <div className={styles.searchWrapper}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search topics (e.g. LAT, syllabus, career, bar license)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filterPills}>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`${styles.filterPill} ${selectedCategory === category ? styles.filterPillActive : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className={styles.articlesGrid}>
            {filteredArticles.map((article: Article, index: number) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.08, 0.4), duration: 0.4 }}
                viewport={{ once: true }}
                className={styles.articleCard}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.categoryBadge}>{article.category}</span>
                  <div className={styles.readTime}>
                    <Clock size={14} />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className={styles.cardTitle}>
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>

                <p className={styles.cardSummary}>{article.summary}</p>

                <div className={styles.cardFooter}>
                  <div className={styles.authorMeta}>
                    <span className={styles.authorName}>{article.author.name}</span>
                    <span className={styles.publishDate}>
                      <Calendar size={13} /> {article.publishDate}
                    </span>
                  </div>
                  <Link href={`/articles/${article.slug}`} className={styles.readMoreBtn}>
                    Read Guide <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className={styles.emptyResults}>
            <h3>No articles found</h3>
            <p>Try searching for a different keyword or select another category.</p>
          </div>
        )}

        {/* Bottom Callout */}
        <div className={styles.bottomCta}>
          <div className={styles.ctaContent}>
            <div className={styles.ctaIcon}>
              <ShieldCheck size={36} />
            </div>
            <div>
              <h3>Planning to Apply for LLB Admissions?</h3>
              <p>
                Explore eligibility criteria, download prospectus, or submit an online application 
                to start your legal education at Abbott Law College Mansehra.
              </p>
            </div>
          </div>
          <Link href="/apply" className="btn-secondary">
            Apply Now <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
