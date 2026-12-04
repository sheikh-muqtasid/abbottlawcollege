'use client';

import React, { useState, useEffect } from 'react';
import { 
  Newspaper, 
  Plus, 
  Trash2, 
  Save, 
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Edit2,
  XCircle
} from 'lucide-react';
import styles from './NewsAdmin.module.css';

interface NewsItem {
  _id?: string;
  title: string;
  content: string;
  type: 'NEWS' | 'EVENT';
  image?: string;
  date?: string;
}

const NewsAdminPage = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [formData, setFormData] = useState<NewsItem>({
    title: '',
    content: '',
    type: 'NEWS',
    image: ''
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await fetch('/api/news');
      const data = await res.json();
      if (res.ok) setNews(data);
    } catch (error) {
      console.error('Failed to fetch news');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    const url = editingId ? `/api/news/${editingId}` : '/api/news';
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setMessage({ 
          text: editingId ? 'News updated successfully!' : 'News posted successfully!', 
          type: 'success' 
        });
        resetForm();
        fetchNews();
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

  const handleEdit = (item: NewsItem) => {
    setEditingId(item._id!);
    setFormData({
      title: item.title,
      content: item.content,
      type: item.type,
      image: item.image || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this news item?')) return;
    
    try {
      const res = await fetch(`/api/news/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMessage({ text: 'News item deleted', type: 'success' });
        fetchNews();
        if (editingId === id) resetForm();
      } else {
        setMessage({ text: 'Failed to delete', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'An error occurred', type: 'error' });
    }
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', type: 'NEWS', image: '' });
    setEditingId(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleIcon}>
          <Newspaper size={32} />
          <h1>Manage News & Events</h1>
        </div>
        <p>Create, update, or delete news articles and events for the website.</p>
      </div>

      <div className={styles.grid}>
        {/* Create/Edit Form */}
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2>{editingId ? 'Edit Post' : 'Create New Post'}</h2>
            {editingId && (
              <button onClick={resetForm} className={styles.cancelBtn}>
                <XCircle size={16} /> Cancel Edit
              </button>
            )}
          </div>
          
          {message.text && (
            <div className={`${styles.alert} ${message.type === 'success' ? styles.success : styles.error}`}>
              {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{message.text}</span>
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label>Post Title</label>
              <input 
                type="text" 
                placeholder="Enter title..."
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Post Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as any})}
              >
                <option value="NEWS">General News</option>
                <option value="EVENT">College Event</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Post Image</label>
              <p className={styles.inputHint}>Upload a photo from your device</p>
              <div className={styles.uploadArea}>
                <input 
                  type="file" 
                  accept="image/*"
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
                        setFormData({...formData, image: data.url});
                        setMessage({ text: 'Image uploaded successfully!', type: 'success' });
                      } else {
                        setMessage({ text: 'Image upload failed', type: 'error' });
                      }
                    } catch (err) {
                      setMessage({ text: 'Error uploading image', type: 'error' });
                    } finally {
                      setLoading(false);
                    }
                  }}
                />
                {formData.image && (
                  <div className={styles.preview}>
                    <img src={formData.image} alt="Preview" />
                  </div>
                )}
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Content</label>
              <textarea 
                rows={6} 
                placeholder="Write the full news content here..."
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                required
              />
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              <Save size={18} />
              {loading ? 'Processing...' : (editingId ? 'Update Post' : 'Publish to Website')}
            </button>
          </form>
        </div>

        {/* List View */}
        <div className={styles.listCard}>
          <h2>Recent Posts</h2>
          <div className={styles.newsList}>
            {news.map((item) => (
              <div key={item._id} className={styles.newsItem}>
                <div className={styles.newsInfo}>
                  <div className={styles.itemMeta}>
                    <span className={styles.typeBadge}>{item.type}</span>
                    <p>{new Date(item.date!).toLocaleDateString()}</p>
                  </div>
                  <h3>{item.title}</h3>
                </div>
                <div className={styles.itemActions}>
                  <button onClick={() => handleEdit(item)} className={styles.editBtn}>
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(item._id!)} className={styles.deleteBtn}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            {news.length === 0 && <p className={styles.empty}>No posts yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsAdminPage;
