'use client';

import React from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { LogOut, GraduationCap, ShieldCheck, User, Menu, X } from 'lucide-react';
import styles from './UniversityLayout.module.css';

export default function UniversityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (session && (session.user as any).role !== 'UNIVERSITY' && (session.user as any).role !== 'HEC' && (session.user as any).role !== 'ADMIN') {
      router.push('/');
    }
  }, [status, session, router]);

  if (status === 'loading') {
    return (
      <div className={styles.loadingWrapper}>
        <div className={styles.loader}></div>
        <p>Verifying Credentials...</p>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className={styles.layout}>
      {/* Top Navigation Bar */}
      <nav className={styles.topNav}>
        <div className={styles.navContainer}>
          <div className={styles.brand}>
            <button
              className={styles.mobileToggle}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className={styles.iconBox}>
              <GraduationCap size={24} />
            </div>
            <div className={styles.brandText}>
              <h1>{(session.user as any).role === 'HEC' ? 'Higher Education Commission (HEC)' : 'Hazara University Mansehra'}</h1>
              <p>{(session.user as any).role === 'HEC' ? 'HEC Monitoring Portal' : 'Institutional Affiliation Portal'}</p>
            </div>
          </div>

          <div className={`${styles.actions} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
            <div className={styles.badge}>
              <ShieldCheck size={14} />
              <span>Verified Portal</span>
            </div>

            <div className={styles.profile}>
              <div className={styles.profileAvatar}>
                <User size={20} />
              </div>
              <div className={styles.profileText}>
                <span className={styles.profileName}>{session.user?.name || ((session.user as any).role === 'HEC' ? 'HEC Official' : 'Hazara University Official')}</span>
                <span className={styles.profileEmail}>{session.user?.email}</span>
              </div>
            </div>

            <button onClick={() => signOut()} className={styles.logoutBtn}>
              <LogOut size={18} />
              <span>Secure Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className={styles.content}>
        <div className={styles.pageContainer}>
          {children}
        </div>
      </main>

      {/* Institutional Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <p>© {new Date().getFullYear()} {(session.user as any).role === 'HEC' ? 'Higher Education Commission Pakistan' : 'Hazara University Mansehra'}. All institutional records are encrypted and secure.</p>
        </div>
      </footer>
    </div>
  );
}
