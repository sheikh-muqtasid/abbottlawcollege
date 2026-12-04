'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, UserCheck, BookOpen, Shield, Award } from 'lucide-react';
import styles from './FacultyGrid.module.css';

interface ExecutiveLeader {
  id: string;
  name: string;
  image: string;
  imagePosition: string;
  role: string;
  qualification: string;
  dept: 'Leadership';
}

interface FacultyMember {
  id: number;
  name: string;
  title: string;
  dept: 'Leadership' | 'Faculty Members' | 'Administration' | 'Support Staff';
  email: string;
  specialization?: string;
  qualification: string;
  education?: string;
  experience?: string;
  bio?: string;
  image?: string;
}

const executiveLeaders: ExecutiveLeader[] = [
  {
    id: 'chief-executive',
    name: 'Adv. Afaq Saleem',
    role: 'Chief Executive',
    image: '/afaq_saleem.jpeg',
    imagePosition: 'center 48%',
    qualification: 'Advocate High Court',
    dept: 'Leadership'
  },
  {
    id: 'managing-director',
    name: 'Adv. Zarak Ahmed Khan',
    role: 'Managing Director',
    image: '/MD.jpeg',
    imagePosition: 'center 28%',
    qualification: 'Advocate High Court',
    dept: 'Leadership'
  },
  {
    id: 'executive-director',
    name: 'Barrister Osama Bin Yousaf',
    role: 'Executive Director',
    image: '/executivedirector.jpeg',
    imagePosition: 'center 28%',
    qualification: 'Barrister-at-Law',
    dept: 'Leadership'
  }
];

