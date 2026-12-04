'use client';

import React, { useState, useEffect } from 'react';
import { Download, FileText, Award, Phone, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import styles from '../Downloads.module.css';

export interface ResultItem {
  _id: string;
  title: string;
  fileUrl: string;
  fileType: string;
  createdAt: string;
}

interface ResultsClientProps {
  initialResults?: ResultItem[];
}

export default function ResultsClient({ initialResults = [] }: ResultsClientProps) {
  const [results, setResults] = useState<ResultItem[]>(initialResults);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetch('/api/results');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setResults(data);
          }
        }
      } catch (error) {
        // Fallback gracefully to notice state
      }
    };
    fetchResults();
  }, []);

  return (
    <section className={styles.container}>
      <div className="container">
        <div className={styles.grid}>
          {results.length > 0 ? (
            results.map((item) => (
              <div key={item._id} className={styles.card}>
                <div className={styles.preview}>
                  {item.fileType === 'pdf' ? (
                    <div className={styles.pdfIcon}>
                      <FileText size={64} />
                      <span>PDF Document</span>
                    </div>
                  ) : (
                    <img src={item.fileUrl} alt={item.title} />
                  )}
                </div>
                <div className={styles.content}>
                  <div>
                    <h3>{item.title}</h3>
                    <span className={styles.date}>Published: {new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                  <a href={item.fileUrl} download target="_blank" rel="noopener noreferrer" className={styles.downloadBtn}>
                    <Download size={18} />
                    Download Result
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.empty}>
              <div className={styles.noticeCard}>
                <div className={styles.noticeIconCircle}>
                  <Award size={38} />
                </div>
                <span className={styles.noticeBadge}>EXAMINATION RESULTS PORTAL</span>
                <h2 className={styles.noticeTitle}>No results currently announced.</h2>
                <p className={styles.noticeDescription}>
                  Official semester and annual examination gazettes are published here following formal 
                  tabulation and approval by the Hazara University Controller of Examinations. 
                  Please check back once the university gazette is notified.
                </p>

                <div className={styles.helplineBox}>
                  <span className={styles.helplineTitle}>Student Academic Support Desk</span>
                  <div className={styles.helplineContacts}>
                    <a href="tel:+923715967227" className={styles.helplineItem}>
                      <Phone size={15} /> +92 371 5967227
                    </a>
                    <a href="mailto:abbotlawcollagemansehra@gmail.com" className={styles.helplineItem}>
                      <Mail size={15} /> abbotlawcollagemansehra@gmail.com
                    </a>
                  </div>
                </div>

                <div className={styles.noticeActions}>
                  <Link href="/programs/llb" className={styles.noticeSecondaryBtn}>
                    Curriculum & Syllabi <ArrowRight size={14} />
                  </Link>
                  <Link href="/contact" className={styles.noticeSecondaryBtn}>
                    Examination Branch Inquiries <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
