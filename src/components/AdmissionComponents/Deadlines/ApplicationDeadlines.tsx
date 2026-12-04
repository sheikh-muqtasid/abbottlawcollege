'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ApplicationDeadlines.module.css';

interface Deadlines {
  event: string;
  earlyAction: string;
  regularDecision: string;
}

const defaultEvents = [
  'Standard Application Deadline',
  'Notification of Missing Documents',
  'Decision Released By',
  'Student Reply Date'
];

const ApplicationDeadlines = () => {
  const [deadlines, setDeadlines] = useState<Deadlines[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeadlines = async () => {
      try {
        const res = await fetch('/api/admission-dates');
        const data = await res.json();
        if (res.ok && data.length > 0) {
          // Sort or map to ensure correct order
          const orderedData = defaultEvents.map(event => {
            const found = data.find((d: any) => d.event === event);
            return found || { event, earlyAction: 'TBA', regularDecision: 'TBA' };
          });
          setDeadlines(orderedData);
        } else {
          setDeadlines(defaultEvents.map(event => ({ event, earlyAction: 'TBA', regularDecision: 'TBA' })));
        }
      } catch (err) {
        console.error('Failed to fetch deadlines');
      } finally {
        setLoading(false);
      }
    };
    fetchDeadlines();
  }, []);

  if (loading) return null;

  return (
    <section className={`${styles.deadlinesSection} section`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <h2>Application Deadlines</h2>
        </motion.div>

        <div className={styles.tableWrapper}>
          <table className={styles.deadlineTable}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Restrictive Early Action</th>
                <th>Regular Decision</th>
              </tr>
            </thead>
            <tbody>
              {deadlines.map((item, idx) => (
                <tr key={idx}>
                  <td className={styles.eventName}>{item.event}</td>
                  <td>{item.earlyAction}</td>
                  <td>{item.regularDecision}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className={styles.disclaimer}>
          Abbott Law College reserves the right to evaluate an application and render a final decision even if all pieces of the application have not been received.
        </p>
      </div>
    </section>
  );
};

export default ApplicationDeadlines;
