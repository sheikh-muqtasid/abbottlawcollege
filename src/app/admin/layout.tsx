'use client';

import React from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LayoutDashboard, 
  Newspaper, 
  UserCheck, 
  LogOut, 
  ChevronRight,
  Menu,
  X,
  Calendar,
  Image as ImageIcon
} from 'lucide-react';
import styles from './AdminLayout.module.css';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  React.useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (session && (session.user as any).role !== 'ADMIN') {
      router.push('/university');
    }
  }, [status, session, router]);

  if (status === 'loading') {
    return <div className={styles.loading}>Loading Dashboard...</div>;
  }

  if (!session || (session.user as any).role !== 'ADMIN') {
    return null;
  }

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Manage News', icon: Newspaper, path: '/admin/news' },
    { name: 'Attendance', icon: UserCheck, path: '/admin/attendance' },
    { name: 'Manage Datesheets', icon: Calendar, path: '/admin/datesheets' },
    { name: 'Manage Results', icon: ImageIcon, path: '/admin/results' },
    { name: 'Manage Dates', icon: Calendar, path: '/admin/deadlines' },
    { name: 'LAT Calendar', icon: ImageIcon, path: '/admin/lat-calendar' },
  ];

  return (
    <div className={styles.adminContainer}>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className={styles.overlay} 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isSidebarOpen ? '' : styles.sidebarClosed}`}>
        <div className={styles.sidebarHeader}>
          <Image 
            src="/logo.png" 
            alt="ALC Logo" 
            width={150} 
            height={60} 
            className={styles.sidebarLogo}
          />
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={styles.mobileToggle}>
            <X size={24} />
          </button>
        </div>
        
        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path}
              className={`${styles.navItem} ${pathname === item.path ? styles.active : ''}`}
              onClick={() => {
                if (window.innerWidth <= 768) {
                  setIsSidebarOpen(false);
                }
              }}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>
              {session.user?.name?.charAt(0) || 'A'}
            </div>
            <div className={styles.userDetails}>
              <p className={styles.userName}>{session.user?.name}</p>
              <p className={styles.userRole}>Administrator</p>
            </div>
          </div>
          <button onClick={() => signOut()} className={styles.logoutBtn}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        <header className={styles.mainHeader}>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={styles.desktopToggle}>
            <Menu size={24} />
          </button>
          <div className={styles.headerTitle}>
            <h1>Admin Portal</h1>
          </div>
        </header>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
}
