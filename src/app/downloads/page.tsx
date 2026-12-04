import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/Common/PageHero/PageHero';
import { Calendar, Award, ArrowRight } from 'lucide-react';
import styles from './Downloads.module.css';

export const metadata: Metadata = {
  title: 'Downloads & Official Notices | Abbott Law College Mansehra',
  description:
    'Access official examination date sheets, semester results, and academic downloads from Abbott Law College Mansehra.',
};

export default function DownloadsPage() {
  const downloadCategories = [
    {
      title: 'Examination Date Sheets',
      description: 'Download the latest semester examination schedules, date sheets, and university notices.',
      link: '/downloads/datesheet',
      icon: <Calendar size={48} color="#0c4a6e" />,
      actionText: 'View Date Sheets',
    },
    {
      title: 'Academic Results',
      description: 'Access official LLB examination results, merit lists, and academic announcements.',
      link: '/downloads/results',
      icon: <Award size={48} color="#0c4a6e" />,
      actionText: 'View Results',
    },
  ];

  return (
    <>
      {/* Exactly one H1 rendered by PageHero */}
      <PageHero title="Downloads & Academic Notices" image="/images/academics-hero-v3.png" />
      <section className={styles.container}>
        <div className="container">
          <div className={styles.grid}>
            {downloadCategories.map((cat, idx) => (
              <div key={idx} className={styles.card}>
                <div className={styles.preview} style={{ height: '160px', background: '#f8fafc' }}>
                  {cat.icon}
                </div>
                <div className={styles.content}>
                  <div>
                    <h2>{cat.title}</h2>
                    <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: '1.6', marginTop: '8px' }}>
                      {cat.description}
                    </p>
                  </div>
                  <Link href={cat.link} className={styles.downloadBtn} style={{ marginTop: '20px' }}>
                    {cat.actionText} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