const facultyMembersData: FacultyMember[] = [
  {
    id: 13,
    name: 'Mam Nabila Rauf',
    title: 'Principal & Senior Legal Scholar',
    dept: 'Leadership',
    email: 'principal@alcmansehra.edu.pk',
    qualification: 'Principal & Legal Scholar',
    education: 'LL.B., LL.M. (Constitutional Law)',
    experience: '18+ Years in Academic Administration & Teaching',
    bio: 'Oversees college academic governance, adherence to Pakistan Bar Council standards, faculty development, and institutional curricula.',
    image: '/faculty/nabila rauf principal.jpeg'
  },
  {
    id: 4,
    name: 'Mam Noshaba Naseem',
    title: 'Vice Principal & Controller of Examination',
    dept: 'Leadership',
    email: 'viceprincipal@alcmansehra.edu.pk',
    qualification: 'Vice Principal',
    education: 'M.A., LL.B.',
    experience: '15+ Years in Examination & Academic Administration',
    bio: 'Directs semester examination coordination with Hazara University, student records, academic integrity, and disciplinary administration.',
    image: '/faculty/noshaba naseem.jpeg'
  },
  {
    id: 5,
    name: 'Adv. Ishtiaq Khan',
    title: 'Senior Lecturer in Criminal Law',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Advocate High Court',
    education: 'LL.B., Advocate High Court',
    experience: '12+ Years in Criminal Litigation & Trial Practice',
    specialization: 'Criminal Procedure Code (CrPC) & Pakistan Penal Code',
    bio: 'Specialist in trial advocacy, cross-examination, and appellate bail practice. Mentors students in simulated criminal courtroom trials.',
    image: '/faculty/ishtiaq khan.jpeg'
  },
  {
    id: 6,
    name: 'Adv. Syed Masroor Hussain Shah',
    title: 'Lecturer in Civil & Administrative Law',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Advocate High Court',
    education: 'LL.B., LL.M., Advocate High Court',
    experience: '10+ Years in Civil Practice & Legal Systems',
    specialization: 'Civil Procedure Code (CPC), Administrative Law & Legal Systems',
    bio: 'Teaches civil litigation procedure, statutory interpretation, and administrative remedies under the Constitution of Pakistan.',
    image: '/faculty/syed mansoor hussain.jpeg'
  },
  {
    id: 7,
    name: 'Mam Talhat Noreen',
    title: 'Lecturer in Jurisprudence',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Lecturer in Law',
    education: 'LL.B., LL.M.',
    experience: '7+ Years in Legal Academia',
    specialization: 'Jurisprudence & Legal Philosophy',
    bio: 'Instructs undergraduate scholars on analytical jurisprudence, natural law doctrines, legal positivism, and legal reasoning.',
    image: '/faculty/talat noureen.jpeg'
  },
  {
    id: 8,
    name: 'Adv. Faizan Ahmed',
    title: 'Lecturer in Islamic Jurisprudence',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Advocate High Court',
    education: 'LL.B., Advocate High Court',
    experience: '8+ Years in Family & Personal Law Litigation',
    specialization: 'Islamic Jurisprudence & Muslim Personal Law',
    bio: 'Expertise in Islamic principles of governance, family laws ordinance, succession, and comparative religious legal history.',
    image: '/faculty/Faizan Ahmed.jpeg'
  },
  {
    id: 9,
    name: 'Adv. Ghulam Muhammad Tanoli',
    title: 'Lecturer in Minor Acts & Procedure',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Advocate High Court',
    education: 'LL.B., Advocate High Court',
    experience: '14+ Years in Trial Advocacy',
    specialization: 'Minor Acts, Specific Relief Act & Injunctions',
    bio: 'Conducts practical drafting seminars focusing on legal notices, interlocutory applications, and trial chamber procedures.',
    image: '/faculty/ghulam muhammad.jpeg'
  },
  {
    id: 10,
    name: 'Adv. Arif Amin',
    title: 'Lecturer in Civil Tort & Advocacy',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Advocate High Court',
    education: 'LL.B., Advocate High Court',
    experience: '9+ Years in Active Bar Practice',
    specialization: 'Law of Torts & Consumer Protection',
    bio: 'Teaches civil wrong liabilities, negligence, statutory damages, and professional courtroom demeanor.',
    image: '/faculty/arif amin.jpeg'
  },
  {
    id: 11,
    name: 'Mam Tabinda Umer',
    title: 'Lecturer in International & Property Law',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Lecturer in Law',
    education: 'LL.B., LL.M.',
    experience: '6+ Years in Academic Research',
    specialization: 'Public International Law & Interpretation of Statutes',
    bio: 'Guides law students on international conventions, United Nations covenants, and canons of statutory construction.',
    image: '/faculty/tabinda.jpeg'
  },
  {
    id: 19,
    name: 'Malik Iatazaz Altaf',
    title: 'Lecturer in Legal Informatics & AI',
    dept: 'Faculty Members',
    email: 'faculty@alcmansehra.edu.pk',
    qualification: 'Lecturer in AI',
    education: 'BS Computer Science & Legal Technology',
    experience: '5+ Years in Digital Technologies & Computing',
    specialization: 'Artificial Intelligence, Cyber Law & Legal Research Databases',
    bio: 'Trains law students on automated legal research, cyber jurisdiction, digital forensic evidence, and online case law databases.',
    image: '/faculty/iatazaz.png'
  },
  {
    id: 16,
    name: 'Ahmad Diyar Khan',
    title: 'Admissions Officer & Registrar',
    dept: 'Administration',
    email: 'admissions@alcmansehra.edu.pk',
    qualification: 'Admission Officer',
    education: 'Bachelor of Business Administration',
    experience: '7+ Years in Admissions Counseling',
    bio: 'Directs student enrollment scrutiny, HEC LAT verification, university registrations, and prospective candidate guidance.',
    image: '/faculty/Ahmad Diyar.png'
  },
  {
    id: 17,
    name: 'Abdul Moiz',
    title: 'Accountant',
    dept: 'Administration',
    email: 'info@alcmansehra.edu.pk',
    qualification: 'Accountant',
    image: '/faculty/WhatsApp Image 2026-08-11 at 5.10.06 PM.jpeg'
  },
  {
    id: 18,
    name: 'Jamal Rafique',
    title: 'Librarian',
    dept: 'Administration',
    email: 'info@alcmansehra.edu.pk',
    qualification: 'Librarian',
    image: '/faculty/image.png'
  },
  {
    id: 15,
    name: 'Mubashir Khan',
    title: 'Lab Attendant',
    dept: 'Administration',
    email: 'info@alcmansehra.edu.pk',
    qualification: 'Lab Attendant',
    image: '/faculty/mubashir khan.png'
  },
  {
    id: 14,
    name: 'Rashid Khan',
    title: 'Guard',
    dept: 'Support Staff',
    email: 'info@alcmansehra.edu.pk',
    qualification: 'Campus Security',
    image: '/faculty/gaurd.png'
  }
];

