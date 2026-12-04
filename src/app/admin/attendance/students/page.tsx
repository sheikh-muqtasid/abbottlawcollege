'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, UserPlus, Trash2, Pencil, Loader2, CheckCircle2, AlertCircle, Search, Users } from 'lucide-react';
import Link from 'next/link';
import styles from './Students.module.css';

interface Student {
  _id: string;
  name: string;
  rollNo: string;
  fatherName: string;
  semester: string;
  section: string;
  programType: string;
}

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
const yearParts = ['1st', '2nd', '3rd', '4th', '5th'];
const sections = ['A', 'B', 'C', 'D'];
const programTypes = [
  { value: 'SEMESTER', label: 'LLB Semester' },
  { value: 'YEAR', label: 'LLB Annual / Part' },
];

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [search, setSearch] = useState('');
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);

  // Filters
  const [filterSemester, setFilterSemester] = useState('1st');
  const [filterSection, setFilterSection] = useState('A');
  const [filterType, setFilterType] = useState('SEMESTER');

  // New student form
  const [form, setForm] = useState({
    name: '',
    rollNo: '',
    fatherName: '',
    semester: '1st',
    section: 'A',
    programType: 'SEMESTER',
  });

  React.useEffect(() => {
    if (filterType === 'YEAR' && !yearParts.includes(filterSemester)) {
      setFilterSemester('1st');
    }
    if (filterType === 'SEMESTER' && !semesters.includes(filterSemester)) {
      setFilterSemester('1st');
    }
  }, [filterType, filterSemester]);

  React.useEffect(() => {
    if (form.programType === 'YEAR' && !yearParts.includes(form.semester)) {
      setForm(prev => ({ ...prev, semester: '1st' }));
    }
    if (form.programType === 'SEMESTER' && !semesters.includes(form.semester)) {
      setForm(prev => ({ ...prev, semester: '1st' }));
    }
  }, [form.programType, form.semester]);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/students?semester=${filterSemester}&section=${filterSection}&programType=${filterType}`
      );
      const data = await res.json();
      if (res.ok) setStudents(data);
    } catch {
      console.error('Failed to fetch');
    } finally {
      setLoading(false);
    }
  }, [filterSemester, filterSection, filterType]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const showMessage = (text: string, type: string) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const resetForm = () => {
    setForm({
      name: '',
      rollNo: '',
      fatherName: '',
      semester: filterSemester,
      section: filterSection,
      programType: filterType,
    });
  };

  const handleCancelEdit = () => {
    setEditingStudentId(null);
    resetForm();
  };

  const startEdit = (student: Student) => {
    setEditingStudentId(student._id);
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      fatherName: student.fatherName,
      semester: student.semester,
      section: student.section,
      programType: student.programType,
    });
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingStudentId ? `/api/students/${editingStudentId}` : '/api/students';
      const method = editingStudentId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        showMessage(editingStudentId ? 'Student updated successfully!' : 'Student added successfully!', 'success');
        setEditingStudentId(null);
        resetForm();
        fetchStudents();
      } else {
        showMessage(data.error || 'Failed to save student', 'error');
      }
    } catch {
      showMessage('Network error', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Remove ${name} from the student list? Their attendance history will be preserved.`)) return;
    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showMessage('Student removed', 'success');
        fetchStudents();
      } else {
        showMessage('Failed to remove student', 'error');
      }
    } catch {
      showMessage('Network error', 'error');
    }
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <Link href="/admin/attendance" className={styles.backBtn}>
          <ArrowLeft size={18} /> Back to Attendance
        </Link>
        <div className={styles.headerInfo}>
          <div className={styles.headerIcon}><Users size={28} /></div>
          <div>
            <h1>Student Management</h1>
            <p>Add and manage students for each semester or annual part and section</p>
          </div>
        </div>
      </div>

      {/* Message */}
      {message.text && (
        <div className={`${styles.alert} ${message.type === 'success' ? styles.alertSuccess : styles.alertError}`}>
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
        </div>
      )}

      <div className={styles.layout}>
        {/* Add Student Form */}
        <div className={styles.formCard}>
          <div className={styles.cardHeader}>
            <UserPlus size={20} />
            <h2>{editingStudentId ? 'Edit Student' : 'Add New Student'}</h2>
          </div>
          <form onSubmit={handleAdd} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Program Type</label>
              <select
                value={form.programType}
                onChange={e => setForm(f => ({ ...f, programType: e.target.value }))}
              >
                {programTypes.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label>{form.programType === 'YEAR' ? 'Part' : 'Semester'}</label>
                <select
                  value={form.semester}
                  onChange={e => setForm(f => ({ ...f, semester: e.target.value }))}
                >
                  {(form.programType === 'YEAR' ? yearParts : semesters).map(s => (
                    <option key={s} value={s}>{form.programType === 'YEAR' ? `LLB Part ${yearParts.indexOf(s) + 1}` : `${s} Semester`}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Section</label>
                <select
                  value={form.section}
                  onChange={e => setForm(f => ({ ...f, section: e.target.value }))}
                >
                  {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Roll Number *</label>
              <input
                type="text"
                placeholder="e.g. LLB-2024-001"
                value={form.rollNo}
                onChange={e => setForm(f => ({ ...f, rollNo: e.target.value }))}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Student Full Name *</label>
              <input
                type="text"
                placeholder="Full name as per record"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Father&apos;s Name *</label>
              <input
                type="text"
                placeholder="Father's full name"
                value={form.fatherName}
                onChange={e => setForm(f => ({ ...f, fatherName: e.target.value }))}
                required
              />
            </div>

            <div className={styles.formActions}>
              <button type="submit" className={styles.submitBtn} disabled={saving}>
                {saving ? <Loader2 size={18} className={styles.spin} /> : <UserPlus size={18} />}
                {saving ? (editingStudentId ? 'Saving...' : 'Adding...') : (editingStudentId ? 'Update Student' : 'Add Student')}
              </button>
              {editingStudentId && (
                <button type="button" className={styles.cancelBtn} onClick={handleCancelEdit}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Student List */}
        <div className={styles.listCard}>
          <div className={styles.listHeader}>
            <div className={styles.filterRow}>
              <select value={filterType} onChange={e => setFilterType(e.target.value)}>
                {programTypes.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
              <select value={filterSemester} onChange={e => setFilterSemester(e.target.value)}>
                {(filterType === 'YEAR' ? yearParts : semesters).map(s => (
                  <option key={s} value={s}>{filterType === 'YEAR' ? `LLB Part ${yearParts.indexOf(s) + 1}` : `${s} Semester`}</option>
                ))}
              </select>
              <select value={filterSection} onChange={e => setFilterSection(e.target.value)}>
                {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
              </select>
            </div>
            <div className={styles.searchBox}>
              <Search size={16} />
              <input
                type="text"
                placeholder="Search name or roll no..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className={styles.countBadge}>{filtered.length} Students</div>
          </div>

          {loading ? (
            <div className={styles.loaderBox}>
              <Loader2 size={36} className={styles.spin} />
              <p>Loading students...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <Users size={48} />
              <p>No students found for {filterSemester} {filterType === 'YEAR' ? 'Part' : 'Semester'}, Section {filterSection}</p>
              <span>Add students using the form on the left.</span>
            </div>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Roll No.</th>
                    <th>Student Name</th>
                    <th>Father&apos;s Name</th>
                    <th>Section</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((student, idx) => (
                    <tr key={student._id}>
                      <td className={styles.serial}>{idx + 1}</td>
                      <td className={styles.rollNo}>{student.rollNo}</td>
                      <td className={styles.studentName}>{student.name}</td>
                      <td>{student.fatherName}</td>
                      <td><span className={styles.sectionBadge}>{student.section}</span></td>
                      <td>
                        <div className={styles.actionGroup}>
                          <button
                            type="button"
                            className={styles.editBtn}
                            onClick={() => startEdit(student)}
                            title="Edit student"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            className={styles.deleteBtn}
                            onClick={() => handleDelete(student._id, student.name)}
                            title="Remove student"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
