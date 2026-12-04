'use client';

import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Plus, 
  Trash2, 
  Save, 
  FileText,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Download
} from 'lucide-react';
import styles from '../news/NewsAdmin.module.css';

interface DatesheetItem {
  _id?: string;
  title: string;
  fileUrl: string;
  fileType: string;
  createdAt?: string;
}

const DatesheetAdminPage = () => {
  const [datesheets, setDatesheets] = useState<DatesheetItem[]>([]);
  const [formData, setFormData] = useState<DatesheetItem>({
    title: '',
    fileUrl: '',
    fileType: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchDatesheets();
  }, []);

  const fetchDatesheets = async () => {
    try {
      const res = await fetch('/api/datesheets');
      const data = await res.json();
      if (res.ok) setDatesheets(data);
    } catch (error) {
      console.error('Failed to fetch datesheets');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fileUrl) {
      setMessage({ text: 'Please upload a file first', type: 'error' });
      return;
    }
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const res = await fetch('/api/datesheets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setMessage({ text: 'Datesheet added successfully!', type: 'success' });
        setFormData({ title: '', fileUrl: '', fileType: '' });
        fetchDatesheets();
      } else {
        const data = await res.json();
        setMessage({ text: data.error || 'Operation failed', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'An error occurred', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this datesheet?')) return;
    
    try {
      const res = await fetch(`/api/datesheets/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMessage({ text: 'Datesheet deleted', type: 'success' });
        fetchDatesheets();
      } else {
        setMessage({ text: 'Failed to delete', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'An error occurred', type: 'error' });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleIcon}>
          <Calendar size={32} />
          <h1>Manage Datesheets</h1>
        </div>
        <p>Upload and manage examination datesheets for students.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2>Upload New Datesheet</h2>
          </div>
          
          {message.text && (
            <div className={`${styles.alert} ${message.type === 'success' ? styles.success : styles.error}`}>
              {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{message.text}</span>
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label>Datesheet Title</label>
              <input 
                type="text" 
                placeholder="e.g., LLB Part 1 Annual Examination 2024"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>File (Image or PDF)</label>
              <p className={styles.inputHint}>Upload datesheet file</p>
              <div className={styles.uploadArea}>
                <input 
                  type="file" 
                  accept="image/*,application/pdf"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    
                    setLoading(true);
                    const uploadData = new FormData();
                    uploadData.append('file', file);

                    try {
                      const res = await fetch('/api/upload', {
                        method: 'POST',
                        body: uploadData,
                      });
                      const data = await res.json();
                      if (res.ok) {
                        setFormData({
                          ...formData, 
                          fileUrl: data.url, 
                          fileType: file.type.includes('pdf') ? 'pdf' : 'image'
                        });
                        setMessage({ text: 'File uploaded successfully!', type: 'success' });
                      } else {
                        setMessage({ text: 'File upload failed', type: 'error' });
                      }
                    } catch (err) {
                      setMessage({ text: 'Error uploading file', type: 'error' });
                    } finally {
                      setLoading(false);
                    }
                  }}
                />
                {formData.fileUrl && (
                  <div className={styles.preview}>
                    {formData.fileType === 'pdf' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px' }}>
                        <FileText size={40} color="#ef4444" />
                        <span>PDF Selected</span>
                      </div>
                    ) : (
                      <img src={formData.fileUrl} alt="Preview" />
                    )}
                  </div>
                )}
              </div>
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading || !formData.fileUrl}>
              <Save size={18} />
              {loading ? 'Processing...' : 'Upload Datesheet'}
            </button>
          </form>
        </div>

        <div className={styles.listCard}>
          <h2>Current Datesheets</h2>
          <div className={styles.newsList}>
            {datesheets.map((item) => (
              <div key={item._id} className={styles.newsItem}>
                <div className={styles.newsInfo}>
                  <div className={styles.itemMeta}>
                    <span className={styles.typeBadge}>{item.fileType.toUpperCase()}</span>
                    <p>{new Date(item.createdAt!).toLocaleDateString()}</p>
                  </div>
                  <h3>{item.title}</h3>
                </div>
                <div className={styles.itemActions}>
                  <a href={item.fileUrl} target="_blank" rel="noopener noreferrer" className={styles.editBtn}>
                    <Download size={18} />
                  </a>
                  <button onClick={() => handleDelete(item._id!)} className={styles.deleteBtn}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            {datesheets.length === 0 && <p className={styles.empty}>No datesheets uploaded yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatesheetAdminPage;
