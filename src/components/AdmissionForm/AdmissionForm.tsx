'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  BookOpen, 
  FileText, 
  Upload, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Calendar
} from 'lucide-react';
import Link from 'next/link';
import * as Yup from 'yup';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import styles from './AdmissionForm.module.css';

const steps = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Guardian Info', icon: FileText },
  { id: 3, title: 'Academic Record', icon: BookOpen },
  { id: 4, title: 'Documents', icon: Upload },
];

const cnicRegex = /^[0-9]{5}-[0-9]{7}-[0-9]{1}$/;
const phoneRegex = /^((\+92)|(0092))-{0,1}\d{3}-{0,1}\d{7}$|^\d{11}$|^\d{4}-\d{7}$/;
const nameRegex = /^[a-zA-Z\s]+$/;

const validationSchemas = [
  // Step 1 Schema
  Yup.object().shape({
    applicantName: Yup.string()
      .required('Applicant name is required')
      .min(3, 'Name too short')
      .matches(nameRegex, 'Name must contain only alphabets'),
    fatherName: Yup.string()
      .required("Father's name is required")
      .matches(nameRegex, 'Name must contain only alphabets'),
    dob: Yup.date().required('Date of birth is required').max(new Date(), 'Date cannot be in the future'),
    gender: Yup.string().required('Gender is required'),
    cnic: Yup.string().required('CNIC is required').matches(cnicRegex, 'CNIC format: 00000-0000000-0'),
    phone: Yup.string().required('Phone number is required').test('isValidPhone', 'Invalid phone number format', (value) => {
      return value ? isValidPhoneNumber(value) : false;
    }),
    email: Yup.string().required('Email is required').email('Invalid email format'),
    nationality: Yup.string()
      .required('Nationality is required')
      .matches(nameRegex, 'Nationality must contain only alphabets'),
    permanentAddress: Yup.string().required('Permanent address is required'),
  }),
  // Step 2 Schema
  Yup.object().shape({
    guardianName: Yup.string()
      .required('Guardian name is required')
      .matches(nameRegex, 'Name must contain only alphabets'),
    guardianCnic: Yup.string().required('Guardian CNIC is required').matches(cnicRegex, 'CNIC format: 00000-0000000-0'),
    guardianProfession: Yup.string().required('Guardian profession is required'),
    guardianPhone: Yup.string().required('Guardian phone is required').test('isValidPhone', 'Invalid phone number format', (value) => {
      return value ? isValidPhoneNumber(value) : false;
    }),
  }),
  // Step 3 Schema
  Yup.object().shape({
    matricRoll: Yup.string().required('Matric Roll No is required'),
    matricYear: Yup.string().required('Matric Year is required'),
    matricBoard: Yup.string().required('Matric Board is required'),
    matricMarks: Yup.string().required('Matric Marks are required'),
    interRoll: Yup.string().required('Intermediate Roll No is required'),
    interYear: Yup.string().required('Intermediate Year is required'),
    interBoard: Yup.string().required('Intermediate Board is required'),
    interMarks: Yup.string().required('Intermediate Marks are required'),
    latYear: Yup.string().required('LAT Test Year is required'),
    latMarks: Yup.string().required('LAT Marks are required'),
  }),
];

const AdmissionForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Info
    applicantName: '',
    fatherName: '',
    dob: '',
    gender: '',
    cnic: '',
    religion: 'Islam',
    nationality: 'Pakistani',
    phone: '',
    email: '',
    permanentAddress: '',
    mailingAddress: '',
    
    // Guardian Info
    guardianName: '',
    guardianCnic: '',
    guardianProfession: '',
    guardianPhone: '',
    
    // Academic - Matric
    matricRoll: '',
    matricYear: '',
    matricBoard: '',
    matricMarks: '',
    // Academic - Inter
    interRoll: '',
    interYear: '',
    interBoard: '',
    interMarks: '',
    // Academic - LAT
    latYear: '',
    latMarks: '',
  });

  const dateInputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    cnicCopy: null,
    matricDmc: null,
    interDmc: null,
    latResult: null,
    picture: null,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFiles(prev => ({ ...prev, [fieldName]: file }));
      // Clear error
      if (errors[fieldName]) {
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors[fieldName];
          return newErrors;
        });
      }
    }
  };

  const validateStep = async (step: number) => {
    try {
      if (step < 4) {
        await validationSchemas[step - 1].validate(formData, { abortEarly: false });
      } else {
        // Manual validation for files
        const missingFiles = [];
        if (!files.picture) missingFiles.push('picture');
        if (!files.cnicCopy) missingFiles.push('cnicCopy');
        if (!files.matricDmc) missingFiles.push('matricDmc');
        if (!files.interDmc) missingFiles.push('interDmc');
        if (!files.latResult) missingFiles.push('latResult');

        if (missingFiles.length > 0) {
          const newErrors: any = {};
          missingFiles.forEach(f => {
            newErrors[f] = 'This document is mandatory';
          });
          setErrors(newErrors);
          return false;
        }
      }
      setErrors({});
      return true;
    } catch (err: any) {
      if (err instanceof Yup.ValidationError) {
        const newErrors: any = {};
        err.inner.forEach((e: any) => {
          if (e.path) newErrors[e.path] = e.message;
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const nextStep = async (e: React.MouseEvent) => {
    e.preventDefault();
    const isValid = await validateStep(currentStep);
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation before actual submission
    const isValid = await validateStep(steps.length);
    if (!isValid) {
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = new FormData();
      
      // Append text fields
      Object.entries(formData).forEach(([key, value]) => {
        submitData.append(key, value);
      });

      // Append files
      Object.entries(files).forEach(([key, file]) => {
        if (file) {
          submitData.append(key, file);
        }
      });

      const response = await fetch('/api/apply', {
        method: 'POST',
        body: submitData,
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit application. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className={styles.container}>
        <motion.div 
          className={styles.successState}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className={styles.successIconWrapper}>
            <CheckCircle2 size={48} />
          </div>
          <h2 className={styles.successTitle}>Application Submitted!</h2>
          <p className={styles.successMessage}>
            Thank you for applying to Abbott Law College mansehra. Your application has been received and sent to the administration. We will contact you soon after reviewing your details.
          </p>
          <Link href="/" className={styles.homeBtn}>Return to Home</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Admission Application</h1>
        <p className={styles.subtitle}>Fill out the form below to start your legal journey with us.</p>
      </header>

      {/* Progress Bar */}
      <div className={styles.progressContainer}>
        <div className={styles.progressBar}>
          <div 
            className={styles.progress} 
            style={{ width: `${(currentStep / steps.length) * 100}%` }}
          />
        </div>
        <div className={styles.steps}>
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div 
                key={step.id} 
                className={`${styles.step} ${currentStep >= step.id ? styles.stepActive : ''}`}
              >
                <span className={styles.stepTitle}>{step.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} onKeyDown={(e) => { if (e.key === 'Enter') e.preventDefault(); }}>
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div 
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className={styles.formSection}
            >
              <h3 className={styles.sectionTitle}>Personal Information</h3>
              <div className={styles.grid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Applicant Name *</label>
                  <input type="text" name="applicantName" required className={`${styles.input} ${errors.applicantName ? styles.inputError : ''}`} value={formData.applicantName} onChange={handleInputChange} />
                  {errors.applicantName && <span className={styles.errorMessage}>{errors.applicantName}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Father's Name *</label>
                  <input type="text" name="fatherName" required className={`${styles.input} ${errors.fatherName ? styles.inputError : ''}`} value={formData.fatherName} onChange={handleInputChange} />
                  {errors.fatherName && <span className={styles.errorMessage}>{errors.fatherName}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>CNIC / B-Form No *</label>
                  <input type="text" name="cnic" placeholder="00000-0000000-0" required className={`${styles.input} ${errors.cnic ? styles.inputError : ''}`} value={formData.cnic} onChange={handleInputChange} />
                  {errors.cnic && <span className={styles.errorMessage}>{errors.cnic}</span>}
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
                  <label className={styles.label}>Gender *</label>
                  <select name="gender" required className={`${styles.select} ${errors.gender ? styles.inputError : ''}`} value={formData.gender} onChange={handleInputChange}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  {errors.gender && <span className={styles.errorMessage}>{errors.gender}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone No *</label>
                  <PhoneInput 
                    defaultCountry="PK" 
                    placeholder="Enter phone number" 
                    value={formData.phone} 
                    onChange={(value) => {
                      setFormData(prev => ({ ...prev, phone: value || '' }));
                      if (errors.phone) {
                        setErrors(prev => {
                          const newErrors = { ...prev };
                          delete newErrors.phone;
                          return newErrors;
                        });
                      }
                    }} 
                    className={`${styles.phoneInputContainer} ${errors.phone ? styles.inputError : ''}`} 
                  />
                  {errors.phone && <span className={styles.errorMessage}>{errors.phone}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address *</label>
                  <input type="email" name="email" required className={`${styles.input} ${errors.email ? styles.inputError : ''}`} value={formData.email} onChange={handleInputChange} />
                  {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Nationality</label>
                  <input type="text" name="nationality" className={`${styles.input} ${errors.nationality ? styles.inputError : ''}`} value={formData.nationality} onChange={handleInputChange} />
                  {errors.nationality && <span className={styles.errorMessage}>{errors.nationality}</span>}
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Permanent Address *</label>
                <textarea name="permanentAddress" required className={`${styles.textarea} ${errors.permanentAddress ? styles.inputError : ''}`} value={formData.permanentAddress} onChange={handleInputChange}></textarea>
                {errors.permanentAddress && <span className={styles.errorMessage}>{errors.permanentAddress}</span>}
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div 
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className={styles.formSection}
            >
              <h3 className={styles.sectionTitle}>Guardian Information</h3>
              <div className={styles.grid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Guardian Name *</label>
                  <input type="text" name="guardianName" required className={`${styles.input} ${errors.guardianName ? styles.inputError : ''}`} value={formData.guardianName} onChange={handleInputChange} />
                  {errors.guardianName && <span className={styles.errorMessage}>{errors.guardianName}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Guardian CNIC *</label>
                  <input type="text" name="guardianCnic" required className={`${styles.input} ${errors.guardianCnic ? styles.inputError : ''}`} value={formData.guardianCnic} onChange={handleInputChange} />
                  {errors.guardianCnic && <span className={styles.errorMessage}>{errors.guardianCnic}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Guardian Profession</label>
                  <input type="text" name="guardianProfession" className={`${styles.input} ${errors.guardianProfession ? styles.inputError : ''}`} value={formData.guardianProfession} onChange={handleInputChange} />
                  {errors.guardianProfession && <span className={styles.errorMessage}>{errors.guardianProfession}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Guardian Phone *</label>
                  <PhoneInput 
                    defaultCountry="PK" 
                    placeholder="Enter phone number" 
                    value={formData.guardianPhone} 
                    onChange={(value) => {
                      setFormData(prev => ({ ...prev, guardianPhone: value || '' }));
                      if (errors.guardianPhone) {
                        setErrors(prev => {
                          const newErrors = { ...prev };
                          delete newErrors.guardianPhone;
                          return newErrors;
                        });
                      }
                    }} 
                    className={`${styles.phoneInputContainer} ${errors.guardianPhone ? styles.inputError : ''}`} 
                  />
                  {errors.guardianPhone && <span className={styles.errorMessage}>{errors.guardianPhone}</span>}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div 
              key="step3"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className={styles.formSection}
            >
              <h3 className={styles.sectionTitle}>Academic Records</h3>
              
              <div className={styles.academicBox}>
                <h4 className={styles.subTitle}>Matric / O-Level</h4>
                <div className={styles.grid}>
                  <input type="text" name="matricRoll" placeholder="Roll No *" required className={`${styles.input} ${errors.matricRoll ? styles.inputError : ''}`} value={formData.matricRoll} onChange={handleInputChange} />
                  <input type="text" name="matricYear" placeholder="Passing Year *" required className={`${styles.input} ${errors.matricYear ? styles.inputError : ''}`} value={formData.matricYear} onChange={handleInputChange} />
                  <input type="text" name="matricBoard" placeholder="Board *" required className={`${styles.input} ${errors.matricBoard ? styles.inputError : ''}`} value={formData.matricBoard} onChange={handleInputChange} />
                  <input type="text" name="matricMarks" placeholder="Obtained Marks *" required className={`${styles.input} ${errors.matricMarks ? styles.inputError : ''}`} value={formData.matricMarks} onChange={handleInputChange} />
                </div>
              </div>

              <div className={styles.academicBox}>
                <h4 className={styles.subTitle}>Intermediate / A-Level</h4>
                <div className={styles.grid}>
                  <input type="text" name="interRoll" placeholder="Roll No *" required className={`${styles.input} ${errors.interRoll ? styles.inputError : ''}`} value={formData.interRoll} onChange={handleInputChange} />
                  <input type="text" name="interYear" placeholder="Passing Year *" required className={`${styles.input} ${errors.interYear ? styles.inputError : ''}`} value={formData.interYear} onChange={handleInputChange} />
                  <input type="text" name="interBoard" placeholder="Board *" required className={`${styles.input} ${errors.interBoard ? styles.inputError : ''}`} value={formData.interBoard} onChange={handleInputChange} />
                  <input type="text" name="interMarks" placeholder="Obtained Marks *" required className={`${styles.input} ${errors.interMarks ? styles.inputError : ''}`} value={formData.interMarks} onChange={handleInputChange} />
                </div>
              </div>

              <div className={styles.academicBox}>
                <h4 className={styles.subTitle}>LAT (Law Admission Test)</h4>
                <div className={styles.grid}>
                  <input type="text" name="latYear" placeholder="Test Year *" required className={`${styles.input} ${errors.latYear ? styles.inputError : ''}`} value={formData.latYear} onChange={handleInputChange} />
                  <input type="text" name="latMarks" placeholder="LAT Marks *" required className={`${styles.input} ${errors.latMarks ? styles.inputError : ''}`} value={formData.latMarks} onChange={handleInputChange} />
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div 
              key="step4"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className={styles.formSection}
            >
              <h3 className={styles.sectionTitle}>Document Uploads</h3>
              <p className={styles.infoText}>All documents are mandatory. Please upload clear copies.</p>
              
              <div className={styles.grid}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Passport Size Picture *</label>
                  <div className={`${styles.fileInputWrapper} ${errors.picture ? styles.inputError : ''}`}>
                    <input type="file" required className={styles.fileInput} onChange={(e) => handleFileChange(e, 'picture')} accept="image/*" />
                    <div className={styles.fileInfo}>
                      <Upload className={styles.fileIcon} size={24} />
                      <span>{files.picture ? files.picture.name : 'Upload Picture'}</span>
                    </div>
                  </div>
                  {errors.picture && <span className={styles.errorMessage}>{errors.picture}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>CNIC / B-Form Copy *</label>
                  <div className={`${styles.fileInputWrapper} ${errors.cnicCopy ? styles.inputError : ''}`}>
                    <input type="file" required className={styles.fileInput} onChange={(e) => handleFileChange(e, 'cnicCopy')} accept=".pdf,image/*" />
                    <div className={styles.fileInfo}>
                      <Upload className={styles.fileIcon} size={24} />
                      <span>{files.cnicCopy ? files.cnicCopy.name : 'Upload CNIC'}</span>
                    </div>
                  </div>
                  {errors.cnicCopy && <span className={styles.errorMessage}>{errors.cnicCopy}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Matric DMC *</label>
                  <div className={`${styles.fileInputWrapper} ${errors.matricDmc ? styles.inputError : ''}`}>
                    <input type="file" required className={styles.fileInput} onChange={(e) => handleFileChange(e, 'matricDmc')} accept=".pdf,image/*" />
                    <div className={styles.fileInfo}>
                      <Upload className={styles.fileIcon} size={24} />
                      <span>{files.matricDmc ? files.matricDmc.name : 'Upload DMC'}</span>
                    </div>
                  </div>
                  {errors.matricDmc && <span className={styles.errorMessage}>{errors.matricDmc}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Intermediate DMC *</label>
                  <div className={`${styles.fileInputWrapper} ${errors.interDmc ? styles.inputError : ''}`}>
                    <input type="file" required className={styles.fileInput} onChange={(e) => handleFileChange(e, 'interDmc')} accept=".pdf,image/*" />
                    <div className={styles.fileInfo}>
                      <Upload className={styles.fileIcon} size={24} />
                      <span>{files.interDmc ? files.interDmc.name : 'Upload DMC'}</span>
                    </div>
                  </div>
                  {errors.interDmc && <span className={styles.errorMessage}>{errors.interDmc}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>LAT Result Card *</label>
                  <div className={`${styles.fileInputWrapper} ${errors.latResult ? styles.inputError : ''}`}>
                    <input type="file" required className={styles.fileInput} onChange={(e) => handleFileChange(e, 'latResult')} accept=".pdf,image/*" />
                    <div className={styles.fileInfo}>
                      <Upload className={styles.fileIcon} size={24} />
                      <span>{files.latResult ? files.latResult.name : 'Upload Result'}</span>
                    </div>
                  </div>
                  {errors.latResult && <span className={styles.errorMessage}>{errors.latResult}</span>}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={styles.navigation}>
          {currentStep > 1 && (
            <button type="button" onClick={prevStep} className={styles.backBtn} disabled={isSubmitting}>
              <ChevronLeft size={20} /> Back
            </button>
          )}
          <div style={{ marginLeft: 'auto' }}>
            {currentStep < steps.length ? (
              <button type="button" onClick={nextStep} className={styles.nextBtn}>
                Next <ChevronRight size={20} />
              </button>
            ) : (
              <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? (
                  <><Loader2 className={styles.spin} size={20} /> Submitting...</>
                ) : (
                  <>Submit Application <CheckCircle2 size={20} /></>
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default AdmissionForm;
