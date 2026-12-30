import { getExamLandingPublicPages } from './examLandingPages';

export const SITE_URL = 'https://www.eliteacademy.pro';

/** Routes that must not appear in the sitemap or be indexed */
export const PRIVATE_ROUTES = [
  '/login',
  '/dashboard',
  '/admin',
  '/pdf-purchase',
  '/tracker',
  '/LiveClass',
  '/recordedClass',
  '/crash-LiveClass',
  '/crash-recordedClass',
];

/**
 * Single source of truth for public page SEO and sitemap entries.
 * Homepage (/) is discovered from index.html during build — do not duplicate in dynamicRoutes.
 */
export const PUBLIC_PAGES = [
  {
    path: '/',
    title: 'Punjab Government Exam Coaching | Elite Academy Chandigarh',
    description:
      'Elite Academy offers Punjab Government Exam coaching for PSSSB, Punjab Police, SSC, Banking & more. Join online or offline classes in Chandigarh & Fatehgarh Sahib.',
    changefreq: 'weekly',
    priority: 1.0,
    breadcrumb: 'Home',
  },
  {
    path: '/blog',
    title: 'Elite Academy Blog | Punjab Government Exam Updates, Notifications & Preparation Guides',
    description:
      'Explore expert blog articles for PSSSB, Punjab Police, Patwari, SSC and other Punjab government exam aspirants with the latest updates, tips and strategy guides.',
    changefreq: 'weekly',
    priority: 0.85,
    breadcrumb: 'Blog',
    keywords: 'Punjab government exam blog, PSSSB recruitment blog, Elite Academy blog, exam preparation articles',
  },
  {
    path: '/blog/csir-mts-security-assistant-recruitment-2026',
    title: "CSIR MTS Recruitment 2026: Security Officer, Security Assistant & MTS, 10th Pass, Age, Fee",
    description: "CSIR MTS Recruitment 2026 for Security Officer, Security Assistant and MTS posts: 10th pass, age 18-25 (BC 28, SC 30), fee ₹800 / ₹300. CSIR ਭਰਤੀ 2026 details and preparation with Elite Academy.",
    changefreq: 'daily',
    priority: 0.98,
    breadcrumb: "CSIR MTS Recruitment 2026",
    keywords: "CSIR MTS Recruitment 2026, CSIR Recruitment 2026, CSIR Security Assistant Recruitment 2026, CSIR Security Officer Recruitment 2026, CSIR MTS Vacancy 2026, CSIR MTS Eligibility, CSIR MTS Age Limit, CSIR MTS Application Fee, CSIR MTS Qualification 10th Pass, CSIR MTS Apply Online, CSIR MTS Last Date, Multi Tasking Staff Recruitment 2026, Council of Scientific and Industrial Research Jobs, 10th Pass Central Government Job 2026, CSIR MTS ਭਰਤੀ 2026, CSIR MTS Exam Preparation",
  },
  {
    path: '/blog/punjab-master-cadre-recruitment-2026',
    title: "Punjab Master Cadre Recruitment 2026: 5051 Posts, Subject-wise Vacancy, Detailed Advertisement on 31 December",
    description: "Punjab Education Department Master Cadre Recruitment 2026: 5051 posts. Social Studies 1293, Science 783, Maths 721, Punjabi 627, English 524 and more. Detailed advertisement on 31-12-2026 at erd.punjab.gov.in.",
    changefreq: 'daily',
    priority: 0.98,
    breadcrumb: 'Punjab Master Cadre Recruitment 2026',
    keywords: "Punjab Master Cadre Recruitment 2026, Punjab Master Cadre 5051 Posts, Master Cadre Vacancy 2026 Punjab, Punjab Education Department Recruitment 2026, Punjab Master Cadre Subject Wise Vacancy, Master Cadre Social Studies 1293 Posts, Master Cadre Science 783 Posts, Master Cadre Maths 721 Posts, Punjab Master Cadre Punjabi 627 Posts, Punjab Special Educator Teacher 550 Posts, Punjab Teacher Recruitment 2026, erd.punjab.gov.in, Directorate Recruitment Education Punjab, Punjab Master Cadre Notification 2026, Punjab Master Cadre Eligibility, ਮਾਸਟਰ ਕਾਡਰ ਭਰਤੀ 2026",
  },
  {
    path: '/blog/latest-government-vacancies-january-2027',
    title: "Latest Govt Vacancies January 2027: UIIC, NABARD, PSPCL, OICL, SEBI, PSTCL (2425 Posts) | Last Dates",
    description: "Latest govt jobs January 2027: UIIC Assistant 400, NABARD Grade-A 158, PSPCL Clerk 450, OICL AO 596, SEBI Grade-A 184, PSTCL 637 posts. Graduates can apply. Last dates, age limit and eligibility for Punjab candidates.",
    changefreq: 'daily',
    priority: 0.98,
    breadcrumb: 'Latest Govt Vacancies January 2027',
    keywords: "Latest Govt Vacancies January 2027, Government Jobs January 2027, Govt Jobs for Graduates January 2027, Punjab Government Jobs January 2027, UIIC Assistant Recruitment 2027, UIIC Assistant 400 Posts, NABARD Grade A Recruitment 2027, NABARD Assistant Manager 158 Posts, PSPCL Clerk Recruitment 2027, OICL Administrative Officer Recruitment 2027, OICL AO 596 Posts, SEBI Grade A Officer 2027 184 Posts, PSTCL Recruitment 2027, PSTCL Clerk JE 637 Posts, Bank and Insurance Jobs January 2027, Graduate Government Jobs Last Date January 2027, ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ ਜਨਵਰੀ 2027",
  },
  {
    path: '/blog/pspcl-clerk-recruitment-2026',
    title: "PSPCL Clerk Recruitment 2026: 450 Vacancies, Eligibility, Salary, Exam Pattern & Last Date (CRA 319/26)",
    description: "PSPCL Clerk Recruitment 2026 (CRA 319/2026): 450 Clerk vacancies in Punjab State Power Corporation. Apply online at pspcl.in from 29 December 2026 to 18 January 2027. Graduate eligibility, pay ₹19,900, fee, CBT exam pattern and typing test.",
    changefreq: 'daily',
    priority: 0.98,
    breadcrumb: 'PSPCL Clerk Recruitment 2026',
    keywords: "PSPCL Clerk Recruitment 2026, PSPCL Clerk Vacancy 2026, PSPCL CRA 319/26, PSPCL Recruitment 2027, PSPCL Clerk 450 Posts, PSPCL Clerk Apply Online, PSPCL Clerk Last Date 18 January 2027, PSPCL Clerk Eligibility, PSPCL Clerk Salary 19900, PSPCL Clerk Exam Pattern, PSPCL Clerk Syllabus, PSPCL Clerk Typing Test, PSPCL Clerk Notification PDF, pspcl.in Recruitment, Punjab Powercom Clerk Bharti, ਪੀ.ਐਸ.ਪੀ.ਸੀ.ਐਲ ਕਲਰਕ ਭਰਤੀ 2026",
  },
  {
    path: '/blog/mbspsu-patiala-clerk-lab-attendant-recruitment-2026',
    title: "MBSPSU Patiala Recruitment 2026: Clerk, Lab Attendant, Jr Assistant, Last Date 4 December",
    description: "Punjab Sports University Patiala (MBSPSU) Recruitment 2026: Clerk, Lab Attendant, Junior Assistant and staff. 10+2 / Graduate / PG, age 18-37, apply online at mbspsu.ac.in by 04-12-2026.",
    changefreq: 'daily',
    priority: 0.98,
    breadcrumb: "MBSPSU Patiala Recruitment 2026",
    keywords: "MBSPSU Recruitment 2026, MBSPSU Patiala Recruitment 2026, Punjab Sports University Recruitment 2026, Punjab Sports University Patiala Clerk Recruitment, MBSPSU Clerk Vacancy 2026, MBSPSU Lab Attendant Recruitment 2026, MBSPSU Junior Assistant Recruitment 2026, Punjab Govt University Bharti 2026, Maharaja Bhupinder Singh Punjab Sports University Jobs, MBSPSU Last Date 4 December 2026, mbspsu.ac.in Apply Online, MBSPSU Eligibility and Age Limit, 12th Pass Government Job Punjab 2026, University Jobs Patiala Jalandhar Gurdaspur, ਪੰਜਾਬ ਸਪੋਰਟਸ ਯੂਨੀਵਰਸਿਟੀ ਭਰਤੀ 2026, MBSPSU Exam Preparation",
  },
  {
    path: '/blog/anganwadi-mts-recruitment-2026',
    title: 'Anganwadi MTS Recruitment 2026: 10th Pass, Age 18-33, Fee ₹300, Last Date 1 December',
    description:
      'Anganwadi MTS / Helper Recruitment 2026 through DSSSB: 10th pass can apply, age 18 to 33 years, fee ₹300, written exam, last date 01-12-2026.',
    changefreq: 'daily',
    priority: 0.98,
    breadcrumb: 'Anganwadi MTS Recruitment 2026',
    keywords: 'Anganwadi MTS Recruitment 2026, Anganwadi Recruitment 2026, Anganwadi Helper Recruitment 2026, DSSSB Anganwadi Recruitment 2026, ਆਂਗਣਵਾੜੀ ਭਰਤੀ 2026, Anganwadi Bharti 2026, Anganwadi MTS Last Date',
  },
  {
    path: '/blog/ppsc-senior-assistant-exam-postponed-2026',
    title: 'PPSC Senior Assistant Exam Postponed: New Date 17 January 2027 | Revised Schedule & Latest Update',
    description:
      'PPSC has postponed the Senior Assistant exam (Advt. No. 202229 to 202236) from 15 November 2026. New exam date: 17 January 2027 (Sunday), 12:00 Noon to 2:00 PM. Official notice dated 9 October 2026, admit card update and preparation plan.',
    changefreq: 'daily',
    priority: 0.97,
    breadcrumb: 'PPSC Senior Assistant Exam Postponed',
    keywords:
      'PPSC Senior Assistant Exam Postponed, PPSC Senior Assistant Exam New Date 2026, PPSC Senior Assistant Exam 17 January 2027, PPSC Senior Assistant Exam Rescheduled, PPSC Senior Assistant Advt 202229 to 202236, PPSC Senior Assistant Admit Card 2026, PPSC Exam Postponed 15 November 2026',
  },
  {
    path: '/blog/ppsc-senior-assistant-exam-date-2026',
    title:
      'PPSC Senior Assistant Exam Date 2026 Out | 15 November Schedule, Admit Card & Latest Update',
    description:
      'PPSC has officially announced the Senior Assistant Exam Date 2026 as 15 November 2026 (Sunday), 11:00 AM to 1:00 PM — covering Advt. No. 202229 to 202236 across 8 Punjab Government departments. PPSC Peon exam on 20 December 2026. Admit card, exam centre and complete schedule.',
    changefreq: 'weekly',
    priority: 0.92,
    breadcrumb: 'PPSC Senior Assistant Exam Date 2026',
    keywords:
      'PPSC Senior Assistant Exam Date 2026, PPSC Senior Assistant Exam Schedule 2026, PPSC Senior Assistant Exam 15 November 2026, PPSC Peon Exam Date 2026, Punjab PSC Senior Assistant Exam Date',
  },
  {
    path: '/blog/punjab-district-court-clerk-recruitment-2026',
    title: 'Punjab District Court Clerk Recruitment 2026: 1,270 Vacancies, Eligibility, Salary, Exam Pattern & Last Date',
    description:
      'Punjab & Haryana High Court (SSSC) Clerk Recruitment 2026: 1,270 Clerk vacancies in Punjab District Courts. Apply online at sssc.gov.in from 7 October to 4 November 2026. Graduate eligibility, salary ₹29,200 (Level-5), fee, CBT exam pattern and typing test.',
    changefreq: 'daily',
    priority: 0.97,
    breadcrumb: 'Punjab District Court Clerk Recruitment 2026',
    keywords:
      'Punjab District Court Clerk Recruitment 2026, Punjab High Court Clerk Recruitment 2026, SSSC Clerk Recruitment 2026, Punjab and Haryana High Court Clerk Vacancy 2026, District Court Clerk 1270 Posts Punjab, sssc.gov.in Clerk Recruitment 2026, Punjab Court Clerk Salary, Punjab Court Clerk Exam Pattern 2026, Punjab Court Clerk Typing Test',
  },
  {
    path: '/blog/sssb-group-b-recruitment-2026',
    title: 'SSSB Group B Recruitment 2026: Advt. 13/2026 — Accountant, Law Officer, Legal Assistant & Head Draftsman (10 Posts)',
    description:
      'SSSB Punjab Advertisement No. 13/2026: 10 Group B vacancies for Accountant, Law Officer, Legal Assistant and Head Draftsman. Apply online from 1 October to 22 October 2026 at sssb.punjab.gov.in. Eligibility, age limit, salary (Level-6), fee and selection process.',
    changefreq: 'daily',
    priority: 0.97,
    breadcrumb: 'SSSB Group B Recruitment 2026',
    keywords:
      'SSSB Group B Recruitment 2026, PSSSB Advertisement 13/2026, SSSB Advertisement 13 of 2026, PSSSB Recruitment 2026, SSSB Accountant Recruitment 2026, SSSB Law Officer Recruitment 2026, SSSB Legal Assistant Recruitment 2026, SSSB Head Draftsman Recruitment 2026, PSSSB Group B Vacancy 2026, PSSSB Group B Notification PDF',
  },
  {
    path: '/blog/sssb-punjab-exam-date-2026',
    title: 'SSSB Exam Date 2026: Complete Written Exam Schedule for Clerk, Group D, JE & Technical Posts',
    description:
      'SSSB Punjab exam date 2026: Clerk exam on 11 October, Group D exam on 25 October, Junior Engineer (Civil/Mechanical/Electrical) on 18 October, plus Electrician, Fitter, Plumber, Refrigeration and Wood Work Technician exam dates — full schedule for Advertisement No. 02, 03, 04 and 07 of 2026.',
    changefreq: 'daily',
    priority: 0.97,
    breadcrumb: 'SSSB Exam Date 2026',
    keywords:
      'SSSB Exam Date 2026, SSSB Punjab Exam Date 2026, SSSB Clerk Exam Date 2026, SSSB Group D Exam Date 2026, SSSB Junior Engineer Exam Date 2026, SSSB Electrician Exam Date 2026, SSSB Fitter Exam Date 2026, SSSB Plumber Exam Date 2026, SSSB Admit Card 2026, SSSB Written Exam Schedule 2026',
  },
  {
    path: '/blog/sssb-group-c-recruitment-2026',
    title: 'SSSB Group C Recruitment 2026: Advertisement 12/2026 — Clerk, Driver, Translator & Stenographer Posts',
    description:
      'SSSB Punjab Advertisement No. 12/2026: CET-based Group C recruitment for Clerk (Legal), Clerk (Accounts), Clerk (Accountancy), Clerk (IT), Driver, Translator, Junior Scale Stenographer and Field Artist posts. Online applications start 25 September 2026 at www.sssb.punjab.gov.in.',
    changefreq: 'daily',
    priority: 0.96,
    breadcrumb: 'SSSB Group C Recruitment 2026',
    keywords:
      'SSSB Recruitment 2026, SSSB Group C Recruitment 2026, Punjab SSSB Recruitment 2026, SSSB CET Recruitment 2026, SSSB Advertisement 12/2026, SSSB Clerk Recruitment 2026, SSSB Driver Recruitment 2026, SSSB Translator Recruitment 2026, SSSB Junior Scale Stenographer Recruitment, SSSB Field Artist Recruitment 2026',
  },
  {
    path: '/blog/punjab-government-group-d-recruitment-2026',
    title: 'Punjab Government Group D Recruitment 2026: PSSSB 1,401 Vacancies, Eligibility & Last Date',
    description:
      'PSSSB Group D Recruitment 2026: 1,401 vacancies for Peon, Sevadar, Beldar, Chowkidar and more. 10th pass eligibility, salary, application fee and last date to apply — 4 September 2026.',
    changefreq: 'daily',
    priority: 0.95,
    breadcrumb: 'Punjab Government Group D Recruitment 2026',
    keywords:
      'Punjab Government Group D Recruitment 2026, PSSSB Group D Recruitment 2026, PSSSB Group D Vacancy 2026, PSSSB Group D 1401 Vacancies, PSSSB Peon Recruitment 2026, PSSSB Group D Eligibility, PSSSB Group D Salary',
  },
  {
    path: '/blog/punjab-clerk-recruitment-2026',
    title: 'Punjab Clerk Recruitment 2026: 531 Vacancies, Dates & Notification PDF',
    description:
      'Punjab Clerk Recruitment 2026: Check SSS Board Advertisement 02/2026, 531 Clerk vacancies, application dates, department-wise vacancies and official notification PDF.',
    changefreq: 'daily',
    priority: 0.95,
    breadcrumb: 'Punjab Clerk Recruitment 2026',
    keywords:
      'Punjab Clerk Recruitment 2026, Punjab Clerk Vacancy 2026, SSS Board Clerk Recruitment 2026, Punjab Clerk Advertisement 02/2026, Punjab Clerk 531 Posts, Punjab Clerk Notification PDF',
  },
  {
    path: '/blog/psssb-craft-instructor-recruitment-2026',
    title: 'PSSSB Craft Instructor Recruitment 2026 Notification Out for 681 Posts | Eligibility, Apply Online, Selection Process',
    description:
      'PSSSB Craft Instructor Recruitment 2026 notification released for 681 ITI Instructor vacancies under Advertisement No. 03/2026. Check eligibility, age limit, important dates, selection process, syllabus, salary, application process and latest updates.',
    changefreq: 'weekly',
    priority: 0.9,
    breadcrumb: 'PSSSB Craft Instructor Recruitment 2026',
    keywords: 'PSSSB Craft Instructor Recruitment 2026, PSSSB ITI Instructor Recruitment, PSSSB Craft Instructor Vacancy, PSSSB Advertisement 03/2026',
  },
  {
    path: '/online-coaching',
    title: 'Online Government Exam Coaching | Elite Academy Punjab',
    description:
      'Join Elite Academy online coaching for PSSSB, Punjab Police, Patwari, Clerk and central government exams. Live classes, recorded lectures, mock tests and study material.',
    changefreq: 'weekly',
    priority: 0.9,
    breadcrumb: 'Online Coaching',
    schemaType: 'course',
  },
  {
    path: '/crash-course',
    title: 'Crash Course for Punjab Government Exams | Elite Academy',
    description:
      'Fast-track crash course for PSSSB and Punjab government exams with focused syllabus coverage, live classes, and exam-oriented preparation from Elite Academy.',
    changefreq: 'weekly',
    priority: 0.85,
    breadcrumb: 'Crash Course',
    schemaType: 'course',
  },
  {
    path: '/books',
    title: 'PSSSB & Punjab Exam Study Books | Elite Academy E-Books',
    description:
      'Browse subject-wise e-books for PSSSB and Punjab government exams — Polity, History, Geography, Science, Economics, Environment and complete book packs with PYQs.',
    changefreq: 'weekly',
    priority: 0.9,
    breadcrumb: 'Books',
  },
  {
    path: '/polity-book',
    title: 'Polity Book for PSSSB & Punjab Exams | Elite Academy',
    description:
      'Complete Polity package for PSSSB and Punjab exams — 90 pages of polity notes plus 20 pages of PYQs (2012–2025) with exam-focused coverage.',
    changefreq: 'monthly',
    priority: 0.8,
    breadcrumb: 'Polity Book',
    schemaType: 'product',
  },
  {
    path: '/pyqs-book',
    title: 'PYQs E-Book for Punjab Government Exams | Elite Academy',
    description:
      'Subject-wise and topic-wise previous year questions (PYQs) e-book for PSSSB and Punjab exams, including Excise Inspector mock test access on the Elite Academy app.',
    changefreq: 'monthly',
    priority: 0.8,
    breadcrumb: 'PYQs Book',
    schemaType: 'product',
  },
  {
    path: '/current-affairs-book',
    title: 'Current Affairs E-Book for PSSSB Exams | Elite Academy',
    description:
      'Download current affairs notes and magazines for PSSSB, Punjab Police and competitive exam preparation with instant PDF delivery from Elite Academy.',
    changefreq: 'weekly',
    priority: 0.85,
    breadcrumb: 'Current Affairs Book',
    schemaType: 'product',
  },
  {
    path: '/monthly-current-affairs',
    title: 'Monthly Current Affairs Magazine | Elite Academy',
    description:
      'Stay updated with monthly current affairs magazines for PSSSB, SSC and competitive exams. Exam-relevant news, instant PDF download and revision-friendly format.',
    changefreq: 'weekly',
    priority: 0.85,
    breadcrumb: 'Monthly Current Affairs',
  },
  {
    path: '/economics-book',
    title: 'Economics Book for PSSSB & Punjab Exams | Elite Academy',
    description:
      'Complete Economics preparation for PSSSB and Punjab exams — 85 pages of notes plus 18 pages of PYQs with budget and macro/micro concepts.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Economics Book',
    schemaType: 'product',
  },
  {
    path: '/geography-book',
    title: 'Geography Book for PSSSB & Punjab Exams | Elite Academy',
    description:
      'Complete Geography preparation for PSSSB and Punjab exams — 80 pages of notes plus 16 pages of PYQs covering physical and Indian geography.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Geography Book',
    schemaType: 'product',
  },
  {
    path: '/environment-book',
    title: 'Environment & Ecology Book for PSSSB Exams | Elite Academy',
    description:
      'Complete Environment and Ecology preparation for PSSSB and Punjab exams — 75 pages of notes plus 15 pages of PYQs for quick revision.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Environment Book',
    schemaType: 'product',
  },
  {
    path: '/science-book',
    title: 'General Science Book for PSSSB Exams | Elite Academy',
    description:
      'Complete General Science preparation for PSSSB and Punjab exams — Physics, Chemistry and Biology in 95 pages of notes plus 22 pages of PYQs.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Science Book',
    schemaType: 'product',
  },
  {
    path: '/modern-history-book',
    title: 'Modern History Book for PSSSB Exams | Elite Academy',
    description:
      'Modern History (1757–1947) preparation for PSSSB and Punjab exams — 88 pages of notes plus 19 pages of PYQs with freedom struggle coverage.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Modern History Book',
    schemaType: 'product',
  },
  {
    path: '/ancient-history-book',
    title: 'Ancient History Book for PSSSB Exams | Elite Academy',
    description:
      'Ancient History (prehistoric to 8th century CE) preparation for PSSSB and Punjab exams — 82 pages of notes plus 17 pages of PYQs.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Ancient History Book',
    schemaType: 'product',
  },
  {
    path: '/medieval-history-book',
    title: 'Medieval History Book for PSSSB Exams | Elite Academy',
    description:
      'Medieval History (8th century to 1757 CE) preparation for PSSSB and Punjab exams — 78 pages of notes plus 16 pages of PYQs.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Medieval History Book',
    schemaType: 'product',
  },
  {
    path: '/complete-pack',
    title: 'Complete Book Pack (All 8 Books) | Elite Academy',
    description:
      'Get all 8 Elite Academy subject books at a discounted price for complete PSSSB and Punjab government exam preparation in one bundle.',
    changefreq: 'monthly',
    priority: 0.8,
    breadcrumb: 'Complete Book Pack',
    schemaType: 'product',
  },
  {
    path: '/without-polity-pack',
    title: 'All Books Except Polity Pack | Elite Academy',
    description:
      'Get 7 Elite Academy subject books (excluding Polity) at a discounted bundle price for PSSSB and Punjab government exam preparation.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'Books Without Polity Pack',
    schemaType: 'product',
  },
  {
    path: '/test-series',
    title: 'Punjab Government Exam Test Series | Elite Academy',
    description:
      'Daily test series for PSSSB, Punjab Police, Patwari and Punjab government exams with subject-wise mocks, full-length tests and performance analysis.',
    changefreq: 'weekly',
    priority: 0.85,
    breadcrumb: 'Test Series',
  },
  {
    path: '/weekly-test',
    title: 'Weekly Test Series for Punjab Exams | Elite Academy',
    description:
      'Join Elite Academy weekly test series for Punjab government exams — weekly mock tests, detailed solutions, analytics and performance tracking.',
    changefreq: 'weekly',
    priority: 0.85,
    breadcrumb: 'Weekly Test Series',
  },
  {
    path: '/sectional-test-series',
    title: 'Sectional Test Series for Punjab Exams | Elite Academy',
    description:
      'Sectional test series for PSSSB and Punjab exams — Monday to Thursday sectional tests and Friday full mock tests in online and offline modes.',
    changefreq: 'weekly',
    priority: 0.85,
    breadcrumb: 'Sectional Test Series',
  },
  {
    path: '/punjabi-typing',
    title: 'Punjabi & English Typing Course for PSSSB | Elite Academy',
    description:
      'Punjabi and English typing training for PSSSB Clerk and Senior Assistant exams — speed building, accuracy practice and exam-pattern drills.',
    changefreq: 'monthly',
    priority: 0.8,
    breadcrumb: 'Punjabi Typing Course',
    schemaType: 'course',
  },
  {
    path: '/french-course',
    title: 'French Language Course for Canada PR | Elite Academy',
    description:
      'Learn French online with Elite Academy — structured 1-month and 3-month courses from basic to advanced level for Canada PR and immigration goals.',
    changefreq: 'monthly',
    priority: 0.75,
    breadcrumb: 'French Course',
    schemaType: 'course',
  },
  {
    path: '/excise-inspector',
    title: 'Excise Inspector Exam Strategy Session | Elite Academy',
    description:
      'Register for the Excise Inspector exam strategy session every Sunday — complete roadmap, expert guidance and focused preparation tips from Elite Academy.',
    changefreq: 'weekly',
    priority: 0.8,
    breadcrumb: 'Excise Inspector Strategy',
  },
  {
    path: '/pstet-course',
    title: 'PSTET & CTET 1 Month Crash Course | Elite Academy',
    description:
      'PSTET and CTET 1-month crash course with complete syllabus coverage, live Zoom classes and exam-focused preparation till the exam date.',
    changefreq: 'weekly',
    priority: 0.8,
    breadcrumb: 'PSTET & CTET Course',
    schemaType: 'course',
  },
  {
    path: '/mentorship',
    title: '1-on-1 Exam Mentorship Sessions | Elite Academy',
    description:
      'Book personalized 1-on-1 mentorship sessions with Elite Academy experts for competitive exam doubt solving, strategy and guided preparation.',
    changefreq: 'weekly',
    priority: 0.8,
    breadcrumb: 'Mentorship',
  },
  {
    path: '/digital-offline-demo',
    title: 'Digital Offline Demo Class Registration | Elite Academy',
    description:
      'Register for a digital offline demo class at Elite Academy Chandigarh or Fatehgarh Sahib. ₹500 demo fee refundable on same-day request after attendance.',
    changefreq: 'monthly',
    priority: 0.7,
    breadcrumb: 'Demo Class Registration',
  },
  {
    path: '/join-team',
    title: 'Careers at Elite Academy | Join Our Team',
    description:
      'Apply for Data Entry, Teacher and Content Creator roles at Elite Academy. Submit your resume and schedule an interview for Punjab exam coaching careers.',
    changefreq: 'monthly',
    priority: 0.6,
    breadcrumb: 'Join Our Team',
  },
  {
    path: '/contact-us',
    title: 'Contact Elite Academy | Punjab Exam Coaching Support',
    description:
      'Contact Elite Academy for questions about online coaching, books, test series and demo classes. Email, phone and branch details for Chandigarh and Fatehgarh Sahib.',
    changefreq: 'monthly',
    priority: 0.7,
    breadcrumb: 'Contact Us',
    schemaType: 'contact',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Elite Academy',
    description:
      'Read the Elite Academy privacy policy covering data collection, usage, cookies and user information for our government exam coaching platform.',
    changefreq: 'yearly',
    priority: 0.3,
    breadcrumb: 'Privacy Policy',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | Elite Academy',
    description:
      'Review Elite Academy terms and conditions for online coaching, books, test series, payments, sessions and platform usage policies.',
    changefreq: 'yearly',
    priority: 0.3,
    breadcrumb: 'Terms and Conditions',
  },
  {
    path: '/shipping-delivery-policy',
    title: 'Shipping & Delivery Policy | Elite Academy',
    description:
      'Elite Academy shipping and delivery policy for digital study material, e-books, test series access and online coaching service delivery.',
    changefreq: 'yearly',
    priority: 0.3,
    breadcrumb: 'Shipping & Delivery Policy',
  },
  {
    path: '/cancellation-and-refund-policy',
    title: 'Cancellation & Refund Policy | Elite Academy',
    description:
      'Elite Academy cancellation and refund policy for coaching programs, books, test series and other paid services on eliteacademy.pro.',
    changefreq: 'yearly',
    priority: 0.3,
    breadcrumb: 'Cancellation & Refund Policy',
  },
  ...getExamLandingPublicPages(),
];

