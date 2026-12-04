'use client';

import React, { useState, useEffect } from 'react';
import { Download, FileText, CalendarClock, Phone, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import styles from '../Downloads.module.css';

export interface DatesheetItem {
  _id: string;
  title: string;
  fileUrl: string;
  fileType: string;
  createdAt: string;
}

interface DatesheetClientProps {
  initialDatesheets?: DatesheetItem[];
}

export default function DatesheetClient({ initialDatesheets = [] }: DatesheetClientProps) {
  const [datesheets, setDatesheets] = useState<DatesheetItem[]>(initialDatesheets);

  useEffect(() => {
    const fetchDatesheets = async () => {
      try {
        const res = await fetch('/api/datesheets');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setDatesheets(data);
          }
        }
      } catch (error) {
        // Fallback gracefully to notice state
      }
    };
    fetchDatesheets();
  }, []);

  return (
    <section className={styles.container}>
      <div className="container">
        <div className={styles.grid}>
          {datesheets.length > 0 ? (
            datesheets.map((item) => (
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
                    Download Datesheet
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.empty}>
              <div className={styles.noticeCard}>
                <div className={styles.noticeIconCircle}>
                  <CalendarClock size={38} />
                </div>
                <span className={styles.noticeBadge}>EXAMINATION BOARD NOTICE</span>
                <h2 className={styles.noticeTitle}>No current date sheet available.</h2>
                <p className={styles.noticeDescription}>
                  The examination schedule for the upcoming semester is currently being compiled by the 
                  Hazara University Examination Department. Official date sheets will be published here 
                  immediately upon notification.
                </p>

                <div className={styles.helplineBox}>
                  <span className={styles.helplineTitle}>Controller of Examinations Desk</span>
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
                  <Link href="/admissions" className={styles.noticeSecondaryBtn}>
                    Admissions Schedule <ArrowRight size={14} />
                  </Link>
                  <Link href="/contact" className={styles.noticeSecondaryBtn}>
                    Contact Examination Office <ArrowRight size={14} />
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
