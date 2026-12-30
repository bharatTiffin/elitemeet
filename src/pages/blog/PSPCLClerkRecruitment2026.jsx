import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageSeo from '../../components/PageSeo';
import { getFaqSchema, getOrganizationSchema } from '../../config/structuredData';
import { getCanonicalUrl } from '../../config/publicSeo';

const SLUG = 'pspcl-clerk-recruitment-2026';
const NOTICE_IMAGE = `/${SLUG}-notice.png`;
const VACANCY_IMAGE = `/${SLUG}-vacancy.png`;
const QUALIFICATION_IMAGE = `/${SLUG}-qualification.png`;
const FEE_IMAGE = `/${SLUG}-fee.png`;
const EXAM_IMAGE = `/${SLUG}-exam-pattern.png`;
const PDF_URL = `/${SLUG}-notification.pdf`;
const OFFICIAL_URL = 'https://www.pspcl.in';

const PHONE_PRIMARY = '7696954686';
const PHONE_SECONDARY = '9988414686';

const ANDROID_APP_URL = 'https://play.google.com/store/apps/details?id=com.johnnykhore.eliteacademy&hl=en_IN';
const IOS_APP_URL = 'https://apps.apple.com/in/app/elite-academy-mock-tests/id6746954938';

const PUBLISHED = '2026-12-24';
const HEADLINE = 'PSPCL Clerk Recruitment 2026: 450 Vacancies, Eligibility, Salary, Exam Pattern & Last Date (CRA 319/26)';

const post = {
  title: HEADLINE,
  description:
    'PSPCL Clerk Recruitment 2026 (CRA 319/2026): 450 Clerk vacancies in Punjab State Power Corporation. Apply online at pspcl.in from 29 December 2026 to 18 January 2027. Graduate eligibility, pay ₹19,900, fee, CBT exam pattern and typing test.',
  date: '24 December 2026',
  readingTime: '10 min read',
  author: 'Elite Academy Editorial Team',
  category: 'Punjab Government Recruitment',
  heroBadge: 'New Notice: 450 Clerk Posts',
  keywords: [
    'PSPCL Clerk Recruitment 2026',
    'PSPCL Clerk Vacancy 2026',
    'PSPCL CRA 319/26',
    'PSPCL Recruitment 2027',
    'PSPCL Clerk 450 Posts',
    'PSPCL Clerk Apply Online',
    'PSPCL Clerk Last Date 18 January 2027',
    'PSPCL Clerk Eligibility',
    'PSPCL Clerk Salary 19900',
    'PSPCL Clerk Exam Pattern',
    'PSPCL Clerk Syllabus',
    'PSPCL Clerk Typing Test',
    'PSPCL Clerk Notification PDF',
    'pspcl.in Recruitment',
    'Punjab Powercom Clerk Bharti',
    'ਪੀ.ਐਸ.ਪੀ.ਸੀ.ਐਲ ਕਲਰਕ ਭਰਤੀ 2026',
  ],
  tags: ['PSPCL Clerk Recruitment 2026', 'PSPCL Jobs', 'Punjab Government Clerk Jobs', 'CRA 319/26'],
};

const quickSummaryItems = [
  { label: 'Recruiting Body', value: 'PSPCL, Patiala', highlight: false },
  { label: 'Advertisement No.', value: 'CRA 319/2026', highlight: false },
  { label: 'Post', value: 'Clerk (Post Code 11)', highlight: true },
  { label: 'Total Vacancies', value: '450 Posts', highlight: true },
  { label: 'Apply Online From', value: '29 December 2026', highlight: true },
  { label: 'Last Date to Apply', value: '18 January 2027', highlight: true },
  { label: 'Pay', value: '₹19,900 (7th CPC minimum)', highlight: false },
  { label: 'Qualification', value: 'Graduate + Computer course + Punjabi', highlight: false },
];

const importantDates = [
  { event: 'Advertisement Date', date: '23 December 2026' },
  { event: 'Online Registration & Fee Deposit Starts', date: '29 December 2026' },
  { event: 'Last Date to Submit Online Application', date: '18 January 2027' },
  { event: 'Last Date to Deposit Fee', date: '23 January 2027' },
  { event: 'Age Counted As On', date: '1 January 2026' },
  { event: 'Online Exam Date', date: 'To be announced on www.pspcl.in' },
];

// [category, backlog, new, total, reserved for women]
const vacancyRows = [
  ['General', 0, 171, 171, 48],
  ['Economically Weaker Section (EWS)', 0, 44, 44, 14],
  ['SC — Mazhabi / Balmiki', 0, 39, 39, 17],
  ['SC (Mazhabi / Balmiki) — Ex-Servicemen Self/Dependent', 0, 14, 14, 0],
  ['SC (Mazhabi / Balmiki) — Sports Person', 0, 2, 2, 0],
  ['SC — Others', 0, 42, 42, 18],
  ['SC (Others) — Ex-Servicemen Self/Dependent', 0, 9, 9, 0],
  ['SC (Others) — Sports Person', 0, 3, 3, 0],
  ['Backward Class (BC)', 1, 44, 45, 27],
  ['BC — Ex-Servicemen Self/Dependent', 3, 9, 12, 0],
  ['Ex-Servicemen Self/Dependent', 0, 31, 31, 17],
  ['PwD — Blindness and Low Vision', 0, 5, 5, 2],
  ['PwD — Deaf and Hard of Hearing', 3, 4, 7, 4],
  ['PwD — Orthopaedically Handicapped', 0, 4, 4, 2],
  ['PwD — Intellectual / Mental Illness / Multiple', 4, 5, 9, 4],
  ['Sports Person (General)', 0, 9, 9, 4],
  ['Freedom Fighter', 0, 4, 4, 2],
];