export function getPageSeo(path) {
  return PUBLIC_PAGES.find((page) => page.path === path);
}

export function getCanonicalUrl(path) {
  if (!path || path === '/') {
    return SITE_URL;
  }
  return `${SITE_URL}${path}`;
}

/** Routes for vite-plugin-sitemap dynamicRoutes (excludes / to prevent duplicate homepage entry) */
export function getSitemapDynamicRoutes() {
  return PUBLIC_PAGES.filter((page) => page.path !== '/').map((page) => page.path);
}

export function getSitemapChangefreqMap() {
  return Object.fromEntries(PUBLIC_PAGES.map((page) => [page.path, page.changefreq]));
}

export function getSitemapPriorityMap() {
  return Object.fromEntries(PUBLIC_PAGES.map((page) => [page.path, page.priority]));
}

export function getSitemapPluginOptions() {
  const lastmod = new Date();

  return {
    hostname: SITE_URL,
    dynamicRoutes: getSitemapDynamicRoutes(),
    exclude: PRIVATE_ROUTES,
    changefreq: getSitemapChangefreqMap(),
    priority: getSitemapPriorityMap(),
    lastmod,
    generateRobotsTxt: true,
    robots: [
      {
        userAgent: '*',
        allow: '/',
        disallow: PRIVATE_ROUTES,
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: PRIVATE_ROUTES,
      },
    ],
  };
}
