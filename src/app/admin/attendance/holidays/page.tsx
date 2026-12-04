'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, CalendarOff, Plus, Trash2, Loader2, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import Link from 'next/link';
import styles from './Holidays.module.css';

interface HolidaySession {
  _id: string;
  date: string;
  semester: string;
  section: string;
  isHoliday: boolean;
  holidayReason: string;
}

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
const sections = ['A', 'B', 'C', 'D'];

export default function HolidaysPage() {
  const [holidays, setHolidays] = useState<HolidaySession[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [semester, setSemester] = useState('1st');
  const [section, setSection] = useState('A');
  const [reason, setReason] = useState('');
  const [applyToAll, setApplyToAll] = useState(false);

  const [filterSemester, setFilterSemester] = useState('1st');
  const [filterSection, setFilterSection] = useState('A');

  const showMessage = (text: string, type: string) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const fetchHolidays = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/attendance-sessions?semester=${filterSemester}&section=${filterSection}&programType=SEMESTER`);
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        setHolidays(data.filter((s: HolidaySession) => s.isHoliday));
      }
    } catch {
      console.error('Failed to fetch');
    } finally {
      setLoading(false);
    }
  }, [filterSemester, filterSection]);

  useEffect(() => {
    fetchHolidays();
  }, [fetchHolidays]);

  const handleDeclare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      showMessage('Please provide a reason for the holiday', 'error');
      return;
    }
    setSaving(true);

    const targets = applyToAll
      ? semesters.flatMap(sem => sections.map(sec => ({ semester: sem, section: sec })))
      : [{ semester, section }];

    try {
      let successCount = 0;
      for (const target of targets) {
        const res = await fetch('/api/attendance-sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            date,
            semester: target.semester,
            section: target.section,
            programType: 'SEMESTER',
            isHoliday: true,
            holidayReason: reason,
            entries: [],
          }),
        });
        if (res.ok) successCount++;
      }
      showMessage(
        applyToAll
          ? `Holiday declared for all semesters/sections (${successCount} records)`
          : 'Holiday declared successfully!',
        'success'
      );
      setReason('');
      fetchHolidays();
    } catch {
      showMessage('Failed to declare holiday', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this holiday? The day will count in attendance again.')) return;
    try {
      const res = await fetch(`/api/attendance-sessions/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showMessage('Holiday removed', 'success');
        fetchHolidays();
      } else {
        showMessage('Failed to remove holiday', 'error');
      }
    } catch {
      showMessage('Network error', 'error');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <Link href="/admin/attendance" className={styles.backBtn}>
          <ArrowLeft size={18} /> Back to Attendance
        </Link>
        <div className={styles.headerInfo}>
          <div className={styles.headerIcon}><CalendarOff size={28} /></div>
          <div>
            <h1>Holiday Management</h1>
            <p>Declare holidays — those days won&apos;t be counted in student attendance</p>
          </div>
        </div>
      </div>

      {message.text && (
        <div className={`${styles.alert} ${message.type === 'success' ? styles.alertSuccess : styles.alertError}`}>
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
        </div>
      )}

      <div className={styles.layout}>
        {/* Declare Holiday Form */}
        <div className={styles.formCard}>
          <div className={styles.cardHeader}>
            <CalendarOff size={20} />
            <h2>Declare Holiday</h2>
          </div>
          <form onSubmit={handleDeclare} className={styles.form}>
            <div className={styles.formGroup}>
              <label><Calendar size={14} /> Date</label>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
            </div>

            <div className={styles.applyAllToggle}>
              <label className={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={applyToAll}
                  onChange={e => setApplyToAll(e.target.checked)}
                />
                Apply to ALL Semesters &amp; Sections
              </label>
              <span className={styles.checkNote}>Useful for national holidays (e.g. Eid, 23rd March)</span>
            </div>

            {!applyToAll && (
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Semester</label>
                  <select value={semester} onChange={e => setSemester(e.target.value)}>
                    {semesters.map(s => <option key={s} value={s}>{s} Semester</option>)}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Section</label>
                  <select value={section} onChange={e => setSection(e.target.value)}>
                    {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
                  </select>
                </div>
              </div>
            )}

            <div className={styles.formGroup}>
              <label>Holiday Reason *</label>
              <input
                type="text"
                placeholder="e.g. Eid ul Fitr, National Day, Strike"
                value={reason}
                onChange={e => setReason(e.target.value)}
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={saving}>
              {saving ? <Loader2 size={18} className={styles.spin} /> : <Plus size={18} />}
              {saving ? 'Saving...' : 'Declare Holiday'}
            </button>
          </form>
        </div>

        {/* Holiday List */}
        <div className={styles.listCard}>
          <div className={styles.listHeader}>
            <h2>Declared Holidays</h2>
            <div className={styles.filterRow}>
              <select value={filterSemester} onChange={e => setFilterSemester(e.target.value)}>
                {semesters.map(s => <option key={s} value={s}>{s} Sem</option>)}
              </select>
              <select value={filterSection} onChange={e => setFilterSection(e.target.value)}>
                {sections.map(s => <option key={s} value={s}>Sec {s}</option>)}
              </select>
            </div>
          </div>

          {loading ? (
            <div className={styles.loaderBox}><Loader2 size={32} className={styles.spin} /><p>Loading...</p></div>
          ) : holidays.length === 0 ? (
            <div className={styles.emptyState}>
              <CalendarOff size={48} />
              <p>No holidays declared for {filterSemester} Semester, Section {filterSection}</p>
            </div>
          ) : (
            <ul className={styles.holidayList}>
              {holidays
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map(h => (
                  <li key={h._id} className={styles.holidayItem}>
                    <div className={styles.holidayIcon}><CalendarOff size={18} /></div>
                    <div className={styles.holidayDetails}>
                      <div className={styles.holidayDate}>
                        {new Date(h.date).toLocaleDateString('en-PK', {
                          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                        })}
                      </div>
                      <div className={styles.holidayReason}>{h.holidayReason || '—'}</div>
                    </div>
                    <button className={styles.deleteBtn} onClick={() => handleDelete(h._id)} title="Remove holiday">
                      <Trash2 size={15} />
                    </button>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
