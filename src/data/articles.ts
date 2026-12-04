export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    type?: 'note' | 'tip' | 'warning';
    title: string;
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: 'Admissions & Tests' | 'Career Pathways' | 'Academic Curriculum' | 'Student Resources';
  readTime: string;
  publishDate: string;
  author: {
    name: string;
    role: string;
  };
  summary: string;
  tableOfContents: { id: string; title: string }[];
  sections: ArticleSection[];
}

export const articlesData: Article[] = [
  {
    slug: 'what-is-lat',
    title: 'What is LAT? The Complete Guide to the Law Admission Test in Pakistan',
    subtitle: 'Everything prospective law students need to know about HEC’s mandatory entrance exam for the 5-Year LLB degree.',
    category: 'Admissions & Tests',
    readTime: '6 min read',
    publishDate: 'May 12, 2026',
    author: {
      name: 'Faculty of Law Academic Advisory Desk',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'The Law Admission Test (LAT) is a mandatory standardized entrance test conducted by the Higher Education Commission (HEC) of Pakistan under the directives of the Supreme Court and the Pakistan Bar Council. Passing LAT with at least 50% marks is the primary statutory prerequisite for admission into any accredited 5-Year LLB program.',
    tableOfContents: [
      { id: 'introduction', title: '1. What is the Law Admission Test (LAT)?' },
      { id: 'legal-mandate', title: '2. Legal Mandate & Supreme Court Directives' },
      { id: 'eligibility', title: '3. Who is Eligible to Appear in LAT?' },
      { id: 'exam-pattern', title: '4. LAT Test Pattern & Marks Distribution' },
      { id: 'registration', title: '5. How to Register on the HEC ETC Portal' },
      { id: 'validity', title: '6. Validity and Next Steps' }
    ],
    sections: [
      {
        id: 'introduction',
        heading: '1. What is the Law Admission Test (LAT)?',
        paragraphs: [
          'The Law Admission Test, universally known as LAT, is the standardized aptitude test conducted across Pakistan by the Higher Education Commission (HEC) through its Education Testing Council (ETC).',
          'It evaluates an applicant’s foundational literacy, reasoning abilities, language skills, and general awareness prior to embarking upon professional legal education.'
        ]
      },
      {
        id: 'legal-mandate',
        heading: '2. Legal Mandate & Supreme Court Directives',
        paragraphs: [
          'In 2018, the Supreme Court of Pakistan issued a landmark judgment regarding legal education reforms. The apex court mandated that only students who clear the standardized Law Admission Test conducted by HEC are eligible for admission into public and private recognized law colleges.',
          'Under Pakistan Bar Council (PBC) Legal Education Rules, no recognized law institution in Pakistan can enroll a candidate in the 5-Year Bachelor of Laws (LL.B.) program without a verified LAT scorecard achieving at least 50% qualifying marks.'
        ],
        callout: {
          type: 'warning',
          title: 'Mandatory Requirement',
          text: 'Any admission granted without passing the HEC LAT is invalid under PBC regulations, and the student will not be licensed by Provincial Bar Councils upon graduation.'
        }
      },
      {
        id: 'eligibility',
        heading: '3. Who is Eligible to Appear in LAT?',
        paragraphs: [
          'The test is designed for candidates who have completed or are awaiting results for higher secondary education:',
          'Candidates who have passed Higher Secondary School Certificate (HSSC / Intermediate in FA, FSc, I.Com, ICS) or equivalent A-Levels with at least 45% or 50% aggregate marks (depending on institutional policy).',
          'Students who have appeared in final Intermediate examinations and are currently awaiting their board results are also eligible to register and sit for the exam.'
        ]
      },
      {
        id: 'exam-pattern',
        heading: '4. LAT Test Pattern & Marks Distribution',
        paragraphs: [
          'The total marks for the LAT are 100, and the minimum passing threshold is 50 marks. The paper consists of an objective section (Multiple Choice Questions - 75 marks) and a subjective section (Essay & Personal Statement - 25 marks).'
        ],
        table: {
          headers: ['Section / Subject', 'Question Type', 'Total Marks'],
          rows: [
            ['Essay (English or Urdu)', 'Subjective (200 words max)', '15 Marks'],
            ['Personal Statement (English or Urdu)', 'Subjective (200 words max)', '10 Marks'],
            ['English (Synonyms, Antonyms, Prepositions)', 'MCQs', '20 Marks'],
            ['General Knowledge & Current Affairs', 'MCQs', '20 Marks'],
            ['Islamic Studies / Ethics (for Non-Muslims)', 'MCQs', '10 Marks'],
            ['Pakistan Studies', 'MCQs', '10 Marks'],
            ['Urdu Vocabulary & Grammar', 'MCQs', '10 Marks'],
            ['Basic Mathematics', 'MCQs', '05 Marks']
          ]
        }
      },
      {
        id: 'registration',
        heading: '5. How to Register on the HEC ETC Portal',
        paragraphs: [
          'Registration is conducted strictly online through the official HEC Education Testing Council website (etc.hec.gov.pk).',
          'Applicants create a profile using their national CNIC/B-Form number, upload a passport-sized photograph, select their preferred test center (such as Abbottabad, Peshawar, Islamabad, or other regional centers), pay the nominal fee through 1Link 1Bill invoice, and submit their application before the announced deadline.'
        ]
      },
      {
        id: 'validity',
        heading: '6. Validity and Next Steps',
        paragraphs: [
          'An official HEC LAT result card remains valid for a duration of two (2) years from the date of declaration.',
          'Once you receive your official result card showing 50 or more marks, you can apply directly for admission to Abbott Law College Mansehra to secure your seat in our PBC-accredited LLB program.'
        ]
      }
    ]
  },
  {
    slug: 'how-to-prepare-for-lat',
    title: 'How to Prepare for LAT 2026: Syllabus Breakdown & Scoring Strategy',
    subtitle: 'Proven preparation methods, high-yield study resources, and scoring techniques to score 70+ in the HEC Law Admission Test.',
    category: 'Admissions & Tests',
    readTime: '7 min read',
    publishDate: 'May 05, 2026',
    author: {
      name: 'Admissions Advisory Cell',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'Achieving a high score in the Law Admission Test (LAT) significantly improves your merit standing when applying to premier law colleges. This guide breaks down actionable preparation strategies for both objective and subjective components of the HEC exam.',
    tableOfContents: [
      { id: 'understand-scoring', title: '1. Understand the 50-Mark Passing Threshold' },
      { id: 'subjective-prep', title: '2. Mastering the Essay & Personal Statement (25 Marks)' },
      { id: 'mcqs-strategy', title: '3. Strategic Preparation for the MCQs (75 Marks)' },
      { id: 'study-plan', title: '4. Recommended 4-Week Study Schedule' },
      { id: 'common-mistakes', title: '5. Common Mistakes to Avoid on Exam Day' }
    ],
    sections: [
      {
        id: 'understand-scoring',
        heading: '1. Understand the 50-Mark Passing Threshold',
        paragraphs: [
          'While scoring 50 marks meets the bare minimum eligibility requirement, top law colleges compute competitive merit based on a composite formula of Intermediate marks and LAT score. Aiming for 65–80 marks ensures you stand out during merit listing.'
        ]
      },
      {
        id: 'subjective-prep',
        heading: '2. Mastering the Essay & Personal Statement (25 Marks)',
        paragraphs: [
          'The subjective section is often where candidates either gain a commanding lead or lose valuable points. Both tasks can be answered in either English or Urdu, but language consistency is paramount.',
          'Essay (15 Marks): Topics usually center on contemporary national issues, legal ethics, education, democracy, or social justice. Structure your essay with an introductory hook, two to three thematic body paragraphs with concrete arguments, and a balanced forward-looking conclusion.',
          'Personal Statement (10 Marks): Focus squarely on why you have chosen the legal profession, what values you aspire to uphold, and how your personal character aligns with courtroom integrity and constitutional advocacy.'
        ],
        callout: {
          type: 'tip',
          title: 'Essay Tip',
          text: 'Never exceed the 200-word limit. Examiners prioritize clear syntax, paragraph coherence, and grammatical precision over verbose essays.'
        }
      },
      {
        id: 'mcqs-strategy',
        heading: '3. Strategic Preparation for the MCQs (75 Marks)',
        paragraphs: [
          'The objective portion covers six distinct subject areas. Preparing with past papers and structured review yields high returns:'
        ],
        bullets: [
          'English (20 Marks): Focus on synonyms, antonyms, sentence completion, and appropriate prepositions. Review standard matric and intermediate English grammar books.',
          'General Knowledge (20 Marks): Stay updated on international organizations, national capitals, geography, Nobel laureates, and prominent historical milestones. Reading a daily national newspaper is critical.',
          'Pakistan Studies (10 Marks): Review constitutional history, the Pakistan Movement (1906–1947), geographical facts, and key amendments to the 1973 Constitution.',
          'Islamic Studies (10 Marks): Study the life of the Holy Prophet (PBUH), Quranic revelations, pillars of Islam, and early Caliphate governance.',
          'Mathematics (5 Marks): Basic algebra, ratios, percentages, and simple arithmetic problems.'
        ]
      },
      {
        id: 'study-plan',
        heading: '4. Recommended 4-Week Study Schedule',
        paragraphs: [
          'Week 1: Dedicate 2 hours daily to English vocabulary (synonyms/antonyms) and solve past matriculation grammar exercises.',
          'Week 2: Review Pakistan Studies and Islamic Studies notes from Intermediate textbooks, noting prominent years and dates.',
          'Week 3: Practice writing two essays and two personal statements each week. Have them proofread by an experienced language teacher.',
          'Week 4: Attempt at least 4 full-length simulated mock tests under real exam conditions to master time management.'
        ]
      },
      {
        id: 'common-mistakes',
        heading: '5. Common Mistakes to Avoid on Exam Day',
        paragraphs: [
          'Mismanaging time between the objective bubble-sheet and the handwritten subjective sheet is the most frequent blunder. Complete the 75 MCQs within 60 minutes, leaving a full 40 minutes for thoughtful draftsmanship of your essay and statement.'
        ]
      }
    ]
  },
  {
    slug: 'llb-admission-requirements-pakistan',
    title: 'LLB Admission Requirements in Pakistan: Eligibility, Age Limits & PBC Rules',
    subtitle: 'A transparent overview of the regulatory criteria governing 5-Year Bachelor of Laws admissions in Pakistan.',
    category: 'Admissions & Tests',
    readTime: '6 min read',
    publishDate: 'April 28, 2026',
    author: {
      name: 'Registrar & Admissions Committee',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'Admission into an accredited Bachelor of Laws (LL.B.) program in Pakistan is strictly governed by the Pakistan Bar Council (PBC) Legal Education Rules 2015 and university statutory requirements. This guide clarifies eligibility criteria, academic percentages, age guidelines, and essential documentation.',
    tableOfContents: [
      { id: 'program-transition', title: '1. The 5-Year LLB Degree Transition' },
      { id: 'academic-eligibility', title: '2. Minimum Academic Qualifications' },
      { id: 'lat-requirement', title: '3. Mandatory Law Admission Test' },
      { id: 'age-limit', title: '4. Age Limits and Bar Council Clarifications' },
      { id: 'documents-checklist', title: '5. Required Document Checklist' }
    ],
    sections: [
      {
        id: 'program-transition',
        heading: '1. The 5-Year LLB Degree Transition',
        paragraphs: [
          'Under the landmark judgment of the Supreme Court of Pakistan and notifications by the Pakistan Bar Council, the former 3-year evening LLB program was phased out nationwide.',
          'Today, all recognized legal institutions offer the standardized 5-Year (10-Semester) Bachelor of Laws (LL.B.) program, designed to mirror international collegiate standards of clinical legal training.'
        ]
      },
      {
        id: 'academic-eligibility',
        heading: '2. Minimum Academic Qualifications',
        paragraphs: [
          'To be eligible for admission into Abbott Law College Mansehra (affiliated with Hazara University and accredited by PBC), applicants must fulfill the following:',
          'Higher Secondary School Certificate (HSSC): Passed Intermediate examination (FA, FSc, I.Com, ICS, or equivalent) with at least 45% aggregate marks (second division) from a recognized Board of Intermediate and Secondary Education (BISE).',
          'Equivalence Certificate: Candidates possessing Cambridge A-Levels or foreign qualifications must furnish an official Equivalence Certificate issued by the Inter Board Committee of Chairmen (IBCC), Islamabad.'
        ]
      },
      {
        id: 'lat-requirement',
        heading: '3. Mandatory Law Admission Test',
        paragraphs: [
          'A valid HEC Law Admission Test (LAT) result with a score of 50% or above is compulsory. No candidate can be granted provisional or confirmed admission without submitting a valid LAT score card.'
        ]
      },
      {
        id: 'age-limit',
        heading: '4. Age Limits and Bar Council Clarifications',
        paragraphs: [
          'Historically, the Pakistan Bar Council imposed an upper age ceiling of 24 years for fresh admissions. However, subsequent judicial petitions and high court rulings provided relief across various jurisdictions.',
          'Prospective candidates are advised to consult our admissions desk for the most up-to-date provincial bar council notifications and university age relaxation quotas applicable for the current academic session.'
        ]
      },
      {
        id: 'documents-checklist',
        heading: '5. Required Document Checklist',
        paragraphs: [
          'When applying for admission, students must present the following original documents along with verified photocopies:'
        ],
        bullets: [
          'SSC / Matriculation Certificate & Detailed Marks Certificate (DMC)',
          'HSSC / Intermediate Certificate & Detailed Marks Certificate (DMC)',
          'Official HEC LAT Result Card (verified score printout)',
          'Applicant’s CNIC or Form-B (NADRA issued)',
          'Father’s or Guardian’s CNIC copy',
          'Domicile Certificate of the candidate',
          'Recent passport-sized photographs on blue background',
          'Original Migration Certificate (if transferring from a Board or University outside BISE Abbottabad / Hazara)'
        ]
      }
    ]
  },
  {
    slug: 'career-options-after-llb',
    title: 'Top Career Options After LLB in Pakistan: Litigation, Judiciary, Corporate & CSS',
    subtitle: 'Explore the diverse, prestigious professional avenues open to law graduates across Pakistan’s public and private sectors.',
    category: 'Career Pathways',
    readTime: '8 min read',
    publishDate: 'April 19, 2026',
    author: {
      name: 'Career & Alumni Placement Cell',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'A law degree from an accredited institution opens doors far beyond the traditional courtroom. From judicial appointments and corporate board advisory to competitive civil services and human rights advocacy, discover the premier career pathways available after completing an LLB in Pakistan.',
    tableOfContents: [
      { id: 'trial-advocacy', title: '1. Professional Advocacy & Courtroom Litigation' },
      { id: 'judiciary', title: '2. Judicial Services (Civil Judge / Judicial Magistrate)' },
      { id: 'corporate-law', title: '3. Corporate Counsel & In-House Legal Advisory' },
      { id: 'civil-services', title: '4. Civil Superior Services (CSS & PMS)' },
      { id: 'academia', title: '5. Legal Academia, Research & Think Tanks' }
    ],
    sections: [
      {
        id: 'trial-advocacy',
        heading: '1. Professional Advocacy & Courtroom Litigation',
        paragraphs: [
          'The most traditional and dynamic pathway for law graduates is private legal practice. Upon completing a mandatory 6-month apprenticeship under a senior advocate of at least 10 years standing and passing the Law Graduate Assessment Test (Law-GAT), graduates receive a license to practice before the Subordinate Courts from their Provincial Bar Council.',
          'After two years of active lower-court practice, advocates become eligible for licensing before the High Courts of Pakistan, handling constitutional petitions, corporate disputes, and serious appellate criminal matters.'
        ]
      },
      {
        id: 'judiciary',
        heading: '2. Judicial Services (Civil Judge / Judicial Magistrate)',
        paragraphs: [
          'For many law students, entering the judicial service represents the pinnacle of public honor. Provincial High Courts (such as the Peshawar High Court in Khyber Pakhtunkhwa) conduct competitive examinations for the appointment of Civil Judges-cum-Judicial Magistrates.',
          'Candidates with an LLB degree and two years of verified active bar practice are eligible to sit for this rigorous exam, testing knowledge of Civil Procedure Code, Criminal Procedure Code, Pakistan Penal Code, and judicial ethics.'
        ]
      },
      {
        id: 'corporate-law',
        heading: '3. Corporate Counsel & In-House Legal Advisory',
        paragraphs: [
          'Multinational corporations, commercial banks, telecom operators, and fintech enterprises maintain dedicated legal compliance departments. In-house legal officers draft commercial contracts, manage regulatory compliance with SECP and State Bank directives, and oversee corporate mergers and acquisitions.'
        ]
      },
      {
        id: 'civil-services',
        heading: '4. Civil Superior Services (CSS & PMS)',
        paragraphs: [
          'Law graduates hold a distinct competitive edge in the Federal Central Superior Services (CSS) and Provincial Management Services (PMS) competitive exams.',
          'The CSS optional syllabus offers up to 300 marks in law-related subjects including Constitutional Law, International Law, Muslim Law & Jurisprudence, Mercantile Law, and Criminology, giving law graduates an analytical advantage in scoring.'
        ]
      },
      {
        id: 'academia',
        heading: '5. Legal Academia, Research & Think Tanks',
        paragraphs: [
          'Graduates interested in scholarly research and policy formulation can join legal think tanks, international NGOs (such as the United Nations and ICRC), or pursue postgraduate LLM studies to teach as law lecturers in universities and colleges.'
        ]
      }
    ]
  },
  {
    slug: 'how-to-become-a-lawyer-in-pakistan',
    title: 'Step-by-Step Guide: How to Become a Licensed Lawyer in Pakistan',
    subtitle: 'The complete legal licensing roadmap from LAT exam to High Court advocate enrollment.',
    category: 'Career Pathways',
    readTime: '7 min read',
    publishDate: 'April 10, 2026',
    author: {
      name: 'Faculty of Law Academic Advisory Desk',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'Becoming a certified advocate in Pakistan requires crossing key regulatory milestones established by the Pakistan Bar Council and Provincial Bar Councils. Follow this comprehensive step-by-step roadmap to understand the journey from admission to full courtroom practice.',
    tableOfContents: [
      { id: 'step-1', title: 'Step 1: Pass the HEC Law Admission Test (LAT)' },
      { id: 'step-2', title: 'Step 2: Complete the 5-Year Accredited LLB Degree' },
      { id: 'step-3', title: 'Step 3: Clear the Law Graduate Assessment Test (Law-GAT)' },
      { id: 'step-4', title: 'Step 4: Complete the 6-Month Bar Apprenticeship' },
      { id: 'step-5', title: 'Step 5: Obtain Lower Court License & Bar Association Membership' },
      { id: 'step-6', title: 'Step 6: Elevate to Advocate High Court' }
    ],
    sections: [
      {
        id: 'step-1',
        heading: 'Step 1: Pass the HEC Law Admission Test (LAT)',
        paragraphs: [
          'The journey begins by clearing the Law Admission Test (LAT) with at least 50% marks after completing intermediate or equivalent studies.'
        ]
      },
      {
        id: 'step-2',
        heading: 'Step 2: Complete the 5-Year Accredited LLB Degree',
        paragraphs: [
          'Enroll in an institution accredited by the Pakistan Bar Council, such as Abbott Law College Mansehra. Over five years and ten semesters, you complete comprehensive coursework across substantive and procedural law, participate in moot courts, and gain fundamental legal reasoning skills.'
        ]
      },
      {
        id: 'step-3',
        heading: 'Step 3: Clear the Law Graduate Assessment Test (Law-GAT)',
        paragraphs: [
          'After graduating with your LLB degree, you must pass the Law Graduate Assessment Test (Law-GAT) conducted by the HEC. Law-GAT assesses practical legal comprehension in Civil Law, Criminal Law, Evidence, Jurisprudence, and Legal Ethics. A minimum score of 50% is mandatory to apply for bar licensing.'
        ]
      },
      {
        id: 'step-4',
        heading: 'Step 4: Complete the 6-Month Bar Apprenticeship',
        paragraphs: [
          'Candidates must attach themselves as pupils with a recognized senior advocate having at least 10 years of active practice. During this 6-month pupilage, you attend court proceedings, learn how to draft plaints, file petitions, and observe courtroom advocacy firsthand.'
        ]
      },
      {
        id: 'step-5',
        heading: 'Step 5: Obtain Lower Court License & Bar Association Membership',
        paragraphs: [
          'Upon concluding pupilage, you submit your bar enrollment form, chamber attendance diary, Law-GAT scorecard, and degrees to your Provincial Bar Council (e.g., Khyber Pakhtunkhwa Bar Council). Following a formal interview, you receive your advocacy license and become an enrolled member of the District Bar Association.'
        ]
      },
      {
        id: 'step-6',
        heading: 'Step 6: Elevate to Advocate High Court',
        paragraphs: [
          'After completing two consecutive years of active lower-court practice and submitting a certified portfolio of cases conducted, you can apply for enrollment as an Advocate of the High Court, permitting you to plead before all High Courts across Pakistan.'
        ]
      }
    ]
  },
  {
    slug: 'llb-course-structure',
    title: 'LLB 5-Year Course Structure Explained: Semesters, Core Subjects & Training',
    subtitle: 'A detailed breakdown of the curriculum and pedagogical progression in an accredited 5-year law degree.',
    category: 'Academic Curriculum',
    readTime: '6 min read',
    publishDate: 'March 25, 2026',
    author: {
      name: 'Curriculum & Academic Oversight Committee',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'The 5-Year Bachelor of Laws (LL.B.) program in Pakistan combines foundational humanities and social sciences with rigorous legal doctrine and procedural training. Here is a clear outline of how the 10-semester academic journey unfolds.',
    tableOfContents: [
      { id: 'foundational-phase', title: '1. Semesters 1 & 2: Foundational Studies' },
      { id: 'substantive-phase', title: '2. Semesters 3 to 6: Core Substantive Law' },
      { id: 'procedural-phase', title: '3. Semesters 7 to 10: Procedural Law & Clinical Practice' },
      { id: 'moot-courts', title: '4. Practical Training: Moot Courts & Legal Drafting' }
    ],
    sections: [
      {
        id: 'foundational-phase',
        heading: '1. Semesters 1 & 2: Foundational Studies',
        paragraphs: [
          'The first year introduces students to broad intellectual frameworks that underpin justice and governance:',
          'Subjects include Introduction to Law, English Comprehension, Political Science, Sociology of Law, Islamic Jurisprudence, and History of the Legal System in South Asia.'
        ]
      },
      {
        id: 'substantive-phase',
        heading: '2. Semesters 3 to 6: Core Substantive Law',
        paragraphs: [
          'Students dive into substantive legal doctrines defining rights, duties, liabilities, and state structures:',
          'Constitutional Law (Pakistan, UK, and USA systems), Law of Contracts, Law of Torts, Pakistan Penal Code (Criminal Law), Islamic Personal Law (Family & Inheritance), Public International Law, and Human Rights Jurisprudence.'
        ]
      },
      {
        id: 'procedural-phase',
        heading: '3. Semesters 7 to 10: Procedural Law & Clinical Practice',
        paragraphs: [
          'The senior years emphasize statutory court procedures, evidence evaluation, and practical litigation mechanisms:',
          'Code of Civil Procedure (CPC), Code of Criminal Procedure (CrPC), Qanun-e-Shahadat Order 1984 (Law of Evidence), Specific Relief Act, Corporate Law, Labor Law, Environmental Law, and Legal Ethics.'
        ]
      },
      {
        id: 'moot-courts',
        heading: '4. Practical Training: Moot Courts & Legal Drafting',
        paragraphs: [
          'A cornerstone of the curriculum at Abbott Law College is mandatory clinical education. Students draft real-world legal notices, civil plaints, written statements, and criminal bail applications. In the on-campus Moot Courtroom, students conduct simulated mock trials under the supervision of seasoned litigators.'
        ]
      }
    ]
  },
  {
    slug: 'law-student-guide',
    title: 'The Law Student Success Guide: Case Briefing, Legal Research & Advocacy',
    subtitle: 'Essential habits, research methods, and study techniques to excel in law school from day one.',
    category: 'Student Resources',
    readTime: '6 min read',
    publishDate: 'March 14, 2026',
    author: {
      name: 'Student Affairs & Mentorship Committee',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'Entering law school can feel overwhelming due to specialized terminology, heavy reading loads, and analytical case law. This survival guide equips incoming students with fundamental techniques for briefing cases, researching precedents, and developing persuasive verbal advocacy.',
    tableOfContents: [
      { id: 'case-briefing', title: '1. The Art of Briefing a Court Case (FIRAC Method)' },
      { id: 'legal-research', title: '2. Mastering Legal Research & Citation' },
      { id: 'active-reading', title: '3. Active Reading vs. Passive Highlighting' },
      { id: 'moot-etiquette', title: '4. Courtroom Demeanor & Moot Etiquette' }
    ],
    sections: [
      {
        id: 'case-briefing',
        heading: '1. The Art of Briefing a Court Case (FIRAC Method)',
        paragraphs: [
          'In law school, reading 50-page judgments is routine. The proven method to distill complex rulings into actionable knowledge is the FIRAC formula:'
        ],
        bullets: [
          'F - Facts: What happened between the disputing parties that led to litigation?',
          'I - Issue: What specific question of law or statutory interpretation is the court resolving?',
          'R - Rule of Law: What statute, constitutional article, or legal precedent applies?',
          'A - Analysis / Application: How did the judges apply the rule of law to the factual circumstances?',
          'C - Conclusion / Holding: What was the final decree, order, or legal precedent established?'
        ]
      },
      {
        id: 'legal-research',
        heading: '2. Mastering Legal Research & Citation',
        paragraphs: [
          'Proficiency with legal search tools distinguishes great advocates. Learn early how to search the Pakistan Law Site (PLS), Supreme Court Monthly Review (SCMR), All Pakistan Legal Decisions (PLD), and Civil Law Cases (CLC).',
          'Ensure your research quotes the ratio decidendi (binding reason for decision) rather than obiter dicta (passing remarks).'
        ]
      },
      {
        id: 'active-reading',
        heading: '3. Active Reading vs. Passive Highlighting',
        paragraphs: [
          'Never just highlight text with a yellow marker. Annotate statutes in the margins, cross-reference related sections, and question why a statute was phrased with the word "shall" (mandatory) versus "may" (discretionary).'
        ]
      },
      {
        id: 'moot-etiquette',
        heading: '4. Courtroom Demeanor & Moot Etiquette',
        paragraphs: [
          'Advocacy requires composure under pressure. Address the bench as "My Lord" or "Honorable Bench", never interrupt opposing counsel during arguments, speak at a measured pace, and keep your courtroom attire impeccably professional.'
        ]
      }
    ]
  },
  {
    slug: 'scholarship-guide-law-students',
    title: 'Scholarship Guide for Law Students in Pakistan: Merit & Financial Aid',
    subtitle: 'A transparent breakdown of institutional fee concessions, merit grants, and regional scholarships for law aspirants.',
    category: 'Student Resources',
    readTime: '5 min read',
    publishDate: 'March 02, 2026',
    author: {
      name: 'Financial Aid Committee',
      role: 'Abbott Law College Mansehra'
    },
    summary: 'Financial limitations should never prevent a deserving, passionate mind from pursuing a legal career. Discover the scholarship avenues, merit grants, need-based support programs, and kinships available for students enrolling at Abbott Law College Mansehra.',
    tableOfContents: [
      { id: 'merit-scholarships', title: '1. Academic Merit Scholarships' },
      { id: 'need-based-aid', title: '2. Need-Based Financial Assistance' },
      { id: 'kinship-discounts', title: '3. Kinship & Siblings Fee Concessions' },
      { id: 'application-process', title: '4. How and When to Apply' }
    ],
    sections: [
      {
        id: 'merit-scholarships',
        heading: '1. Academic Merit Scholarships',
        paragraphs: [
          'Abbott Law College rewards scholarly distinction. Exceptional performers in Intermediate board examinations and HEC LAT are eligible for partial or substantial tuition fee waivers:',
          'High Achiever Awards: Candidates securing 80% or above marks in Intermediate examinations receive up to 50% waiver on tuition fees for their first academic year.',
          'LAT Excellence Award: Applicants scoring 75+ in the Law Admission Test qualify for merit commendation grants.'
        ]
      },
      {
        id: 'need-based-aid',
        heading: '2. Need-Based Financial Assistance',
        paragraphs: [
          'Our mission since inception has been to keep legal education accessible across Khyber Pakhtunkhwa. Students demonstrating genuine financial hardship, orphaned applicants, and wards of low-income families can apply to the College Financial Aid Committee for semester fee reductions.'
        ]
      },
      {
        id: 'kinship-discounts',
        heading: '3. Kinship & Siblings Fee Concessions',
        paragraphs: [
          'When two or more siblings are concurrently enrolled at Abbott Law College, a dedicated kinship discount is extended on the junior student’s recurring tuition fee.'
        ]
      },
      {
        id: 'application-process',
        heading: '4. How and When to Apply',
        paragraphs: [
          'Scholarship applications must be submitted at the time of admission along with verified income certificates, electricity bills, and academic transcripts. Decisions are made after a short, dignified interview with the Financial Aid Board.'
        ],
        callout: {
          type: 'tip',
          title: 'Early Application',
          text: 'Scholarship quotas are allocated on a first-come, first-evaluated basis. Early applicants have the highest likelihood of securing funding.'
        }
      }
    ]
  }
];
