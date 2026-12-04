'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, Maximize2 } from 'lucide-react';
import styles from './LATCalendarDisplay.module.css';

const LATCalendarDisplay = () => {
  const [calendarUrl, setCalendarUrl] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCalendar = async () => {
      try {
        const res = await fetch('/api/lat-calendar');
        const data = await res.json();
        if (res.ok && data?.imageUrl) {
          setCalendarUrl(data.imageUrl);
        }
      } catch (err) {
        console.error('Failed to fetch LAT calendar');
      } finally {
        setLoading(false);
      }
    };
    fetchCalendar();
  }, []);

  if (loading || !calendarUrl) return null;

  return (
    <section className={`${styles.latCalendarSection} section`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <div className={styles.titleWrapper}>
            <Calendar className={styles.icon} size={32} />
            <h2>Law Admission Test Calendar Year</h2>
          </div>
          <p>Official schedule for the Law Admission Test (LAT) as provided by the Education Testing Council (ETC) and HEC.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className={styles.calendarContainer}
        >
          <div className={styles.imageWrapper}>
            <img src={calendarUrl} alt="Law Admission Test Calendar" />
            <div className={styles.overlay}>
              <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className={styles.actionBtn}>
                <Maximize2 size={18} />
                View Full Image
              </a>
              <a href={calendarUrl.replace('/upload/', '/upload/fl_attachment/')} download className={styles.actionBtn}>
                <Download size={18} />
                Download PDF/Image
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LATCalendarDisplay;