const ageRows = [
  { cat: 'General', limit: '18 to 37 years' },
  { cat: 'Scheduled Caste and Backward Class', limit: '5 years over the normal maximum (up to 42 years)' },
  { cat: 'Physically Handicapped', limit: '10 years over the normal maximum (up to 47 years)' },
  { cat: 'Widows, divorced / separated / deserted women, and wives of military personnel (as listed in the notice)', limit: 'Up to 40 years' },
  { cat: 'Ex-Servicemen of Punjab', limit: 'Military service is deducted from actual age; the result may exceed the prescribed maximum by up to 3 years' },
  { cat: 'Serving PSPCL / PSTCL / Punjab Government employees', limit: 'Relaxation to the extent of service rendered' },
];

const feeRows = [
  { cat: 'All categories except SC and PwD', fee: '₹1,200', gst: '₹216', total: '₹1,416' },
  { cat: 'Scheduled Caste / Person with Disability', fee: '₹750', gst: '₹135', total: '₹885' },
];

const part2Rows = [
  ['Logical Reasoning', 20],
  ['Punjabi Language Knowledge', 20],
  ['Basic Computer Knowledge', 20],
  ['General Knowledge', 20],
  ['General English', 10],
  ['Quantitative Aptitude', 10],
];

const prepSubjects = [
  { icon: '📘', label: 'Punjabi Language' },
  { icon: '🧩', label: 'Logical Reasoning' },
  { icon: '💻', label: 'Computer Knowledge' },
  { icon: '📖', label: 'General Knowledge' },
  { icon: '🇬🇧', label: 'General English' },
  { icon: '➗', label: 'Quantitative Aptitude' },
  { icon: '⌨️', label: 'English Typing (30 WPM)' },
  { icon: '✍️', label: 'Punjabi Typing (30 WPM)' },
];

const applySteps = [
  'Go to www.pspcl.in, open the "Recruitment" tab and click "Recruitment of Clerks in PSPCL against CRA 319/2026".',
  'Click "New Registration", enter the post applied, your name and date of birth, then verify the OTP sent to your email and mobile.',
  'Fill in the application form. Upload your photograph (150 × 200 px, 20–50 KB) and signature in black ink (140 × 60 px, 10–20 KB) in JPG/JPEG.',
  'Use "Save and Preview" to check every detail, especially category and sub-category. You cannot edit anything after clicking "Submit".',
  'Pay the fee online through the SBI payment gateway (internet banking, credit card or debit card) and print the payment receipt.',
  'Log in again as "Registered Applicant", confirm the fee status shows paid, and print the application form. No copy is sent by email.',
];

const documentsChecklist = [
  "Bachelor's degree and marksheets",
  '120-hour computer course certificate or DOEACC "O" level certificate (not needed if you studied a computer subject in your degree)',
  'Matriculation certificate showing Punjabi passed',
  'Proof of Punjab domicile for any reserved category or women reservation',
  'Category certificate: SC/BC/EWS, Ex-Servicemen (District Sainik Welfare Officer), PwD (Civil Surgeon), Freedom Fighter (Deputy Commissioner) or Sports Gradation (Director Sports, Punjab)',
  'EWS: Income and Asset Certificate for FY 2025-26, valid for 2026-27',
  'No Objection Certificate if you work in a government, semi-government, public sector or cooperative organisation',
  'Printed application form, fee receipt, and one self-attested photocopy of all documents',
];

