export interface NewsItem {
  _id: string;
  title: string;
  content: string;
  category: 'Admissions' | 'Seminars & Workshops' | 'Student Achievements' | 'Campus Life' | 'Academic';
  type: 'NEWS' | 'EVENT';
  image: string;
  date: string;
  location?: string;
}

export const curatedNewsData: NewsItem[] = [
  {
    _id: 'news-1',
    title: 'Admissions Open for LLB 4-Year Program (Session 2026-2027)',
    category: 'Admissions',
    type: 'NEWS',
    date: '2026-05-15',
    image: '/images/college-garden-hero-v3.png',
    location: 'Abbott Law College Campus, Mansehra',
    content: 'Abbott Law College Mansehra announces admissions open for the 5-Year Bachelor of Laws (LL.B) program accredited by the Pakistan Bar Council (PBC) and affiliated with Hazara University. Eligible candidates who have cleared HEC LAT with 50% or above marks are invited to submit applications online or obtain prospectuses directly from the admission office.'
  },
  {
    _id: 'news-2',
    title: 'Annual All-Pakistan Bilingual Moot Court Advocacy Championship',
    category: 'Student Achievements',
    type: 'EVENT',
    date: '2026-05-02',
    image: '/images/college-drone-hero-v3.png',
    location: 'College Moot Court Hall',
    content: 'The Moot Court Society of Abbott Law College successfully organized its flagship courtroom advocacy competition. Student delegations argued complex constitutional and criminal appellate appeals before distinguished panels of sitting judges and senior High Court advocates, demonstrating exemplary courtroom demeanor and legal research.'
  },
  {
    _id: 'news-3',
    title: 'Seminar on Legal Ethics, Court Decorum & Professional Conduct',
    category: 'Seminars & Workshops',
    type: 'EVENT',
    date: '2026-04-20',
    image: '/images/hero-1-v3.png',
    location: 'Main Auditorium',
    content: 'Senior jurists and members of the Khyber Pakhtunkhwa Bar Council visited the campus to conduct an interactive workshop on legal ethics, advocate duties toward clients, and constitutional obligations in contemporary trial litigation.'
  },
  {
    _id: 'news-4',
    title: 'Specialized LAT (Law Admission Test) Preparation & Guidance Workshop',
    category: 'Admissions',
    type: 'EVENT',
    date: '2026-04-10',
    image: '/images/about-hero-v3.png',
    location: 'Seminar Room & Digital Lab',
    content: 'A comprehensive one-day preparatory clinic was hosted for law aspirants appearing in the upcoming HEC LAT. Faculty members provided thorough breakdowns of essay structuring, personal statements, legal terminology, and general knowledge.'
  },
  {
    _id: 'news-5',
    title: 'Inauguration of the Enhanced Digital Law Library & Cyber Legal Lab',
    category: 'Campus Life',
    type: 'NEWS',
    date: '2026-03-28',
    image: '/images/academics-hero-v3.png',
    location: 'Central Library Wing',
    content: 'To foster cutting-edge research, Abbott Law College unveiled its upgraded digital repository equipped with high-speed access to the Pakistan Law Site (PLS), Supreme Court monthly reviews, and international jurisprudence databases.'
  },
  {
    _id: 'news-6',
    title: 'Alumni Spotlight: Abbott Law College Graduates Inducted into Subordinate Judiciary',
    category: 'Student Achievements',
    type: 'NEWS',
    date: '2026-03-12',
    image: '/images/college-garden-hero-v3.png',
    location: 'Peshawar High Court Induction Ceremony',
    content: 'The administration and faculty proudly congratulate three distinguished alumni of Abbott Law College Mansehra upon their competitive qualification and appointment as Civil Judges / Judicial Magistrates in Khyber Pakhtunkhwa.'
  },
  {
    _id: 'news-7',
    title: 'Symposium on Fundamental Rights & Constitutional Jurisprudence in Pakistan',
    category: 'Seminars & Workshops',
    type: 'EVENT',
    date: '2026-02-25',
    image: '/images/hero-1-v3.png',
    location: 'Executive Conference Room',
    content: 'Keynote speakers engaged faculty and senior LLB students on the evolving doctrine of judicial review and constitutional protections enshrined in Articles 8 to 28 of the 1973 Constitution of Pakistan.'
  },
  {
    _id: 'news-8',
    title: 'Annual Co-Curricular Week & Sports Gala 2026 Concludes with Grand Ceremony',
    category: 'Campus Life',
    type: 'EVENT',
    date: '2026-02-14',
    image: '/images/college-drone-hero-v3.png',
    location: 'College Sports Ground',
    content: 'The annual student festival concluded with enthusiastic participation across cricket, football, badminton, and bilingual declamation contests. Prizes and trophies were distributed to winning cohorts by Managing Director Adv. Zarak Ahmed Khan.'
  },
  {
    _id: 'news-9',
    title: 'Hazara Division Inter-Collegiate Law Declamation Championship Hosted on Campus',
    category: 'Campus Life',
    type: 'EVENT',
    date: '2026-01-22',
    image: '/images/hero-2-v3.png',
    location: 'Main Auditorium, Mansehra',
    content: 'Over a dozen collegiate delegations converged at Abbott Law College for the annual debate on constitutional supremacy, free speech, and artificial intelligence in judicial adjudication. Trophies were awarded by senior members of the District Bar Association.'
  },
  {
    _id: 'news-10',
    title: 'Launch of the Clinical Legal Aid & Pro Bono Advisory Cell for Underrepresented Citizens',
    category: 'Seminars & Workshops',
    type: 'NEWS',
    date: '2026-01-08',
    image: '/images/academics-hero-v3.png',
    location: 'Community Legal Advisory Wing',
    content: 'Demonstrating our commitment to social justice, the college inaugurated a student-assisted legal aid clinic supervised by practicing High Court advocates. The clinic provides free procedural guidance, legal drafting, and rights literacy to marginalized community members.'
  }
];
