import React from 'react';
import { Info } from 'lucide-react';
import styles from './PlaceholderSection.module.css';

interface PlaceholderSectionProps {
  message: string;
}

const PlaceholderSection = ({ message }: PlaceholderSectionProps) => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.iconWrapper}>
            <Info size={48} className={styles.icon} />
          </div>
          <h2 className={styles.title}>Coming Soon</h2>
          <p className={styles.message}>{message}</p>
          <div className={styles.divider}></div>
          <p className={styles.subtext}>
            We are constantly updating our website. Please check back later for the latest updates.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PlaceholderSection;
