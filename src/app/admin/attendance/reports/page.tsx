'use client';

import React, { useState, useEffect } from 'react';
import {
  Folder, ChevronRight, ArrowLeft, Loader2, Search,
  Users, CalendarCheck, CalendarOff, TrendingUp, BookOpen, Clock, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import styles from './AdminReports.module.css';
import { exportAttendanceToPdf } from '@/lib/pdfExport';

interface StudentReport {
  _id: string;
  name: string;
  rollNo: string;
  fatherName: string;
  section: string;
  present: number;
  absent: number;
  leave: number;
  workingDays: number;
  attended: number;
  percentage: number;
  status: 'good' | 'warning' | 'danger';
}

interface ReportData {
  report: StudentReport[];
  totalWorkingDays: number;
  totalStudents: number;
  holidayCount: number;
  semester: string;
  section: string;
  programType: 'SEMESTER' | 'YEAR';
}

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
const yearParts = ['1st', '2nd', '3rd', '4th', '5th'];
const sections = ['A', 'B', 'C', 'D'];

const yearLabels: Record<string, string> = {
  '1st': 'Part 1',
  '2nd': 'Part 2',
  '3rd': 'Part 3',
  '4th': 'Part 4',
  '5th': 'Part 5',
};

export default function AdminReportsPage() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<string>('A');
  const [programType, setProgramType] = useState<'SEMESTER' | 'YEAR'>('SEMESTER');
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (selectedFolder && selectedSection) {
      fetchReport();
    }
  }, [selectedFolder, selectedSection, programType]);

  const fetchReport = async () => {
    if (!selectedFolder) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/attendance-report?semester=${selectedFolder}&section=${selectedSection}&programType=${programType}`
      );
      const data = await res.json();
      if (res.ok) setReportData(data);
    } catch {
      console.error('Failed to fetch report');
    } finally {
      setLoading(false);
    }
  };

  const filteredReport = reportData?.report.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const containerVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, staggerChildren: 0.06 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  };

  // ── Report View ─────────────────────────────────────────────────────────────
  if (selectedFolder) {
    const schoolDays = reportData?.totalWorkingDays ?? 0;
    const goodCount = reportData?.report.filter(s => s.status === 'good').length ?? 0;
    const warnCount = reportData?.report.filter(s => s.status === 'warning').length ?? 0;
    const dangerCount = reportData?.report.filter(s => s.status === 'danger').length ?? 0;

    return (
      <motion.div initial="hidden" animate="visible" variants={containerVariants} className={styles.container}>
        {/* Back + header */}
        <div className={styles.pageHeader}>
          <button onClick={() => { setSelectedFolder(null); setReportData(null); }} className={styles.backBtn}>
            <ArrowLeft size={18} /> Return to Directories
          </button>
          <div className={styles.headerInfo}>
            <div className={styles.headerIcon}><TrendingUp size={26} /></div>
            <div>
              <h1>{programType === 'YEAR' ? `LLB Part ${yearLabels[selectedFolder ?? '1']} — Attendance Report` : `LLB ${selectedFolder} Semester — Attendance Report`}</h1>
              <p>Comprehensive attendance audit for Section {selectedSection}.</p>
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className={styles.sectionTabs}>
          {sections.map(sec => (
            <button
              key={sec}
              className={`${styles.sectionTab} ${selectedSection === sec ? styles.sectionTabActive : ''}`}
              onClick={() => setSelectedSection(sec)}
            >
              Section {sec}
            </button>
          ))}
        </div>

        {loading ? (
          <div className={styles.loaderSection}>
            <Loader2 className={styles.spinner} size={44} />
            <p>Generating report...</p>
          </div>
        ) : reportData ? (
          <>
            {/* Stats Cards */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <CalendarCheck size={22} className={styles.statIconBlue} />
                <div><div className={styles.statNum}>{schoolDays}</div><div className={styles.statLabel}>Working Days</div></div>
              </div>
              <div className={styles.statCard}>
                <CalendarOff size={22} className={styles.statIconOrange} />
                <div><div className={styles.statNum}>{reportData.holidayCount}</div><div className={styles.statLabel}>Holidays</div></div>
              </div>
              <div className={styles.statCard}>
                <Users size={22} className={styles.statIconSlate} />
                <div><div className={styles.statNum}>{reportData.totalStudents}</div><div className={styles.statLabel}>Total Students</div></div>
              </div>
              <div className={styles.statCard}>
                <TrendingUp size={22} className={styles.statIconGreen} />
                <div><div className={styles.statNum}>{goodCount}</div><div className={styles.statLabel}>Safe (≥75%)</div></div>
              </div>
              <div className={`${styles.statCard} ${styles.statWarn}`}>
                <div className={styles.statNum}>{warnCount}</div><div className={styles.statLabel}>Warning</div>
              </div>
              <div className={`${styles.statCard} ${styles.statDanger}`}>
                <div className={styles.statNum}>{dangerCount}</div><div className={styles.statLabel}>Short</div>
              </div>
            </div>

            {/* Search + Export */}
            <div className={styles.actionBar}>
              <div className={styles.searchBar}>
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search by student name or roll number..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                <span className={styles.resultCount}>Found {filteredReport.length} records</span>
              </div>
              
              <button 
                onClick={() => exportAttendanceToPdf(reportData)}
                className={styles.exportBtn}
                title="Download professional PDF report"
              >
                <Download size={18} />
                Export to PDF
              </button>
            </div>

            {/* Report Table */}
            <AnimatePresence>
              {filteredReport.length === 0 ? (
                <div className={styles.emptyState}>
                  <Users size={52} />
                  <h2>No Records Found</h2>
                  <p>No enrollment or attendance data found for this semester group.</p>
                </div>
              ) : (
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Roll No.</th>
                        <th>Student Name</th>
                        <th>Working</th>
                        <th className={styles.thPresent}>P</th>
                        <th className={styles.thAbsent}>A</th>
                        <th className={styles.thLeave}>L</th>
                        <th>Attendance %</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReport.map((student, idx) => (
                        <motion.tr
                          key={student._id}
                          variants={itemVariants}
                          className={styles.tableRow}
                        >
                          <td className={styles.serial}>{idx + 1}</td>
                          <td className={styles.rollNo}>{student.rollNo}</td>
                          <td className={styles.studentName}>
                            {student.name}
                            {student.section !== selectedSection && <span className={styles.promotedBadge} title="Student was in this section historically"><Clock size={10} /> Historical</span>}
                          </td>
                          <td className={styles.centered}>{student.workingDays}</td>
                          <td className={`${styles.centered} ${styles.tdPresent}`}>{student.present}</td>
                          <td className={`${styles.centered} ${styles.tdAbsent}`}>{student.absent}</td>
                          <td className={`${styles.centered} ${styles.tdLeave}`}>{student.leave}</td>
                          <td className={styles.centered}>
                            <div className={styles.percentageCell}>
                              <div className={styles.percentBar}>
                                <div
                                  className={`${styles.percentFill} ${styles[`fill_${student.status}`]}`}
                                  style={{ width: `${Math.min(student.percentage, 100)}%` }}
                                />
                              </div>
                              <span className={styles.percentNum}>{student.percentage}%</span>
                            </div>
                          </td>
                          <td>
                            <span className={`${styles.statusBadge} ${styles[`badge_${student.status}`]}`}>
                              {student.status === 'good' ? 'Safe' : student.status === 'warning' ? 'Warning' : 'Short'}
                            </span>
                          </td>
                          <td>
                            <Link href={`/admin/attendance/mark?semester=${selectedFolder}&date=${new Date().toISOString().split('T')[0]}`} className={styles.editBtn}>
                              Edit
                            </Link>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </AnimatePresence>

            {/* Legend */}
            <div className={styles.legend}>
              <span className={`${styles.legendDot} ${styles.dotGood}`} /> Safe (≥75%)
              <span className={`${styles.legendDot} ${styles.dotWarn}`} /> Warning (65–74%)
              <span className={`${styles.legendDot} ${styles.dotBad}`} /> Short (&lt;65%)
              <span className={styles.legendNote}>* History includes students who were in this section previously.</span>
            </div>
          </>
        ) : null}
      </motion.div>
    );
  }

  // ── Folder Grid View ─────────────────────────────────────────────────────────
  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants} className={styles.container}>
      <div className={styles.header}>
        <Link href="/admin/attendance" className={styles.backBtn}>
          <ArrowLeft size={18} /> Back to Attendance Hub
        </Link>
        <h1>Global Attendance Reports</h1>
        <p>Select a semester directory to view detailed analytical reports and historical records.</p>
      </div>

      <div className={styles.searchBarRow}>
        <div className={styles.typeTabs}>
          <button
            className={`${styles.typeTab} ${programType === 'SEMESTER' ? styles.typeTabActive : ''}`}
            onClick={() => { setProgramType('SEMESTER'); setSelectedFolder(null); setReportData(null); }}
          >
            Semester
          </button>
          <button
            className={`${styles.typeTab} ${programType === 'YEAR' ? styles.typeTabActive : ''}`}
            onClick={() => { setProgramType('YEAR'); setSelectedFolder(null); setReportData(null); }}
          >
            Annual / Part
          </button>
        </div>

        <div className={styles.searchBar}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search directories..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <section className={styles.directorySection}>
        <div className={styles.grid}>
          {(programType === 'SEMESTER' ? semesters : yearParts)
            .filter(s => !searchTerm || s.toLowerCase().includes(searchTerm.toLowerCase()) || `${s} ${programType === 'SEMESTER' ? 'semester' : 'part'}`.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(folder => (
              <motion.div
                key={folder}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className={styles.folderBox}
                onClick={() => { setSelectedFolder(folder); setSelectedSection('A'); setSearchTerm(''); }}
              >
                <div className={`${styles.folderIcon} ${programType === 'SEMESTER' ? styles.semesterIcon : styles.yearIcon}`}>
                  <Folder size={30} />
                </div>
                <div className={styles.folderInfo}>
                  <h3>{programType === 'SEMESTER' ? `LLB ${folder} Semester` : `LLB ${yearLabels[folder]}`}</h3>
                  <p>View stats & performance</p>
                </div>
                <ChevronRight className={styles.arrow} size={18} />
              </motion.div>
            ))}
        </div>
      </section>
    </motion.div>
  );
}
