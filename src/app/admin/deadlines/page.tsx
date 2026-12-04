'use client';

import React, { useState, useEffect } from 'react';
import { Save, Calendar, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import styles from './DeadlinesAdmin.module.css';

interface Deadlines {
  event: string;
  earlyAction: string;
  regularDecision: string;
}

const defaultEvents = [
  'Standard Application Deadline',
  'Notification of Missing Documents',
  'Decision Released By',
  'Student Reply Date'
];

const DeadlinesAdmin = () => {
  const [deadlines, setDeadlines] = useState<Deadlines[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchDeadlines();
  }, []);

  const fetchDeadlines = async () => {
    try {
      const res = await fetch('/api/admission-dates');
      const data = await res.json();
      if (res.ok && data.length > 0) {
        const orderedData = defaultEvents.map(event => {
          const found = data.find((d: any) => d.event === event);
          return found || { event, earlyAction: 'TBA', regularDecision: 'TBA' };
        });
        setDeadlines(orderedData);
      } else {
        setDeadlines(defaultEvents.map(event => ({ event, earlyAction: 'TBA', regularDecision: 'TBA' })));
      }
    } catch (err) {
      console.error('Failed to fetch deadlines');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (index: number, field: 'earlyAction' | 'regularDecision', value: string) => {
    const updated = [...deadlines];
    updated[index][field] = value;
    setDeadlines(updated);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await fetch('/api/admission-dates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dates: deadlines }),
      });

      if (res.ok) {
        setMessage({ text: 'Deadlines updated successfully!', type: 'success' });
      } else {
        setMessage({ text: 'Failed to update deadlines', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Error saving deadlines', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.loader}>
        <Loader2 className="animate-spin" size={40} />
        <p>Loading Admission Dates...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Admission Deadlines</h1>
          <p>Update the dynamic dates shown on the Admissions page.</p>
        </div>
        <button 
          className={styles.saveBtn} 
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          {saving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>

      {message.text && (
        <div className={`${styles.alert} ${message.type === 'success' ? styles.success : styles.error}`}>
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
        </div>
      )}

      <div className={styles.grid}>
        {deadlines.map((item, idx) => (
          <div key={idx} className={styles.card}>
            <h3>{item.event}</h3>
            <div className={styles.inputs}>
              <div className={styles.inputGroup}>
                <label>Restrictive Early Action</label>
                <div className={styles.inputWrapper}>
                  <Calendar size={16} />
                  <input 
                    type="text" 
                    value={item.earlyAction}
                    onChange={(e) => handleChange(idx, 'earlyAction', e.target.value)}
                    placeholder="e.g. November 1"
                  />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label>Regular Decision</label>
                <div className={styles.inputWrapper}>
                  <Calendar size={16} />
                  <input 
                    type="text" 
                    value={item.regularDecision}
                    onChange={(e) => handleChange(idx, 'regularDecision', e.target.value)}
                    placeholder="e.g. January 10"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeadlinesAdmin;
