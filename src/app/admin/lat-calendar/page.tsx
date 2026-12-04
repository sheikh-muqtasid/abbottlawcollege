'use client';

import React, { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Loader2, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import styles from './LATCalendarAdmin.module.css';

const LATCalendarAdmin = () => {
  const [currentImage, setCurrentImage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    fetchCalendar();
  }, []);

  const fetchCalendar = async () => {
    try {
      const res = await fetch('/api/lat-calendar');
      const data = await res.json();
      if (res.ok && data?.imageUrl) {
        setCurrentImage(data.imageUrl);
      }
    } catch (err) {
      console.error('Failed to fetch calendar');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setMessage({ text: '', type: '' });

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      // 1. Upload to Cloudinary
      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) throw new Error('Upload failed');

      // 2. Save to Database
      const saveRes = await fetch('/api/lat-calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: uploadData.url }),
      });

      if (saveRes.ok) {
        setMessage({ text: 'LAT Calendar updated successfully!', type: 'success' });
        setCurrentImage(uploadData.url);
        setPreview(null);
        setSelectedFile(null);
      } else {
        throw new Error('Failed to save to database');
      }
    } catch (err) {
      setMessage({ text: 'Error uploading calendar', type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>LAT Calendar Management</h1>
          <p>Upload the visual calendar image for the Law Admission Test.</p>
        </div>
      </div>

      {message.text && (
        <div className={`${styles.alert} ${message.type === 'success' ? styles.success : styles.error}`}>
          {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{message.text}</span>
        </div>
      )}

      <div className={styles.adminGrid}>
        <div className={styles.uploadCard}>
          <h3>Upload New Calendar</h3>
          <div className={styles.dropZone}>
            <input 
              type="file" 
              id="calendar-upload" 
              hidden 
              accept="image/*" 
              onChange={handleFileChange} 
            />
            <label htmlFor="calendar-upload" className={styles.uploadLabel}>
              {preview ? (
                <img src={preview} alt="Preview" className={styles.previewImage} />
              ) : (
                <div className={styles.uploadPlaceholder}>
                  <Upload size={48} />
                  <p>Click to select or drag and drop</p>
                  <span>Recommended: High resolution JPG or PNG</span>
                </div>
              )}
            </label>
          </div>
          
          <button 
            className={styles.uploadBtn} 
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
          >
            {uploading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
            {uploading ? 'Uploading...' : 'Update Calendar'}
          </button>
        </div>

        <div className={styles.currentCard}>
          <h3>Current Calendar</h3>
          {currentImage ? (
            <div className={styles.currentImageWrapper}>
              <img src={currentImage} alt="Current LAT Calendar" />
            </div>
          ) : (
            <div className={styles.emptyState}>
              <ImageIcon size={48} />
              <p>No calendar uploaded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LATCalendarAdmin;
