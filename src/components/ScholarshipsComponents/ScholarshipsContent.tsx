'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  Info, 
  Loader2, 
  ArrowRight, 
  GraduationCap, 
  HeartHandshake, 
  Award, 
  Users,
  Upload,
  Calendar
} from 'lucide-react';
import Link from 'next/link';
import * as Yup from 'yup';
import styles from './ScholarshipsContent.module.css';

const nameRegex = /^[a-zA-Z\s]+$/;
const phoneRegex = /^((\+92)|(0092))-{0,1}\d{3}-{0,1}\d{7}$|^\d{11}$|^\d{4}-\d{7}$/;

const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .required('First name is required')
    .matches(nameRegex, 'Name must contain only alphabets'),
  lastName: Yup.string()
    .required('Last name is required')
    .matches(nameRegex, 'Name must contain only alphabets'),
  email: Yup.string()
    .required('Email address is required')
    .email('Invalid email address format'),
  phone: Yup.string()
    .required('Phone number is required')
    .matches(phoneRegex, 'Invalid phone number format'),
  dob: Yup.string()
    .required('Date of birth is required'),
  gender: Yup.string()
    .required('Gender selection is required'),
  country: Yup.string()
    .required('Country is required')
    .matches(nameRegex, 'Country must contain only alphabets'),
  citizenship: Yup.string()
    .required('Citizenship is required')
    .matches(nameRegex, 'Citizenship must contain only alphabets'),
  currentUniversity: Yup.string()
    .required('Current university name is required'),
  currentGpa: Yup.string()
    .required('Current GPA / CGPA is required'),
});

