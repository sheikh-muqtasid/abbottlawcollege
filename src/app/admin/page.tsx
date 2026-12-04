'use client';

import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Newspaper, 
  ClipboardCheck, 
  Loader2,
  CalendarCheck
} from 'lucide-react';
import styles from './Admin.module.css';

interface DashboardStats {
  totalStudents: number;
  totalNews: number;
  totalSessions: number;
  activities: Array<{
    id: string;
    type: string;
    text: string;
    timestamp: string;
  }>;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      const data = await res.json();
      if (res.ok) {
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch admin stats', error);
    } finally {
      setLoading(false);
    }
  };

  const timeAgo = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } catch {
      return 'Recently';
    }
  };

  const statCards = [
    { name: 'Total Enrolled Students', value: stats ? stats.totalStudents.toString() : '0', icon: Users, color: '#3b82f6' },
    { name: 'News & Announcements', value: stats ? stats.totalNews.toString() : '0', icon: Newspaper, color: '#10b981' },
    { name: 'Attendance Sessions Marked', value: stats ? stats.totalSessions.toString() : '0', icon: ClipboardCheck, color: '#f59e0b' },
  ];

  return (
    <div className={styles.dashboard}>
      <div className={styles.welcomeSection}>
        <h1>Welcome back, Admin</h1>
        <p>Real-time overview of the college portal records and activity.</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '2rem 0', color: '#64748b' }}>
          <Loader2 size={24} style={{ animation: 'spin 1s linear infinite' }} />
          <span>Loading live statistics...</span>
        </div>
      ) : (
        <>
          <div className={styles.statsGrid}>
            {statCards.map((stat) => (
              <div key={stat.name} className={styles.statCard}>
                <div className={styles.statIcon} style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                  <stat.icon size={24} />
                </div>
                <div className={styles.statInfo}>
                  <p>{stat.name}</p>
                  <h3>{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.recentActivity}>
            <h2>Recent Activity</h2>
            {stats?.activities && stats.activities.length > 0 ? (
              <div className={styles.activityList}>
                {stats.activities.map((act) => (
                  <div key={act.id} className={styles.activityItem}>
                    <div 
                      className={styles.activityDot} 
                      style={{ backgroundColor: act.type === 'ATTENDANCE' ? '#f59e0b' : '#10b981' }} 
                    />
                    <div className={styles.activityText}>
                      <p>{act.text}</p>
                      <span>{timeAgo(act.timestamp)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No recent activity recorded yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