const faqs = [
  {
    question: 'What is PSPCL Clerk Recruitment 2026?',
    answer:
      'Punjab State Power Corporation Limited (PSPCL), owned by the Government of Punjab, has advertised 450 Clerk vacancies under CRA 319/2026, dated 23 December 2026. Applications are online only at www.pspcl.in.',
  },
  {
    question: 'How many vacancies are there in PSPCL Clerk Recruitment?',
    answer:
      'There are 450 posts: 439 new vacancies and 11 backlog vacancies. Of these, 171 are General and 159 of the total are reserved for women of Punjab domicile. PSPCL can increase or decrease the number.',
  },
  {
    question: 'When does the PSPCL Clerk online application start?',
    answer: 'Online registration and fee deposit start on 29 December 2026.',
  },
  {
    question: 'What is the last date to apply for PSPCL Clerk 2026?',
    answer:
      'The last date to submit the online application is 18 January 2027. The last date to deposit the fee is 23 January 2027, but PSPCL advises paying when you submit the form.',
  },
  {
    question: 'What qualification is required for PSPCL Clerk?',
    answer:
      "A Bachelor's degree from a recognised university, a computer course of at least 120 hours (or DOEACC O level), and Punjabi passed up to matric standard. Candidates with a computer/IT degree, or a computer subject in any semester, do not need the separate course certificate.",
  },
  {
    question: 'What is the age limit for PSPCL Clerk 2026?',
    answer:
      'You must be at least 18 and not more than 37 years old as on 1 January 2026. SC and BC candidates get 5 years of relaxation, physically handicapped candidates get 10 years, and widows and certain other women can apply up to 40 years.',
  },
  {
    question: 'What is the salary of a PSPCL Clerk?',
    answer:
      'The minimum admissible pay is ₹19,900. During the probation period (3 years) only this amount is paid, without grade pay, dearness allowance or increments, apart from travelling allowance and medical reimbursement as entitled.',
  },
  {
    question: 'What is the application fee?',
    answer:
      'SC and PwD candidates pay ₹885 and all others pay ₹1,416, including 18% GST. Bank charges are extra if applicable. The fee is non-refundable.',
  },
  {
    question: 'What is the PSPCL Clerk exam pattern?',
    answer:
      'A computer based test in two parts. Part-I is a qualifying Punjabi test of 50 questions (25 marks needed, no negative marking). Part-II has 100 questions of 1 mark each with 0.25 negative marking. The notice gives the duration as 3 hours.',
  },
  {
    question: 'What are the minimum qualifying marks in Part-II?',
    answer:
      'General category candidates need 45% and reserved category candidates need 35%. Merit is prepared from Part-II marks only.',
  },
  {
    question: 'Is there a typing test for PSPCL Clerk?',
    answer:
      'Yes. You must pass English and Punjabi typing tests at a minimum speed of 30 words per minute within the probation period. Relaxation for persons with disabilities follows Punjab Government notifications.',
  },
  {
    question: 'When is the PSPCL Clerk exam?',
    answer:
      'The exam date is not announced yet. It will be published on www.pspcl.in. Test centres are tentatively in Punjab or Chandigarh.',
  },
  {
    question: 'Can candidates from outside Punjab apply?',
    answer:
      'Reservation, including women reservation, is available only to Punjab domicile applicants. The notice does not list a separate fee or post quota for other states, so read the official advertisement before applying.',
  },
  {
    question: 'Who do I contact if I have a problem with the online application?',
    answer:
      'Email helpdesk-recruitment@pspcl.in and quote your registration number. If you are unable to register, you can visit the office of the Deputy Secretary/Recruitment, PSPCL Head Office, The Mall, Patiala.',
  },
];

const tocItems = [
  { id: 'overview', title: 'PSPCL Clerk 2026 – Overview' },
  { id: 'notice', title: 'Official Notice (CRA 319/2026)' },
  { id: 'dates', title: 'Important Dates' },
  { id: 'vacancies', title: 'Category-wise Vacancies (450 Posts)' },
  { id: 'eligibility', title: 'Eligibility & Qualification' },
  { id: 'age', title: 'Age Limit & Relaxation' },
  { id: 'salary', title: 'Pay & Probation' },
  { id: 'fee', title: 'Application Fee' },
  { id: 'exam-pattern', title: 'Exam Pattern (CBT)' },
  { id: 'selection-process', title: 'Selection Process & Merit' },
  { id: 'how-to-apply', title: 'How to Apply Online' },
  { id: 'documents', title: 'Documents Required' },
  { id: 'instructions', title: 'Important Instructions' },
  { id: 'preparation', title: 'How to Prepare' },
  { id: 'batch', title: 'Prepare With Elite Academy' },
  { id: 'faq', title: 'Frequently Asked Questions' },
];

const relatedLinks = [
  {
    title: 'Latest Govt Vacancies January 2027 (2425 Posts)',
    path: '/blog/latest-government-vacancies-january-2027',
    description: 'UIIC, NABARD, PSPCL, OICL, SEBI and PSTCL with last dates.',
  },
  {
    title: 'Punjab Master Cadre Recruitment 2026 (5051 Posts)',
    path: '/blog/punjab-master-cadre-recruitment-2026',
    description: 'Subject-wise vacancy list and detailed advertisement date.',
  },
  {
    title: 'Punjab Clerk Recruitment 2026 (SSSB)',
    path: '/blog/punjab-clerk-recruitment-2026',
    description: 'SSS Board Advertisement 02/2026 for Clerk (Common Cadre) vacancies.',
  },
  {
    title: 'PPSC Senior Assistant Exam Postponed (New Date 17 Jan 2027)',
    path: '/blog/ppsc-senior-assistant-exam-postponed-2026',
    description: 'Revised PPSC Senior Assistant exam date and official notice.',
  },
  {
    title: 'SSSB Group C Recruitment 2026',
    path: '/blog/sssb-group-c-recruitment-2026',
    description: 'CET-based Group C recruitment for Clerk and other posts.',
  },
  {
    title: 'Punjabi & English Typing Course',
    path: '/punjabi-typing',
    description: 'Build the 30 WPM English and Punjabi typing speed required for PSPCL Clerk.',
  },
  {
    title: 'Online Coaching',
    path: '/online-coaching',
    description: 'Live classes, recorded lectures, mock tests and study material.',
  },
  {
    title: 'Test Series',
    path: '/test-series',
    description: 'Practise timed mock tests with negative marking.',
  },
];

const cardClass = 'rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-black/20';
const ctaCardClass =
  'rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-slate-950/80 p-6 shadow-xl shadow-black/20';
const thClass = 'border border-slate-700 px-4 py-3 font-semibold';
const tdClass = 'border border-slate-800 px-4 py-3 text-slate-300';
const primaryBtn = 'rounded-full bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-500';
const ghostBtn = 'rounded-full border border-white/10 px-5 py-2.5 font-semibold text-slate-200 transition hover:bg-white/10';
const linkClass = 'font-semibold text-blue-300 underline hover:text-blue-200';
const listClass = 'mt-4 ml-5 list-disc space-y-2 text-[1rem] leading-8 text-slate-300';
const appBtn =
  'inline-flex min-w-[160px] items-center justify-center rounded-2xl border border-white/10 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700';

