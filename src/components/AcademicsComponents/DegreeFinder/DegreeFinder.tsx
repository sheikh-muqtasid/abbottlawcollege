'use client';

import React from 'react';
import { Search, Filter } from 'lucide-react';
import styles from './DegreeFinder.module.css';

const DegreeFinder = () => {
  return (
    <section className={styles.degreeFinder}>
      <div className="container">
        <div className={styles.finderCard}>
          <div className={styles.header}>
            <h2>Degree Finder</h2>
            <p>Search for your preferred program by keyword or level.</p>
          </div>
          
          <div className={styles.form}>
            <div className={styles.inputGroup}>
              <Search className={styles.icon} size={20} />
              <input type="text" placeholder="Search by program name..." />
            </div>
            
            <div className={styles.selectGroup}>
              <Filter className={styles.icon} size={20} />
              <select>
                <option value="">All Levels</option>
                <option value="undergraduate">Undergraduate</option>
                <option value="postgraduate">Postgraduate</option>
                <option value="diploma">Diplomas</option>
              </select>
            </div>
            
            <button className="btn-secondary">Find Program</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DegreeFinder;
