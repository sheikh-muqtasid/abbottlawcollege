'use client';

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { ArrowLeft, ClipboardCheck, CheckCircle2, AlertCircle, Loader2, Save, Calendar, Coffee } from 'lucide-react';
import Link from 'next/link';
import styles from './Mark.module.css';
import { useSearchParams } from 'next/navigation';

interface Student {
  _id: string;
  name: string;
  rollNo: string;
  fatherName: string;
}

type Status = 'P' | 'A' | 'L';

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
const yearParts = ['1st', '2nd', '3rd', '4th', '5th'];
const sections = ['A', 'B', 'C', 'D'];

function MarkAttendanceContent() {
  const searchParams = useSearchParams();
  const programTypeParam = searchParams.get('programType');

  const [semester, setSemester] = useState(searchParams.get('semester') || '1st');
  const [section, setSection] = useState('A');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [programType, setProgramType] = useState<'SEMESTER' | 'YEAR'>(programTypeParam === 'YEAR' ? 'YEAR' : 'SEMESTER');

  useEffect(() => {
    setProgramType(programTypeParam === 'YEAR' ? 'YEAR' : 'SEMESTER');
  }, [programTypeParam]);

  useEffect(() => {
    if (programType === 'YEAR' && !yearParts.includes(semester)) {
      setSemester('1st');
    }
    if (programType === 'SEMESTER' && !semesters.includes(semester)) {
      setSemester('1st');
    }
  }, [programType, semester]);

  const [students, setStudents] = useState<Student[]>([]);
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  const [isHoliday, setIsHoliday] = useState(false);
  const [holidayReason, setHolidayReason] = useState('');
  const [existingSessionId, setExistingSessionId] = useState<string | null>(null);

  const [loadingStudents, setLoadingStudents] = useState(false);
  const [loadingSession, setLoadingSession] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const showMessage = (text: string, type: string) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const loadStudentsAndSession = useCallback(async () => {
    setLoadingStudents(true);
    setLoadingSession(true);

    try {
      // Load students
      const stuRes = await fetch(`/api/students?semester=${semester}&section=${section}&programType=${programType}`);
      const stuData = await stuRes.json();
      const studentList: Student[] = stuRes.ok ? stuData : [];
      setStudents(studentList);

      // Default all to Present (P)
      const defaultStatuses: Record<string, Status> = {};
      studentList.forEach((s: Student) => { defaultStatuses[s._id] = 'P'; });
      setStatuses(defaultStatuses);

      // Load existing session for this date
      const sesRes = await fetch(`/api/attendance-sessions?semester=${semester}&section=${section}&programType=${programType}&date=${date}`);
      const sesData = await sesRes.json();

      if (sesRes.ok && sesData.session) {
        setExistingSessionId(sesData.session._id);
        setIsHoliday(sesData.session.isHoliday);
        setHolidayReason(sesData.session.holidayReason || '');

        if (sesData.entries && sesData.entries.length > 0) {
          const existingStatuses: Record<string, Status> = { ...defaultStatuses };
          sesData.entries.forEach((entry: any) => {
            const sid = entry.studentId?._id || entry.studentId;
            if (sid) existingStatuses[sid] = entry.status;
          });
          setStatuses(existingStatuses);
        }
      } else {
        setExistingSessionId(null);
        setIsHoliday(false);
        setHolidayReason('');
      }
    } catch (err) {
      showMessage('Failed to load data', 'error');
    } finally {
      setLoadingStudents(false);
      setLoadingSession(false);
    }
  }, [semester, section, date, programType]);

  useEffect(() => {
    loadStudentsAndSession();
  }, [loadStudentsAndSession]);

  const handleStatusChange = (studentId: string, status: Status) => {
    setStatuses(prev => ({ ...prev, [studentId]: status }));
  };

  const setAllStatus = (status: Status) => {
    const updated: Record<string, Status> = {};
    students.forEach(s => { updated[s._id] = status; });
    setStatuses(updated);
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const entries = isHoliday ? [] : students.map(s => ({
        studentId: s._id,
        status: statuses[s._id] || 'A',
      }));

      const res = await fetch('/api/attendance-sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date,
          semester,
          section,
          programType,
          isHoliday,
          holidayReason,
          entries,
        }),
      });

      if (res.ok) {
        const pCount = entries.filter(e => e.status === 'P').length;
        const aCount = entries.filter(e => e.status === 'A').length;
        const lCount = entries.filter(e => e.status === 'L').length;
        const msg = isHoliday
          ? 'Holiday marked successfully!'
          : `Attendance saved — P: ${pCount}, A: ${aCount}, L: ${lCount}`;
        showMessage(msg, 'success');
        // Reload to confirm saved data
        await loadStudentsAndSession();
      } else {
        const data = await res.json();
        showMessage(data.error || 'Failed to save attendance', 'error');
      }
    } catch {
      showMessage('Network error', 'error');
    } finally {
      setSaving(false);
    }
  };

  const counts = {
    P: Object.values(statuses).filter(s => s === 'P').length,
    A: Object.values(statuses).filter(s => s === 'A').length,
    L: Object.values(statuses).filter(s => s === 'L').length,
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <Link href="/admin/attendance" className={styles.backBtn}>
          <ArrowLeft size={18} /> Back to Attendance
        </Link>
        <div className={styles.headerInfo}>
          <div className={styles.headerIcon}><ClipboardCheck size={28} /></div>
          <div>
            <h1>Mark Daily Attendance</h1>
            <p>Select program, date, semester, and section to view and record attendance</p>
          </div>
        </div>
      </div>

      {/* Top Selection Control Bar */}
      <div className={styles.filterCard}>
        <div className={styles.filterGrid}>
          <div className={styles.formGroup}>
            <label>Program Type</label>
            <select value={programType} onChange={e => setProgramType(e.target.value as 'SEMESTER' | 'YEAR')}>
              <option value="SEMESTER">LLB Semester</option>
              <option value="YEAR">LLB Annual / Part</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label><Calendar size={14} /> Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div className={styles.formGroup}>
            <label>{programType === 'YEAR' ? 'Part' : 'Semester'}</label>
            <select value={semester} onChange={e => setSemester(e.target.value)}>
              {(programType === 'YEAR' ? yearParts : semesters).map(s => (
                <option key={s} value={s}>
                  {programType === 'YEAR' ? `LLB Part ${yearParts.indexOf(s) + 1}` : `${s} Semester`}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Section</label>
            <select value={section} onChange={e => setSection(e.target.value)}>
              {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {message.text && (
        <div className={`${styles.alert} ${message.type === 'success' ? styles.alertSuccess : styles.alertError}`}>
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
        </div>
      )}

      {existingSessionId && (
        <div className={styles.existingBadge}>
          <CheckCircle2 size={15} /> Existing attendance record loaded for this date — updates will modify this record.
        </div>
      )}

      {/* Attendance Sheet */}
      <div className={styles.sheetSection}>
        {/* Holiday Toggle */}
        <div className={styles.holidayCard}>
          <label className={styles.holidayToggle}>
            <div className={`${styles.toggleSwitch} ${isHoliday ? styles.toggleOn : ''}`} onClick={() => setIsHoliday(h => !h)}>
              <div className={styles.toggleThumb} />
            </div>
            <div>
              <span className={styles.toggleLabel}><Coffee size={16} /> Mark as Holiday</span>
              <span className={styles.toggleNote}>If marked as holiday, no attendance entries will be recorded for this date.</span>
            </div>
          </label>
          {isHoliday && (
            <input
              type="text"
              className={styles.reasonInput}
              placeholder="Reason for holiday (e.g. Eid ul Fitr, National Holiday)"
              value={holidayReason}
              onChange={e => setHolidayReason(e.target.value)}
            />
          )}
        </div>

        {!isHoliday && (
          <>
            {/* Summary Bar */}
            <div className={styles.summaryBar}>
              <div className={`${styles.summaryPill} ${styles.pillPresent}`}>Present: {counts.P}</div>
              <div className={`${styles.summaryPill} ${styles.pillAbsent}`}>Absent: {counts.A}</div>
              <div className={`${styles.summaryPill} ${styles.pillLeave}`}>Leave: {counts.L}</div>
              <div className={styles.summaryTotal}>Total Enrolled: {students.length}</div>
              <div className={styles.bulkActions}>
                <button type="button" onClick={() => setAllStatus('P')} className={styles.bulkP}>All Present</button>
                <button type="button" onClick={() => setAllStatus('A')} className={styles.bulkA}>All Absent</button>
              </div>
            </div>

            {/* Attendance Table */}
            {loadingStudents || loadingSession ? (
              <div className={styles.loaderBox}>
                <Loader2 size={36} className={styles.spin} />
                <p>Loading student roster and attendance...</p>
              </div>
            ) : students.length === 0 ? (
              <div className={styles.emptyState}>
                <ClipboardCheck size={48} />
                <p>No students enrolled for {programType === 'YEAR' ? `LLB Part ${yearParts.indexOf(semester) + 1}` : `${semester} Semester`}, Section {section}</p>
                <Link href="/admin/attendance/students" className={styles.addLink}>+ Add students to roster →</Link>
              </div>
            ) : (
              <div className={styles.tableCard}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Roll No.</th>
                      <th>Student Name</th>
                      <th>Father&apos;s Name</th>
                      <th className={styles.statusCols}>
                        <span className={styles.pLabel}>P</span>
                        <span className={styles.aLabel}>A</span>
                        <span className={styles.lLabel}>L</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, idx) => {
                      const status = statuses[student._id] || 'A';
                      return (
                        <tr key={student._id} className={`${styles.row} ${styles[`row${status}`]}`}>
                          <td className={styles.serial}>{idx + 1}</td>
                          <td className={styles.rollNo}>{student.rollNo}</td>
                          <td className={styles.studentName}>{student.name}</td>
                          <td className={styles.fatherName}>{student.fatherName}</td>
                          <td className={styles.statusCell}>
                            {(['P', 'A', 'L'] as Status[]).map(s => (
                              <button
                                type="button"
                                key={s}
                                onClick={() => handleStatusChange(student._id, s)}
                                className={`${styles.statusBtn} ${styles[`btn${s}`]} ${status === s ? styles.btnActive : ''}`}
                              >
                                {s}
                              </button>
                            ))}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* Save Row */}
        <div className={styles.saveRow}>
          <button type="button" onClick={handleSubmit} className={styles.saveBtn} disabled={saving || (students.length === 0 && !isHoliday)}>
            {saving ? <Loader2 size={18} className={styles.spin} /> : <Save size={18} />}
            {saving ? 'Saving...' : isHoliday ? 'Mark as Holiday' : 'Save Attendance'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MarkAttendancePage() {
  return (
    <Suspense fallback={<div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>Loading...</div>}>
      <MarkAttendanceContent />
    </Suspense>
  );
}