const FacultyGrid = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDept, setActiveDept] = useState('All');

  const departments = ['All', 'Leadership', 'Faculty Members', 'Administration', 'Support Staff'];

  // Filter executive leaders (belong to Leadership dept)
  const filteredLeaders = executiveLeaders.filter(leader => {
    const matchesSearch =
      leader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leader.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leader.qualification.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = activeDept === 'All' || activeDept === 'Leadership';
    return matchesSearch && matchesDept;
  });

  // Filter general faculty members
  const filteredFaculty = facultyMembersData.filter(member => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (member.specialization && member.specialization.toLowerCase().includes(searchTerm.toLowerCase())) ||
      member.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = activeDept === 'All' || member.dept === activeDept;
    return matchesSearch && matchesDept;
  });

  const hasAnyResults = filteredLeaders.length > 0 || filteredFaculty.length > 0;

  return (
    <section className="section">
      <div className="container">
        {/* Header Intro */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge-pill">MANSEHRA FACULTY</span>
          <h2 style={{ fontSize: '2.5rem', marginTop: '10px', color: 'var(--primary)' }}>Academic Leadership & Staff</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '10px auto 0' }}>
            Meet our dedicated team of legal scholars, seasoned practitioners, and administrative professionals at Abbott Law College Mansehra.
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filterBar}>
          <div className={styles.searchBox}>
            <Search size={20} />
            <input
              type="text"
              placeholder="Search faculty by title, role or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className={styles.deptFilters}>
            {departments.map(dept => (
              <button
                key={dept}
                className={`${styles.deptBtn} ${activeDept === dept ? styles.active : ''}`}
                onClick={() => setActiveDept(dept)}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* 1. Executive Leadership Cards */}
        {filteredLeaders.length > 0 && (
          <div className={styles.leadershipWrapper}>
            {activeDept === 'All' && (
              <h3 className={styles.sectionSubtitle}>Executive Leadership</h3>
            )}
            <div className={styles.leadersGrid}>
              {filteredLeaders.map((leader, index) => (
                <motion.div
                  key={leader.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className={styles.leaderCard}
                >
                  {/* Image Container */}
                  <div className={styles.leaderImageContainer}>
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 768px) 33vw, 33vw"
                      className={styles.leaderImage}
                      style={{ objectPosition: leader.imagePosition }}
                      priority={index === 0}
                    />
                    <div className={styles.leaderImageOverlay} />
                  </div>

                  {/* Card Body */}
                  <div className={styles.leaderCardBody}>
                    <h3 className={styles.leaderName}>{leader.name}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 2. Standard Faculty & Staff Grid */}
        {filteredFaculty.length > 0 && (
          <div className={styles.facultySectionWrapper}>
            {activeDept === 'All' && filteredLeaders.length > 0 && (
              <h3 className={styles.sectionSubtitle}>Faculty & Administrative Staff</h3>
            )}
            <div className={styles.grid}>
              {filteredFaculty.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  viewport={{ once: true }}
                  className={styles.card}
                >
                  <div className={styles.imageWrapper}>
                    {member.image ? (
                      <Image src={member.image} alt={member.name} fill className={styles.image} />
                    ) : (
                      <div className={styles.avatarPlaceholder}>
                        {member.dept === 'Leadership' ? (
                          <Award size={64} className={styles.avatarIcon} />
                        ) : member.dept === 'Faculty Members' ? (
                          <BookOpen size={64} className={styles.avatarIcon} />
                        ) : member.dept === 'Administration' ? (
                          <UserCheck size={64} className={styles.avatarIcon} />
                        ) : (
                          <Shield size={64} className={styles.avatarIcon} />
                        )}
                      </div>
                    )}
                  </div>
                  <div className={styles.info}>
                    <span className={styles.dept}>{member.dept}</span>
                    <h3>{member.name}</h3>
                    <p className={styles.title}>{member.title}</p>
                    {member.education && (
                      <p className={styles.education}>{member.education}</p>
                    )}
                    {member.experience && (
                      <p className={styles.experience}>{member.experience}</p>
                    )}
                    {member.specialization && (
                      <div className={styles.specialization}>
                        <strong>Specialization:</strong>
                        <p>{member.specialization}</p>
                      </div>
                    )}
                    {member.bio && (
                      <p className={styles.bioText}>{member.bio}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!hasAnyResults && (
          <div className={styles.emptyState}>
            <h3>No faculty members found</h3>
            <p>Try adjusting your search query or department filter.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FacultyGrid;
