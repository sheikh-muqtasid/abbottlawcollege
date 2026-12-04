import React from 'react';
import type { Metadata } from 'next';
import AboutHero from "@/components/AboutComponents/AboutHero/AboutHero";
import { curatedNewsData } from '@/data/newsData';
import NewsEventsClient from './NewsEventsClient';
import styles from './NewsEvents.module.css';

export const metadata: Metadata = {
  title: "News & Events",
  description: "Official announcements, admissions notices, national moot court competitions, legal ethics seminars, and student achievements at Abbott Law College Mansehra.",
  openGraph: {
    title: "News & Events",
    description: "Stay updated with college events, admissions announcements, and legal seminars at Abbott Law College Mansehra.",
    type: "website",
  },
};

export default function NewsEventsPage() {
  return (
    <>
      <AboutHero title="News & Events" />
      
      <section className={styles.newsSection}>
        <div className="container">
          <NewsEventsClient initialNews={curatedNewsData} />
        </div>
      </section>
    </>
  );
}
