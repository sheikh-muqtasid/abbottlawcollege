'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Clock, CreditCard, CheckCircle2, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import styles from './FeeAndDates.module.css';

const admissionSchedule = [
  { event: 'Admissions Open & Online Forms Available', date: 'May 01, 2026', status: 'Active' },
  { event: 'Last Date for Online Application Submission', date: 'August 25, 2026', status: 'Upcoming' },
  { event: 'Document Verification & Scrutiny of Credentials', date: 'August 28 - 31, 2026', status: 'Upcoming' },
  { event: 'Display of First Official Merit List', date: 'September 05, 2026', status: 'Upcoming' },
  { event: 'Last Date for Admission Fee Deposit (1st Merit)', date: 'September 12, 2026', status: 'Upcoming' },
  { event: 'Display of Second Merit List (if seats vacant)', date: 'September 15, 2026', status: 'Upcoming' },
  { event: 'Orientation Ceremony & Commencement of Classes', date: 'October 01, 2026', status: 'Upcoming' }
];

export default function FeeAndDates() {
  return (
    <section className={styles.sectionWrapper}>
      <div className="container">
        {/* Admission Dates Timeline */}
        <div className={styles.scheduleBlock}>
          <div className={styles.header}>
            <span className={styles.tagline}>OFFICIAL SCHEDULE</span>
            <h2>Admissions Calendar (Session 2026-2027)</h2>
            <p className={styles.subtitle}>
              Important institutional deadlines and milestones for applicants seeking enrollment in the 5-Year LLB.
            </p>
          </div>

          <div className={styles.timelineTableWrapper}>
            <table className={styles.scheduleTable}>
              <thead>
                <tr>
                  <th>Admission Milestone</th>
                  <th>Key Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {admissionSchedule.map((item, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className={styles.eventTitle}>
                        <Calendar size={18} className={styles.eventIcon} />
                        <span>{item.event}</span>
                      </div>
                    </td>
                    <td className={styles.dateCell}>{item.date}</td>
                    <td>
                      <span className={item.status === 'Active' ? styles.activeBadge : styles.upcomingBadge}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fee Structure Breakdown */}
        <div className={styles.feeBlock}>
          <div className={styles.header}>
            <span className={styles.tagline}>FINANCIAL TRANSPARENCY</span>
            <h2>Fee Structure & Payment Schedule</h2>
            <p className={styles.subtitle}>
              Clear, transparent tuition and institutional charges in accordance with university affiliation norms.
            </p>
          </div>

          <div className={styles.feeGrid}>
            <div className={styles.feeCard}>
              <div className={styles.feeCardHeader}>
                <CreditCard size={28} />
                <h3>Admission & One-Time Dues</h3>
                <span className={styles.frequency}>Payable at Initial Enrollment</span>
              </div>
              <ul className={styles.feeList}>
                <li>
                  <span>Admission Processing & Registration Fee</span>
                  <strong>PKR 25,000</strong>
                </li>
                <li>
                  <span>Hazara University Registration Fee</span>
                  <strong>PKR 6,000</strong>
                </li>
                <li>
                  <span>Library & Digital Research Subscription (Annual)</span>
                  <strong>PKR 5,000</strong>
                </li>
                <li>
                  <span>College Security Deposit (Refundable)</span>
                  <strong>PKR 5,000</strong>
                </li>
              </ul>
            </div>

            <div className={styles.feeCard}>
              <div className={styles.feeCardHeader}>
                <FileText size={28} />
                <h3>Per-Semester Tuition & Dues</h3>
                <span className={styles.frequency}>Payable Semester-Wise (10 Semesters)</span>
              </div>
              <ul className={styles.feeList}>
                <li>
                  <span>Regular Tuition Fee (Per Semester)</span>
                  <strong>PKR 65,000</strong>
                </li>
                <li>
                  <span>Moot Court & Clinical Advocacy Training</span>
                  <strong>PKR 3,500</strong>
                </li>
                <li>
                  <span>Examination & Gazette Fee (Hazara University)</span>
                  <strong>As notified by Univ.</strong>
                </li>
                <li>
                  <span>Student Co-Curricular & Sports Fund</span>
                  <strong>PKR 2,000</strong>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.feeNotes}>
            <div className={styles.noteItem}>
              <CheckCircle2 size={20} className={styles.noteIcon} />
              <div>
                <h4>Installment Facilities</h4>
                <p>Tuition fees can be bifurcated into two manageable installments per semester upon request to the finance branch.</p>
              </div>
            </div>
            <div className={styles.noteItem}>
              <CheckCircle2 size={20} className={styles.noteIcon} />
              <div>
                <h4>Scholarships & Concessions</h4>
                <p>High achievers (80%+ in Intermediate) receive up to 50% tuition waiver. Sibling kinship discounts are also active.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
