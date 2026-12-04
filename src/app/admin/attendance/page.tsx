'use client';

import React from 'react';
import Link from 'next/link';
import { Users, ClipboardCheck, CalendarOff, Folder, ChevronRight, TrendingUp } from 'lucide-react';
import styles from './Attendance.module.css';

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
const yearParts = ['1st', '2nd', '3rd', '4th', '5th'];

const AdminAttendancePage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Attendance Management System</h1>
        <p>Digital attendance tracking for LLB students — mark daily attendance, manage students, and declare holidays.</p>
      </div>

      {/* Action Tiles */}
      <div className={styles.actionGrid}>
        <Link href="/admin/attendance/students" className={styles.actionCard}>
          <div className={`${styles.actionIcon} ${styles.blueIcon}`}>
            <Users size={32} />
          </div>
          <div className={styles.actionInfo}>
            <h2>Manage Students</h2>
            <p>Add, edit or remove students from each semester and section.</p>
          </div>
          <ChevronRight size={20} className={styles.actionArrow} />
        </Link>

        <Link href="/admin/attendance/mark" className={styles.actionCard}>
          <div className={`${styles.actionIcon} ${styles.greenIcon}`}>
            <ClipboardCheck size={32} />
          </div>
          <div className={styles.actionInfo}>
            <h2>Mark Attendance</h2>
            <p>Record daily attendance (Present / Absent / Leave) for each student.</p>
          </div>
          <ChevronRight size={20} className={styles.actionArrow} />
        </Link>

        <Link href="/admin/attendance/holidays" className={styles.actionCard}>
          <div className={`${styles.actionIcon} ${styles.orangeIcon}`}>
            <CalendarOff size={32} />
          </div>
          <div className={styles.actionInfo}>
            <h2>Holiday Management</h2>
            <p>Declare holidays — those days won&apos;t be counted in attendance.</p>
          </div>
          <ChevronRight size={20} className={styles.actionArrow} />
        </Link>

        <Link href="/admin/attendance/reports" className={styles.actionCard}>
          <div className={`${styles.actionIcon} ${styles.purpleIcon}`}>
            <TrendingUp size={32} />
          </div>
          <div className={styles.actionInfo}>
            <h2>Attendance Reports</h2>
            <p>View detailed statistics, percentages, and historical records.</p>
          </div>
          <ChevronRight size={20} className={styles.actionArrow} />
        </Link>
      </div>

      {/* Semester Overview */}
      <section className={styles.folderSection}>
        <div className={styles.sectionHeader}>
          <Folder size={20} />
          <h2>LLB Semester Overview</h2>
        </div>
        <div className={styles.folderGrid}>
          {semesters.map((sem) => (
            <Link
              key={sem}
              href={`/admin/attendance/mark?semester=${sem}&programType=SEMESTER`}
              className={styles.folderCard}
            >
              <Folder size={32} fill="#3b82f6" color="#3b82f6" />
              <span>LLB {sem} Semester</span>
              <ChevronRight size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.folderSection}>
        <div className={styles.sectionHeader}>
          <Folder size={20} />
          <h2>LLB Annual Overview</h2>
        </div>
        <div className={styles.folderGrid}>
          {yearParts.map((part, index) => (
            <Link
              key={part}
              href={`/admin/attendance/mark?semester=${part}&programType=YEAR`}
              className={styles.folderCard}
            >
              <Folder size={32} fill="#047857" color="#047857" />
              <span>LLB Part {index + 1}</span>
              <ChevronRight size={16} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminAttendancePage;