const ScholarshipsContent = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    country: '',
    citizenship: '',
    currentUniversity: '',
    currentGpa: '',
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotoFile(e.target.files[0]);
      if (errors.picture) {
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.picture;
          return newErrors;
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate with Yup
      await validationSchema.validate(formData, { abortEarly: false });
      
      // Validate photo
      const newErrors: { [key: string]: string } = {};
      if (!photoFile) {
        newErrors.picture = 'Passport size photo is required';
      }
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setIsSubmitting(false);
        return;
      }
      setErrors({});

      // Build FormData for multipart submission
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        submitData.append(key, value);
      });
      if (photoFile) {
        submitData.append('picture', photoFile);
      }

      // Call API
      const response = await fetch('/api/scholarships', {
        method: 'POST',
        body: submitData,
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (err: any) {
      if (err instanceof Yup.ValidationError) {
        const newErrors: { [key: string]: string } = {};
        err.inner.forEach((e: any) => {
          if (e.path) newErrors[e.path] = e.message;
        });
        setErrors(newErrors);
      } else {
        console.error('Submission error:', err);
        alert('Failed to submit application. Please check your connection.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.scholarshipsSection}>
      <div className="container">
        
        {/* Intro Section */}
        <div className={styles.introText}>
          <h5>Abbott Law College Scholarships</h5>
          <p>
            At Abbott Law College, we are committed to supporting academic excellence and ensuring that deserving students have access to quality education. Through our scholarship opportunities, we aim to recognize and reward outstanding achievements.
          </p>
          <p style={{ marginTop: '20px', fontWeight: 500 }}>
            ALC is dedicated to promoting academic excellence and making education accessible through its scholarship programs. These scholarships support deserving students by providing financial aid and empowering future legal professionals. We offer two types of scholarships: merit-based for high achievers and need-based for students requiring financial support.
          </p>
        </div>

        {/* Scholarship Types Grid */}
        <div className={styles.typeGrid}>
          <div className={styles.typeCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
              <div style={{ color: 'var(--secondary)', background: 'var(--primary-light)', padding: '10px', borderRadius: '8px' }}>
                <GraduationCap size={28} />
              </div>
              <h3>Merit Based</h3>
            </div>
            <p>
              Merit-based scholarships reward academic excellence, supporting high-achieving students in their pursuit of quality legal education at ALC.
            </p>
          </div>

          <div className={styles.typeCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
              <div style={{ color: 'var(--secondary)', background: 'var(--primary-light)', padding: '10px', borderRadius: '8px' }}>
                <HeartHandshake size={28} />
              </div>
              <h3>Need Based</h3>
            </div>
            <p>
              Need-based scholarships provide financial assistance to deserving students, ensuring access to quality legal education at ALC regardless of financial constraints.
            </p>
          </div>
        </div>

        {/* Detailed Guidelines Grid */}
        <div className={styles.detailsGrid}>
          {/* Merit Details */}
          <div className={styles.detailsSection}>
            <h3>Merit-Based Scholarships</h3>
            
            <div className={styles.infoBlock}>
              <h4>Eligibility</h4>
              <ul>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Minimum 80% marks required in intermediate.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>After admission, scholarship will be reconsidered every year based on candidate’s performance.</span>
                </li>
              </ul>
            </div>

            <div className={styles.infoBlock}>
              <h4>Application Process</h4>
              <ul>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Candidates must fill out the application form below.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Shortlisted candidates will receive a confirmation call.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Selected candidates are required to visit the campus for a validation interview.</span>
                </li>
              </ul>
            </div>

            <div className={styles.amountBox}>
              <p>Amount: 60% concession in monthly fees for one year (assessed every year).</p>
            </div>
          </div>

          {/* Need-Based Details */}
          <div className={`${styles.detailsSection} ${styles.needBased}`}>
            <h3>Need Based Scholarships</h3>
            
            <div className={styles.infoBlock}>
              <h4>Eligibility</h4>
              <ul>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Applicants must demonstrate genuine financial needs through submitted documents.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Applicant must show consistent efforts (65% marks) in academics throughout the year.</span>
                </li>
              </ul>
            </div>

            <div className={styles.infoBlock}>
              <h4>Application Process</h4>
              <ul>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Candidates must fill out the application form below.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Shortlisted candidates will receive a confirmation call.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>Selected candidates are required to visit the campus for a validation interview.</span>
                </li>
              </ul>
            </div>

            <div className={styles.amountBox}>
              <p>Amount: 60% concession in monthly fees for one year (assessed every year).</p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className={styles.formSection}>
          <div className={styles.formHeader}>
            <h2>Scholarship Application Form</h2>
            <p>
              We are passionate about legal education and committed to providing high-quality resources for LLB students and learners from all backgrounds.
            </p>
          </div>

          <div className={styles.formWrapper}>
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  onKeyDown={(e) => { if (e.key === 'Enter') e.preventDefault(); }}
                >
                  <div className={styles.formGrid}>
                    
                    {/* Left Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>First Name *</label>
                        <input 
                          type="text" 
                          name="firstName" 
                          placeholder="First Name" 
                          required 
                          className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`} 
                          value={formData.firstName} 
                          onChange={handleInputChange} 
                        />
                        {errors.firstName && <span className={styles.errorMessage}>{errors.firstName}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Email Address *</label>
                        <input 
                          type="email" 
                          name="email" 
                          placeholder="Email Address" 
                          required 
                          className={`${styles.input} ${errors.email ? styles.inputError : ''}`} 
                          value={formData.email} 
                          onChange={handleInputChange} 
                        />
                        {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Date of Birth *</label>
                        <div className={styles.dateInputWrapper}>
                          <input 
                            type="text" 
                            name="dob" 
                            placeholder="YYYY-MM-DD" 
                            required 
                            className={`${styles.input} ${errors.dob ? styles.inputError : ''}`} 
                            value={formData.dob} 
                            onChange={handleInputChange} 
                          />
                          <button 
                            type="button" 
                            className={styles.calendarBtn}
                            onClick={() => dateInputRef.current?.showPicker()}
                            title="Open Calendar"
                          >
                            <Calendar size={20} />
                          </button>
                          <input 
                            ref={dateInputRef}
                            type="date" 
                            className={styles.hiddenDateInput}
                            onChange={(e) => {
                              setFormData(prev => ({ ...prev, dob: e.target.value }));
                              if (errors.dob) {
                                setErrors(prev => {
                                  const newErrors = { ...prev };
                                  delete newErrors.dob;
                                  return newErrors;
                                });
                              }
                            }}
                            max={new Date().toISOString().split('T')[0]}
                          />
                        </div>
                        {errors.dob && <span className={styles.errorMessage}>{errors.dob}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Country *</label>
                        <input 
                          type="text" 
                          name="country" 
                          placeholder="Country" 
                          required 
                          className={`${styles.input} ${errors.country ? styles.inputError : ''}`} 
                          value={formData.country} 
                          onChange={handleInputChange} 
                        />
                        {errors.country && <span className={styles.errorMessage}>{errors.country}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Current University *</label>
                        <input 
                          type="text" 
                          name="currentUniversity" 
                          placeholder="Current University" 
                          required 
                          className={`${styles.input} ${errors.currentUniversity ? styles.inputError : ''}`} 
                          value={formData.currentUniversity} 
                          onChange={handleInputChange} 
                        />
                        {errors.currentUniversity && <span className={styles.errorMessage}>{errors.currentUniversity}</span>}
                      </div>
                    </div>

                    {/* Right Column */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Last Name *</label>
                        <input 
                          type="text" 
                          name="lastName" 
                          placeholder="Last Name" 
                          required 
                          className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`} 
                          value={formData.lastName} 
                          onChange={handleInputChange} 
                        />
                        {errors.lastName && <span className={styles.errorMessage}>{errors.lastName}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Phone *</label>
                        <input 
                          type="tel" 
                          name="phone" 
                          placeholder="Phone" 
                          required 
                          className={`${styles.input} ${errors.phone ? styles.inputError : ''}`} 
                          value={formData.phone} 
                          onChange={handleInputChange} 
                        />
                        {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Gender *</label>
                        <select 
                          name="gender" 
                          required 
                          className={`${styles.select} ${errors.gender ? styles.inputError : ''}`} 
                          value={formData.gender} 
                          onChange={handleInputChange}
                        >
                          <option value="">Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </select>
                        {errors.gender && <span className={styles.errorMessage}>{errors.gender}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Citizenship *</label>
                        <input 
                          type="text" 
                          name="citizenship" 
                          placeholder="Citizenship" 
                          required 
                          className={`${styles.input} ${errors.citizenship ? styles.inputError : ''}`} 
                          value={formData.citizenship} 
                          onChange={handleInputChange} 
                        />
                        {errors.citizenship && <span className={styles.errorMessage}>{errors.citizenship}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label}>Current GPA/CGPA *</label>
                        <input 
                          type="text" 
                          name="currentGpa" 
                          placeholder="Current GPA/CGPA" 
                          required 
                          className={`${styles.input} ${errors.currentGpa ? styles.inputError : ''}`} 
                          value={formData.currentGpa} 
                          onChange={handleInputChange} 
                        />
                        {errors.currentGpa && <span className={styles.errorMessage}>{errors.currentGpa}</span>}
                      </div>
                    </div>

                  </div>

                  {/* Passport Photo Upload */}
                  <div style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
                    <label className={styles.label}>Passport Size Photo *</label>
                    <div 
                      className={styles.photoUploadBox}
                      onClick={() => photoInputRef.current?.click()}
                      style={{ cursor: 'pointer' }}
                    >
                      <input 
                        ref={photoInputRef}
                        type="file" 
                        accept="image/*" 
                        onChange={handlePhotoChange}
                        style={{ display: 'none' }}
                      />
                      {photoFile ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <CheckCircle2 size={22} style={{ color: 'var(--secondary)' }} />
                          <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{photoFile.name}</span>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '20px 0' }}>
                          <Upload size={28} style={{ color: 'var(--secondary)' }} />
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Click to upload your passport size photo</span>
                        </div>
                      )}
                    </div>
                    {errors.picture && <span className={styles.errorMessage}>{errors.picture}</span>}
                  </div>

                  <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                    {isSubmitting ? (
                      <><Loader2 className={styles.spin} size={20} /> Applying...</>
                    ) : (
                      <>Apply Now <ArrowRight size={20} /></>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  className={styles.successState}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className={styles.successIconWrapper}>
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className={styles.successTitle}>Application Received!</h3>
                  <p className={styles.successMessage}>
                    Thank you for applying for a scholarship at Abbott Law College mansehra. Your application details have been submitted successfully. Our administration will contact you soon.
                  </p>
                  <Link href="/" className={styles.homeBtn}>Return to Home</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Direct Inquiry Box */}
        <div className={styles.noticeBox}>
          <Info size={28} />
          <p>
            For further details regarding scholarships offered by Abbott Law College, please reach out to the administration via phone, where you will receive detailed assistance and answers to a wide range of queries you may have.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ScholarshipsContent;