function ImageCard({ src, alt, caption, onOpen }) {
  return (
    <figure className="space-y-2">
      <button
        type="button"
        onClick={() => onOpen(src, alt)}
        style={{ cursor: 'zoom-in' }}
        className="mx-auto flex w-full max-w-[600px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200/10 bg-white p-3 shadow-lg shadow-black/20 transition hover:shadow-xl hover:shadow-black/30"
        aria-label={`Open ${alt} in full size`}
      >
        <img src={src} alt={alt} title={alt} loading="lazy" className="mx-auto h-auto w-full object-contain" />
      </button>
      <figcaption className="text-center text-sm text-slate-500">{caption} — click to view in full size</figcaption>
    </figure>
  );
}

function Phones() {
  return (
    <>
      <a href={`tel:+91${PHONE_PRIMARY}`} className={linkClass}>{PHONE_PRIMARY}</a> or{' '}
      <a href={`tel:+91${PHONE_SECONDARY}`} className={linkClass}>{PHONE_SECONDARY}</a>
    </>
  );
}

function Table({ head, children }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-slate-800/70 text-slate-100">
            {head.map((h) => (
              <th key={h} className={thClass}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export default function PSPCLClerkRecruitment2026() {
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && lightbox) setLightbox(null);
    };
    if (lightbox) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [lightbox]);

  const canonicalUrl = getCanonicalUrl(`/blog/${SLUG}`);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: `${getCanonicalUrl('/')}${NOTICE_IMAGE}`,
    author: { '@type': 'Organization', name: 'Elite Academy' },
    publisher: { '@type': 'Organization', name: 'Elite Academy', url: getCanonicalUrl('/') },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    keywords: post.keywords.join(', '),
    articleSection: post.category,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: post.title,
    url: canonicalUrl,
    description: post.description,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
  };

  const faqSchema = getFaqSchema(faqs);
  const organizationSchema = getOrganizationSchema();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: canonicalUrl }).catch(() => {});
    } else {
      navigator.clipboard.writeText(canonicalUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const openImage = (src, alt) => setLightbox({ src, alt });

  return (
    <>
      <PageSeo
        path={`/blog/${SLUG}`}
        titleOverride={HEADLINE}
        descriptionOverride={post.description}
        keywords={post.keywords.join(', ')}
        imageUrl={NOTICE_IMAGE}
        publishedTime={PUBLISHED}
        modifiedTime={PUBLISHED}
        author={post.author}
        publisher="Elite Academy"
        article
        section={post.category}
        tags={post.tags}
        extraSchema={[articleSchema, faqSchema, webPageSchema, organizationSchema].filter(Boolean)}
      />

      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.2),_transparent_45%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400" id="breadcrumb">
            <div className="flex flex-wrap items-center gap-2">
              <Link to="/" className="hover:text-blue-300">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-blue-300">Blog</Link>
              <span>/</span>
              <span className="text-slate-200">PSPCL Clerk Recruitment 2026</span>
            </div>
          </nav>

          <header className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_0.8fr] lg:items-start">
            <div className="space-y-5">
              <span className="inline-flex w-fit items-center rounded-full border border-blue-400/40 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-200">
                {post.heroBadge}
              </span>
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{HEADLINE}</h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-300">{post.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span>By {post.author}</span>
                <span>•</span>
                <time dateTime={PUBLISHED}>Published: {post.date}</time>
                <span>•</span>
                <span>{post.readingTime}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={handleShare} aria-label="Share this article" className={ghostBtn}>
                  {copied ? 'Link copied' : 'Share this article'}
                </button>
                <a href="#how-to-apply" className={primaryBtn}>How to Apply</a>
                <a href={PDF_URL} target="_blank" rel="noreferrer" className={ghostBtn}>Download Notification PDF</a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/20">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => openImage(NOTICE_IMAGE, 'PSPCL Clerk Recruitment 2026 official notice CRA 319/2026')}
                  style={{ cursor: 'zoom-in' }}
                  className="mx-auto flex w-full max-w-[460px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200/10 bg-white p-3 shadow-lg shadow-black/20 transition hover:shadow-xl hover:shadow-black/30"
                  aria-label="Open PSPCL Clerk Recruitment 2026 notice image in full size"
                >
                  <img
                    src={NOTICE_IMAGE}
                    alt="PSPCL Clerk Recruitment 2026 notice showing 450 vacancies and important dates"
                    title="PSPCL Clerk Recruitment 2026 — CRA 319/2026"
                    loading="eager"
                    width={1242}
                    height={1134}
                    className="mx-auto h-auto w-full object-contain"
                  />
                </button>
                <p className="text-center text-sm text-slate-500">Click to view in full size</p>
                <p className="text-sm leading-6 text-slate-400">
                  Official notice — Punjab State Power Corporation Limited, CRA 319/2026, dated 23 December 2026.
                </p>
              </div>
            </div>
          </header>

          <section className={cardClass} aria-label="Recruitment details at a glance" id="overview">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">Quick Overview</p>
            <h2 className="text-2xl font-semibold text-white">PSPCL Clerk Recruitment 2026 at a Glance</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {quickSummaryItems.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border p-4 ${
                    item.highlight ? 'border-blue-400/50 bg-blue-600/10' : 'border-white/10 bg-slate-900/70'
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
                  <p className={`mt-2 text-lg font-semibold ${item.highlight ? 'text-blue-300' : 'text-white'}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.8fr_0.8fr]">
            <article className="min-w-0 space-y-8">
              <section className={cardClass}>
                <h2 className="text-xl font-semibold text-white">Table of Contents</h2>
                <ol className="mt-4 list-inside list-decimal space-y-2 text-sm text-slate-400">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="transition hover:text-blue-300">{item.title}</a>
                    </li>
                  ))}
                </ol>
              </section>

              <section className={ctaCardClass}>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">PSPCL Clerk Exam Preparation Subjects</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">
                  A two-part computer based test, followed by typing tests in English and Punjabi during probation.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {prepSubjects.map((subject) => (
                    <div key={subject.label} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-3">
                      <span className="text-xl" aria-hidden="true">{subject.icon}</span>
                      <span className="text-sm font-medium text-slate-200">{subject.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                  <p className="text-sm font-semibold text-slate-200 sm:text-base">Want structured preparation for the PSPCL Clerk exam?</p>
                  <Link to="/online-coaching" className={`mt-4 inline-block ${primaryBtn}`}>View Courses &amp; Enroll Online →</Link>
                </div>
              </section>

              <section id="introduction" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Introduction</h2>
                <div className="mt-4 space-y-4 text-[1rem] leading-8 text-slate-300">
                  <p>
                    <strong className="text-white">Punjab State Power Corporation Limited (PSPCL)</strong>, the power
                    generation and distribution company owned by the Government of Punjab, has released advertisement{' '}
                    <strong className="text-white">CRA 319/2026</strong> for the direct recruitment of{' '}
                    <strong className="text-white">450 Clerks</strong>.
                  </p>
                  <p>
                    Online applications open on <strong className="text-white">29 December 2026</strong> and close on{' '}
                    <strong className="text-white">18 January 2027</strong> at <strong className="text-white">www.pspcl.in</strong>.
                    Graduates with the required computer qualification and matric-level Punjabi can apply.
                  </p>
                  <p>
                    Selection is based on an online test: a qualifying Punjabi paper and a 100-mark main paper, followed by
                    document checking. This is PSPCL&apos;s own recruitment, separate from the SSSB Clerk exam.
                  </p>
                </div>
              </section>

              <section className={ctaCardClass}>
                <p className="text-base leading-7 text-slate-200">
                  <strong className="text-white">450 Clerk vacancies in PSPCL.</strong> Begin your preparation today. Call{' '}
                  <Phones /> to know more.
                </p>
              </section>

              <section id="notice" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Official Notice: PSPCL CRA 319/2026</h2>
                <p className="mt-4 leading-8 text-slate-300">
                  The first page of the advertisement shows the post, the number of vacancies and the application dates.
                </p>
                <div className="mt-6">
                  <ImageCard src={NOTICE_IMAGE} alt="PSPCL CRA 319/2026 advertisement for 450 Clerk posts" caption="First page of the official PSPCL advertisement" onOpen={openImage} />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={PDF_URL} target="_blank" rel="noreferrer" className={primaryBtn}>Download Official Notification PDF</a>
                  <a href={OFFICIAL_URL} target="_blank" rel="noreferrer" className={ghostBtn}>Official Website: pspcl.in</a>
                </div>
              </section>

              <section id="dates" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">PSPCL Clerk 2026: Important Dates</h2>
                <Table head={['Event', 'Date']}>
                  {importantDates.map((row) => (
                    <tr key={row.event} className="odd:bg-slate-900/50">
                      <td className={tdClass}>{row.event}</td>
                      <td className={`${tdClass} font-semibold text-slate-200`}>{row.date}</td>
                    </tr>
                  ))}
                </Table>
                <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-500/5 p-5">
                  <p className="leading-7 text-amber-100/90">
                    <strong className="text-amber-300">Deadline alert:</strong> submit your form by{' '}
                    <strong>18 January 2027</strong>. 23 January 2027 is only for depositing the fee. An application without
                    the fee is rejected.
                  </p>
                </div>
              </section>

              <section id="vacancies" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">PSPCL Clerk Vacancy 2026: Category-wise Details</h2>
                <p className="mt-4 leading-8 text-slate-300">
                  There are <strong className="text-white">450 posts</strong> (439 new and 11 backlog), of which{' '}
                  <strong className="text-white">159 are reserved for women</strong>. The women&apos;s figure is part of the
                  total, not in addition to it.
                </p>
                <Table head={['Category', 'Backlog', 'New', 'Total', 'Reserved for Women (out of Total)']}>
                  {vacancyRows.map(([cat, backlog, fresh, total, women]) => (
                    <tr key={cat} className="odd:bg-slate-900/50">
                      <td className={tdClass}>{cat}</td>
                      <td className={tdClass}>{backlog}</td>
                      <td className={tdClass}>{fresh}</td>
                      <td className={`${tdClass} font-semibold text-slate-200`}>{total}</td>
                      <td className={tdClass}>{women}</td>
                    </tr>
                  ))}
                  <tr className="bg-blue-600/10">
                    {['Total', '11', '439', '450', '159'].map((v) => (
                      <td key={v} className={`${tdClass} font-semibold text-white`}>{v}</td>
                    ))}
                  </tr>
                </Table>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Vimukt Jati and Bazigar candidates can apply against the SC (Others) category. If no eligible woman is
                  available for a reserved post, it is filled from the same category. PSPCL may change the number of vacancies.
                </p>
                <div className="mt-6">
                  <ImageCard src={VACANCY_IMAGE} alt="PSPCL Clerk 2026 category-wise vacancy table" caption="Category-wise vacancy table (rows 1 to 10) from the notice" onOpen={openImage} />
                </div>
              </section>

              <section className={ctaCardClass}>
                <p className="text-base leading-7 text-slate-200">
                  <strong className="text-white">English and Punjabi typing at 30 WPM is compulsory.</strong> Build your speed
                  with the <Link to="/punjabi-typing" className={linkClass}>Punjabi &amp; English typing course</Link> and
                  practise the online test with our <Link to="/test-series" className={linkClass}>mock tests</Link>.
                </p>
              </section>

              <section id="eligibility" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">PSPCL Clerk Eligibility 2026: Qualification</h2>
                <ul className={listClass}>
                  <li>A <strong className="text-white">Bachelor&apos;s degree</strong> from a recognised university or institution.</li>
                  <li>A course of at least <strong className="text-white">120 hours</strong> in Office productivity or Desktop Publishing from a government-recognised or ISO 9001 certified institution, <strong className="text-white">or</strong> a DOEACC &quot;O&quot; level equivalent course.</li>
                  <li>The computer certificate is not needed if you have a graduation or post-graduation degree in Computers/IT, or studied a computer subject in any semester.</li>
                  <li><strong className="text-white">Punjabi passed</strong> up to matric standard.</li>
                  <li>English and Punjabi typing tests at 30 WPM must be passed within the probation period.</li>
                </ul>
                <p className="mt-4 leading-8 text-slate-300">
                  You must hold these qualifications by the last day of the month in which applications close, which is{' '}
                  <strong className="text-white">31 January 2027</strong>. This date stays fixed even if the last date to apply
                  is extended into a later month. Final-year candidates can write &quot;Result Awaited&quot; in the form.
                </p>
                <div className="mt-6">
                  <ImageCard src={QUALIFICATION_IMAGE} alt="PSPCL Clerk 2026 educational qualification table" caption="Qualification table from the notice" onOpen={openImage} />
                </div>
              </section>

              <section id="age" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Age Limit &amp; Relaxation</h2>
                <p className="mt-4 leading-8 text-slate-300">
                  Age is counted as on <strong className="text-white">1 January 2026</strong>, as stated in the notice.
                </p>
                <Table head={['Category', 'Age Limit']}>
                  {ageRows.map((row) => (
                    <tr key={row.cat} className="odd:bg-slate-900/50">
                      <td className={tdClass}>{row.cat}</td>
                      <td className={`${tdClass} font-semibold text-slate-200`}>{row.limit}</td>
                    </tr>
                  ))}
                </Table>
                <p className="mt-3 text-sm text-slate-400">
                  Reservation is available to Punjab domicile applicants only. EWS applies to family income below ₹8 lakh a year.
                </p>
              </section>

              <section id="salary" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">PSPCL Clerk Salary and Probation</h2>
                <div className="mt-4 space-y-4 text-[1rem] leading-8 text-slate-300">
                  <p>
                    The minimum admissible pay under the 7th CPC pay matrix is <strong className="text-white">₹19,900</strong>.
                  </p>
                  <p>
                    The probation period is <strong className="text-white">3 years</strong> (or as per Punjab Government
                    instructions). During probation only the minimum pay is given, with no grade pay, dearness allowance or
                    increment, apart from travelling allowance and medical reimbursement as entitled.
                  </p>
                </div>
              </section>

              <section id="fee" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">PSPCL Clerk Application Fee</h2>
                <Table head={['Category', 'Fee', 'GST 18%', 'Total']}>
                  {feeRows.map((row) => (
                    <tr key={row.cat} className="odd:bg-slate-900/50">
                      <td className={tdClass}>{row.cat}</td>
                      <td className={tdClass}>{row.fee}</td>
                      <td className={tdClass}>{row.gst}</td>
                      <td className={`${tdClass} font-semibold text-slate-200`}>{row.total}</td>
                    </tr>
                  ))}
                </Table>
                <p className="mt-4 text-slate-300">Online payment only. Bank charges are extra if applicable. The fee is non-refundable.</p>
                <div className="mt-6">
                  <ImageCard src={FEE_IMAGE} alt="PSPCL Clerk 2026 application fee table" caption="Fee table from the notice" onOpen={openImage} />
                </div>
              </section>

              <section id="exam-pattern" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">PSPCL Clerk Exam Pattern 2026</h2>
                <h3 className="mt-4 text-lg font-semibold text-white">Part-I: Punjabi Language (qualifying)</h3>
                <p className="mt-2 leading-8 text-slate-300">
                  50 multiple-choice questions of 1 mark each, with no negative marking. You need at least{' '}
                  <strong className="text-white">25 marks (50%)</strong>, otherwise you are not considered, whatever you score
                  in Part-II.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-white">Part-II: Main paper (100 marks)</h3>
                <Table head={['Subject', 'Questions / Marks']}>
                  {part2Rows.map(([subject, count]) => (
                    <tr key={subject} className="odd:bg-slate-900/50">
                      <td className={tdClass}>{subject}</td>
                      <td className={`${tdClass} font-semibold text-slate-200`}>{count}</td>
                    </tr>
                  ))}
                  <tr className="bg-blue-600/10">
                    <td className={`${tdClass} font-semibold text-white`}>Total</td>
                    <td className={`${tdClass} font-semibold text-white`}>100</td>
                  </tr>
                </Table>
                <ul className={listClass}>
                  <li><strong className="text-white">Negative marking:</strong> 0.25 mark for every wrong answer in Part-II.</li>
                  <li><strong className="text-white">Language:</strong> Part-II is bilingual (English / Punjabi).</li>
                  <li><strong className="text-white">Duration:</strong> 3 hours (180 minutes), as stated in the notice.</li>
                  <li><strong className="text-white">Minimum qualifying marks in Part-II:</strong> 45% for General and 35% for reserved categories.</li>
                </ul>
                <div className="mt-6">
                  <ImageCard src={EXAM_IMAGE} alt="PSPCL Clerk 2026 exam scheme Part-I and Part-II" caption="Exam scheme from the notice" onOpen={openImage} />
                </div>
              </section>

              <section id="selection-process" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Selection Process &amp; Merit List</h2>
                <ol className="mt-4 ml-5 list-decimal space-y-2 leading-8 text-slate-300">
                  <li><strong className="text-white">Online computer based test</strong> (Part-I and Part-II).</li>
                  <li><strong className="text-white">Merit list</strong> based on Part-II marks, after qualifying Part-I.</li>
                  <li><strong className="text-white">Document checking</strong> in person, with originals. A second and final chance is given if you miss the first date.</li>
                  <li><strong className="text-white">Appointment</strong> according to merit and vacancies. You get 21 days to join, followed by one final notice of up to 21 days.</li>
                </ol>
                <div className="mt-4 space-y-4 leading-8 text-slate-300">
                  <p><strong className="text-white">Tie-breaker:</strong> the older candidate ranks higher.</p>
                  <p><strong className="text-white">Answer key:</strong> the question paper and answer key are published on pspcl.in and objections can be filed.</p>
                  <p><strong className="text-white">Normalization:</strong> applied if the exam is held in more than one shift.</p>
                  <p><strong className="text-white">Sports category:</strong> its final merit is prepared by the Director Sports, Punjab. Upload your Sports Gradation Certificate with the online form.</p>
                  <p><strong className="text-white">Waiting list:</strong> the selection panel is valid for one year from approval of the first panel.</p>
                </div>
              </section>

              <section id="how-to-apply" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">How to Apply Online for PSPCL Clerk 2026</h2>
                <ol className="mt-4 ml-5 list-decimal space-y-3 text-[1rem] leading-8 text-slate-300">
                  {applySteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={OFFICIAL_URL} target="_blank" rel="noreferrer" className={primaryBtn}>Go to pspcl.in</a>
                  <a href={PDF_URL} target="_blank" rel="noreferrer" className={ghostBtn}>Download Notification PDF</a>
                </div>
              </section>

              <section id="documents" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Documents Required</h2>
                <ul className={listClass}>
                  {documentsChecklist.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </section>

              <section id="instructions" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Important Instructions &amp; Reasons for Rejection</h2>
                <ul className={listClass}>
                  <li>Choose your category and sub-category carefully. It <strong className="text-white">cannot be changed</strong>, and a wrong category leads to rejection.</li>
                  <li>Applications without the fee are rejected.</li>
                  <li>If you submit more than one application, only the latest application number is considered, and fees are not transferred between them.</li>
                  <li>Offline or paper applications are not accepted.</li>
                  <li>Bring only your admit card and photo ID to the exam. Phones, bags, electronics and ornaments are banned.</li>
                  <li>False or forged information cancels the candidature at any stage, even after joining, and can lead to legal action.</li>
                  <li>Keep the same email ID and mobile number active throughout the recruitment.</li>
                  <li>No TA/DA is paid for document checking.</li>
                </ul>
              </section>

              <section id="preparation" className={ctaCardClass}>
                <h2 className="text-2xl font-semibold text-white">How to Prepare for the PSPCL Clerk Exam</h2>
                <div className="mt-3 space-y-4 leading-8 text-slate-300">
                  <p>
                    Reasoning, Punjabi, Computer and General Knowledge carry 80 of the 100 marks in Part-II, so give them most
                    of your time. Do not ignore Part-I: a score below 25 ends your chance.
                  </p>
                  <p>
                    Practise timed mock tests to control the 0.25 negative marking, revise Punjabi grammar regularly, and start
                    typing practice in both languages early.
                  </p>
                </div>
              </section>

              <section id="batch" className={ctaCardClass}>
                <h2 className="text-2xl font-semibold text-white">Prepare for PSPCL Clerk 2026 With Elite Academy</h2>
                <ul className={listClass}>
                  <li><Link to="/psssb-coaching" className={linkClass}>Punjab Government exam preparation</Link> — classroom and online batches</li>
                  <li><Link to="/online-coaching" className={linkClass}>Online coaching</Link> for candidates across Punjab</li>
                  <li><Link to="/test-series" className={linkClass}>Mock tests</Link> with performance analysis</li>
                  <li><Link to="/punjabi-typing" className={linkClass}>Punjabi &amp; English typing course</Link> for the 30 WPM tests</li>
                </ul>
                <p className="mt-4 leading-7 text-slate-200">Call <Phones /> for details on batches and mock tests.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`tel:+91${PHONE_PRIMARY}`} className={primaryBtn}>Call {PHONE_PRIMARY}</a>
                  <Link to="/online-coaching" className={ghostBtn}>Join Online Coaching</Link>
                  <Link to="/punjabi-typing" className={ghostBtn}>Join Typing Course</Link>
                </div>
              </section>

              <section className={cardClass}>
                <h2 className="text-xl font-semibold text-white">Practise on the Elite Academy App</h2>
                <p className="mt-3 leading-8 text-slate-300">Punjab government exam mock tests and practice resources on your phone.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={ANDROID_APP_URL} target="_blank" rel="noreferrer" className={appBtn}>Download on Android</a>
                  <a href={IOS_APP_URL} target="_blank" rel="noreferrer" className={appBtn}>Download on iPhone</a>
                </div>
              </section>

              <section className={cardClass}>
                <h2 className="text-xl font-semibold text-white">PSPCL Recruitment Helpdesk</h2>
                <p className="mt-3 leading-8 text-slate-300">
                  For online application problems, email <strong className="text-white">helpdesk-recruitment@pspcl.in</strong> with
                  your registration number. If you cannot register, visit the office of the Deputy Secretary/Recruitment, PSPCL
                  Head Office, The Mall, Patiala.
                </p>
              </section>

              <section id="faq" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Frequently Asked Questions</h2>
                <div className="mt-6 space-y-3">
                  {faqs.map((faq) => (
                    <details key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                      <summary className="cursor-pointer text-base font-medium text-white">{faq.question}</summary>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className={cardClass}>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">Continue preparing</p>
                <h2 className="text-2xl font-semibold text-white">Related Resources</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {relatedLinks.map((link) => (
                    <Link key={link.path} to={link.path} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition hover:border-blue-400/50 hover:bg-slate-800/70">
                      <h3 className="text-lg font-semibold text-white">{link.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">{link.description}</p>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl border border-blue-400/40 bg-blue-600/10 p-8 text-center shadow-xl shadow-black/20">
                <h2 className="text-2xl font-semibold text-white">Targeting PSPCL Clerk? Apply by 18 January 2027 and start preparing today.</h2>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a href={`tel:+91${PHONE_PRIMARY}`} className={primaryBtn}>Call {PHONE_PRIMARY}</a>
                  <a href={`tel:+91${PHONE_SECONDARY}`} className={ghostBtn}>Call {PHONE_SECONDARY}</a>
                </div>
              </section>

              <div className="rounded-2xl border border-white/5 bg-slate-900/30 px-6 py-4 text-sm text-slate-500">
                <p>
                  <span className="font-semibold text-slate-400">Last updated:</span> {post.date}, based on PSPCL advertisement
                  CRA 319/2026 dated 23 December 2026. Elite Academy is not affiliated with PSPCL; verify all details on the
                  official website, www.pspcl.in, before applying.
                </p>
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
              <section className={cardClass}>
                <h2 className="text-lg font-semibold text-white">On this page</h2>
                <ol className="mt-4 list-inside list-decimal space-y-2 text-sm text-slate-400">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="transition hover:text-blue-300">{item.title}</a>
                    </li>
                  ))}
                </ol>
              </section>

              <section className={cardClass}>
                <h2 className="text-lg font-semibold text-white">Quick links</h2>
                <div className="mt-4 space-y-2 text-sm text-slate-400">
                  <Link to="/psssb-coaching" className="block hover:text-blue-300">Punjab Govt. Exam Coaching →</Link>
                  <Link to="/online-coaching" className="block hover:text-blue-300">Online Coaching →</Link>
                  <Link to="/test-series" className="block hover:text-blue-300">Test Series →</Link>
                  <Link to="/punjabi-typing" className="block hover:text-blue-300">Typing Course →</Link>
                  <Link to="/contact-us" className="block hover:text-blue-300">Contact Us →</Link>
                </div>
              </section>

              <section className={ctaCardClass}>
                <h2 className="text-lg font-semibold text-white">Last Date: 18 January 2027</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">450 Clerk posts. Apply from 29 December at pspcl.in.</p>
                <div className="mt-4 flex flex-col gap-2 text-center text-sm">
                  <a href={`tel:+91${PHONE_PRIMARY}`} className={primaryBtn}>Call {PHONE_PRIMARY}</a>
                  <a href={`tel:+91${PHONE_SECONDARY}`} className={ghostBtn}>Call {PHONE_SECONDARY}</a>
                </div>
              </section>

              <section className={cardClass}>
                <h2 className="text-lg font-semibold text-white">Related guides</h2>
                <div className="mt-4 space-y-3">
                  {relatedLinks.map((link) => (
                    <Link key={link.path} to={link.path} className="block rounded-2xl border border-white/10 bg-slate-900/70 p-3 transition hover:border-blue-400/50 hover:bg-slate-800/70">
                      <h3 className="text-sm font-semibold text-white">{link.title}</h3>
                      <p className="mt-1 text-xs leading-6 text-slate-400">{link.description}</p>
                    </Link>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/90 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close image viewer"
            className="fixed right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            ×
          </button>
          <div className="flex flex-col items-center px-4 py-6" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} className="h-auto w-auto object-contain" style={{ maxWidth: '95vw', maxHeight: '90vh' }} />
            <p className="mt-4 text-center text-sm font-semibold text-white">{lightbox.alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
