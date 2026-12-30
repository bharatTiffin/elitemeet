import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageSeo from '../../components/PageSeo';
import { getFaqSchema, getOrganizationSchema } from '../../config/structuredData';
import { getCanonicalUrl } from '../../config/publicSeo';

const SLUG = 'anganwadi-mts-recruitment-2026';
const POSTER = '/anganwadi-mts-recruitment-2026.jpg';
const POSTER_ALT =
  'Anganwadi MTS Recruitment 2026 in Punjabi: 10th pass, age 18 to 33, fee 300, last date 01-12-2026';
const PUBLISHED = '2026-11-27';

const PHONE_PRIMARY = '7696954686';
const PHONE_SECONDARY = '9988414686';

const ANDROID_APP_URL = 'https://play.google.com/store/apps/details?id=com.johnnykhore.eliteacademy&hl=en_IN';
const IOS_APP_URL = 'https://apps.apple.com/in/app/elite-academy-mock-tests/id6746954938';

const TITLE = 'Anganwadi MTS Recruitment 2026: 10th Pass, Age 18-33, Fee ₹300, Last Date 1 December';
const DESCRIPTION =
  'Anganwadi MTS / Helper Recruitment 2026 through DSSSB: 10th pass can apply, age 18 to 33 years, fee ₹300, written exam, last date 01-12-2026. ਆਂਗਣਵਾੜੀ ਭਰਤੀ 2026 details and preparation help from Elite Academy.';

const keywords = [
  'Anganwadi MTS Recruitment 2026',
  'Anganwadi Recruitment 2026',
  'Anganwadi Helper Recruitment 2026',
  'DSSSB Anganwadi Recruitment 2026',
  'ਆਂਗਣਵਾੜੀ ਭਰਤੀ 2026',
  'ਆਂਗਨਵਾੜੀ ਹੈਲਪਰ ਭਰਤੀ',
  'Anganwadi Bharti 2026',
  '10th Pass Government Job 2026',
  'Anganwadi MTS Eligibility',
  'Anganwadi MTS Age Limit',
  'Anganwadi MTS Application Fee',
  'Anganwadi MTS Last Date',
  'Education Department Anganwadi Recruitment',
  'Anganwadi MTS Exam Preparation',
];

const quickSummary = [
  { label: 'Recruitment', value: 'Anganwadi MTS / Helper 2026' },
  { label: 'Through', value: 'DSSSB' },
  { label: 'Qualification', value: '10th (Matric) pass' },
  { label: 'Age Limit', value: '18 to 33 years' },
  { label: 'Application Fee', value: '₹300' },
  { label: 'Selection', value: 'Written exam' },
  { label: 'Last Date', value: '01 December 2026', highlight: true },
  { label: 'Who Can Apply', value: 'Men, women, ex-servicemen, persons with disabilities' },
];

const detailRows = [
  ['Name of recruitment', 'Anganwadi MTS Recruitment 2026 (Education Department)'],
  ['Post', 'Anganwadi Helper / MTS'],
  ['Recruitment through', 'DSSSB'],
  ['Educational qualification', '10th pass'],
  ['Age limit', '18 to 33 years'],
  ['Application fee', '₹300'],
  ['Mode of selection', 'Written exam'],
  ['Last date to apply', '01-12-2026'],
  ['Number of vacancies', 'Awaited in the official notification'],
  ['Salary', 'Awaited in the official notification'],
  ['Exam date and syllabus', 'Awaited in the official notification'],
  ['Official apply link', 'Will be added here once received'],
];

const prepSubjects = [
  'General Knowledge',
  'Current Affairs',
  'Reasoning',
  'Arithmetic',
  'English Language',
  'Hindi Language',
];

const faqs = [
  {
    question: 'What is the last date for Anganwadi MTS Recruitment 2026?',
    answer: 'The last date to apply is 01 December 2026 (01-12-2026). Apply early and do not wait for the final day.',
  },
  {
    question: 'What qualification is required for Anganwadi MTS / Helper?',
    answer: 'Candidates who have passed 10th (Matric) can apply.',
  },
  {
    question: 'What is the age limit for Anganwadi MTS Recruitment 2026?',
    answer: 'The age limit is 18 to 33 years. Category-wise relaxation details are awaited in the official notification.',
  },
  { question: 'What is the application fee?', answer: 'The application fee is ₹300.' },
  { question: 'Can male candidates apply?', answer: 'Yes. Both male and female candidates can apply.' },
  {
    question: 'Can ex-servicemen and persons with disabilities apply?',
    answer: 'Yes. Ex-servicemen and candidates with disabilities can also apply.',
  },
  {
    question: 'Is there a written exam?',
    answer: 'Yes, a written exam will be held. The exam date, pattern and syllabus are yet to be shared.',
  },
  {
    question: 'How many vacancies are there?',
    answer: 'The number of vacancies is awaited. This page will be updated when the official notification is available.',
  },
  {
    question: 'What is the salary for Anganwadi MTS / Helper?',
    answer: 'Salary details are awaited in the official notification.',
  },
  {
    question: 'Where can I get preparation material?',
    answer: `Elite Academy helps with exam preparation. Call ${PHONE_PRIMARY} or ${PHONE_SECONDARY}.`,
  },
  {
    question: 'ਆਂਗਣਵਾੜੀ ਭਰਤੀ 2026 ਲਈ ਆਖ਼ਰੀ ਮਿਤੀ ਕੀ ਹੈ?',
    answer: 'ਅਪਲਾਈ ਕਰਨ ਦੀ ਆਖ਼ਰੀ ਮਿਤੀ 01-12-2026 ਹੈ।',
  },
  {
    question: 'ਆਂਗਣਵਾੜੀ ਭਰਤੀ ਲਈ ਯੋਗਤਾ ਅਤੇ ਉਮਰ ਸੀਮਾ ਕੀ ਹੈ?',
    answer: 'ਯੋਗਤਾ ਦਸਵੀਂ (10th) ਪਾਸ ਹੈ ਅਤੇ ਉਮਰ ਸੀਮਾ 18 ਤੋਂ 33 ਸਾਲ ਹੈ।',
  },
];

const tocItems = [
  { id: 'details', title: 'Recruitment Details' },
  { id: 'eligibility', title: 'Eligibility, Age Limit & Fee' },
  { id: 'apply', title: 'Before You Apply' },
  { id: 'punjabi', title: 'ਪੰਜਾਬੀ ਵਿੱਚ ਜਾਣਕਾਰੀ' },
  { id: 'preparation', title: 'Exam Preparation' },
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
    title: 'PSPCL Clerk Recruitment 2026 (450 Posts)',
    path: '/blog/pspcl-clerk-recruitment-2026',
    description: 'CRA 319/26: apply 29 December 2026 to 18 January 2027.',
  },
  {
    title: 'MBSPSU Patiala Recruitment 2026 (Last Date 4 December)',
    path: '/blog/mbspsu-patiala-clerk-lab-attendant-recruitment-2026',
    description: 'Clerk, Lab Attendant, Junior Assistant and staff posts.',
  },
  {
    title: 'CSIR MTS Recruitment 2026 (10th Pass)',
    path: '/blog/csir-mts-security-assistant-recruitment-2026',
    description: 'Security Officer, Security Assistant and MTS posts.',
  },
  {
    title: 'PPSC Senior Assistant Exam Postponed (New Date 17 Jan 2027)',
    path: '/blog/ppsc-senior-assistant-exam-postponed-2026',
    description: 'New exam date and revised schedule.',
  },
  {
    title: 'Punjab Government Group D Recruitment 2026',
    path: '/blog/punjab-government-group-d-recruitment-2026',
    description: 'Group D recruitment guide for Punjab candidates.',
  },
  { title: 'Test Series', path: '/test-series', description: 'Mock tests with subject-wise and full-length practice.' },
  { title: 'Online Coaching', path: '/online-coaching', description: 'Live classes, recorded lectures and study material.' },
];

const cardClass = 'rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-black/20';
const ctaCardClass =
  'rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-slate-950/80 p-6 shadow-xl shadow-black/20';
const primaryButton =
  'inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500';
const secondaryButton =
  'inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10';

function CallButtons() {
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <a href={`tel:+91${PHONE_PRIMARY}`} className={primaryButton}>Call {PHONE_PRIMARY}</a>
      <a href={`tel:+91${PHONE_SECONDARY}`} className={secondaryButton}>Call {PHONE_SECONDARY}</a>
    </div>
  );
}

export default function AnganwadiMTSRecruitment2026() {
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!lightbox) return undefined;
    const handleEscape = (e) => {
      if (e.key === 'Escape') setLightbox(false);
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [lightbox]);

  const canonicalUrl = getCanonicalUrl(`/blog/${SLUG}`);
  const imageUrl = getCanonicalUrl(POSTER);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    image: imageUrl,
    author: { '@type': 'Organization', name: 'Elite Academy' },
    publisher: { '@type': 'Organization', name: 'Elite Academy', url: getCanonicalUrl('/') },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    keywords: keywords.join(', '),
    articleSection: 'Recruitment Update',
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: TITLE,
    url: canonicalUrl,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: TITLE, url: canonicalUrl }).catch(() => {});
    } else {
      navigator.clipboard.writeText(canonicalUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <PageSeo
        path={`/blog/${SLUG}`}
        titleOverride={TITLE}
        descriptionOverride={DESCRIPTION}
        keywords={keywords.join(', ')}
        imageUrl={POSTER}
        publishedTime={PUBLISHED}
        modifiedTime={PUBLISHED}
        author="Elite Academy Editorial Team"
        publisher="Elite Academy"
        article
        section="Recruitment Update"
        tags={keywords.slice(0, 4)}
        extraSchema={[articleSchema, getFaqSchema(faqs), webPageSchema, getOrganizationSchema()].filter(Boolean)}
      />

      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.2),_transparent_45%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <Link to="/" className="hover:text-blue-300">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-blue-300">Blog</Link>
              <span>/</span>
              <span className="text-slate-200">Anganwadi MTS Recruitment 2026</span>
            </div>
          </nav>

          <header className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_0.8fr] lg:items-start">
            <div className="space-y-5">
              <span className="inline-flex w-fit items-center rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-200">
                Last Date: 01 December 2026
              </span>
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Anganwadi MTS Recruitment 2026: 10th Pass, Age 18 to 33, Fee ₹300, Last Date 1 December
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-300">{DESCRIPTION}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span>By Elite Academy Editorial Team</span>
                <span>•</span>
                <time dateTime={PUBLISHED}>Published: 27 November 2026</time>
                <span>•</span>
                <span>4 min read</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={handleShare} className={secondaryButton}>
                  {copied ? 'Link copied' : 'Share this article'}
                </button>
                <a href="#apply" className={primaryButton}>Before You Apply</a>
              </div>
            </div>

            <div className={cardClass}>
              <button
                type="button"
                onClick={() => setLightbox(true)}
                style={{ cursor: 'zoom-in' }}
                className="mx-auto block w-full max-w-[420px] overflow-hidden rounded-2xl"
                aria-label="Open Anganwadi MTS recruitment poster in full size"
              >
                <img
                  src={POSTER}
                  alt={POSTER_ALT}
                  title="Anganwadi MTS Recruitment 2026"
                  loading="eager"
                  width={739}
                  height={1005}
                  className="h-auto w-full"
                />
              </button>
              <p className="mt-3 text-center text-sm text-slate-500">Click to view in full size</p>
            </div>
          </header>

          <section className={cardClass} aria-label="Recruitment at a glance">
            <h2 className="text-2xl font-semibold text-white">Anganwadi Recruitment 2026 at a Glance</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {quickSummary.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border p-4 ${
                    item.highlight ? 'border-blue-400/50 bg-blue-600/10' : 'border-white/10 bg-slate-900/70'
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.8fr_0.8fr]">
            <article className="space-y-8">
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
                <h2 className="text-xl font-semibold text-white sm:text-2xl">Start Preparing for the Written Exam</h2>
                <p className="mt-2 leading-7 text-slate-300">
                  A written exam will be held. Until the official syllabus is shared, build your basics in these
                  general subjects:
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {prepSubjects.map((subject) => (
                    <div
                      key={subject}
                      className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-3 text-sm font-medium text-slate-200"
                    >
                      {subject}
                    </div>
                  ))}
                </div>
                <Link to="/online-coaching" className={`${primaryButton} mt-6`}>View Courses &amp; Enroll Online →</Link>
              </section>

              <section id="details" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Anganwadi MTS Recruitment 2026 Details</h2>
                <div className="mt-4 space-y-4 leading-8 text-slate-300">
                  <p>
                    <strong className="text-white">Anganwadi MTS Recruitment 2026</strong> is an Education Department
                    Anganwadi recruitment for <strong className="text-white">Anganwadi Helper / MTS</strong> through{' '}
                    <strong className="text-white">DSSSB</strong>. It is open to 10th pass candidates.
                  </p>
                  <p>
                    The last date is <strong className="text-white">01 December 2026</strong>, so eligible candidates
                    have very little time left.
                  </p>
                </div>
                <div className="mt-6 overflow-x-auto rounded-2xl">
                  <table className="min-w-full border-collapse text-left text-sm">
                    <tbody>
                      {detailRows.map(([label, value]) => (
                        <tr key={label} className="odd:bg-slate-900/50">
                          <th scope="row" className="border border-slate-800 px-4 py-3 font-semibold text-white">{label}</th>
                          <td className="border border-slate-800 px-4 py-3 text-slate-300">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className={ctaCardClass}>
                <p className="leading-7 text-slate-200">
                  <strong className="text-white">Need help with this recruitment?</strong> Talk to Elite Academy about
                  eligibility and exam preparation.
                </p>
                <CallButtons />
              </section>

              <section id="eligibility" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Eligibility, Age Limit &amp; Application Fee</h2>
                <ul className="mt-4 ml-5 list-disc space-y-2 leading-8 text-slate-300">
                  <li><strong className="text-white">Qualification:</strong> 10th (Matric) pass.</li>
                  <li><strong className="text-white">Age limit:</strong> 18 to 33 years.</li>
                  <li><strong className="text-white">Application fee:</strong> ₹300.</li>
                  <li>
                    <strong className="text-white">Who can apply:</strong> men, women, ex-servicemen and candidates with
                    disabilities.
                  </li>
                </ul>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Category-wise age relaxation, fee concessions and the age cut-off date are awaited in the official
                  notification.
                </p>
              </section>

              <section id="apply" className="rounded-3xl border border-amber-400/30 bg-amber-500/5 p-6">
                <h2 className="text-2xl font-semibold text-amber-300">Before You Apply</h2>
                <ol className="mt-4 ml-5 list-decimal space-y-2 leading-8 text-amber-100/80">
                  <li>The official notification link is not yet added to this page. Read it fully before applying.</li>
                  <li>Confirm the post name, eligibility, fee and last date in that notification.</li>
                  <li>Pay the fee only on the official government website, never to a person or a personal UPI ID.</li>
                  <li>Keep your 10th certificate, date of birth proof, photo ID, photo and signature ready.</li>
                  <li>If you are an ex-serviceman or have a disability, keep that certificate ready too.</li>
                  <li>Submit well before 01 December 2026.</li>
                </ol>
              </section>

              <section id="punjabi" className={cardClass} lang="pa">
                <h2 className="text-2xl font-semibold text-white">ਆਂਗਣਵਾੜੀ ਭਰਤੀ 2026 - ਪੰਜਾਬੀ ਵਿੱਚ ਜਾਣਕਾਰੀ</h2>
                <ul className="mt-4 ml-5 list-disc space-y-2 leading-8 text-slate-300">
                  <li>ਸਿੱਖਿਆ ਵਿਭਾਗ ਆਂਗਣਵਾੜੀ ਭਰਤੀ - DSSSB ਰਾਹੀਂ ਆਂਗਨਵਾੜੀ ਹੈਲਪਰ ਦੀ ਭਰਤੀ</li>
                  <li>ਯੋਗਤਾ: ਦਸਵੀਂ (10th) ਪਾਸ</li>
                  <li>ਮੁੰਡੇ, ਕੁੜੀਆਂ, ਸਾਬਕਾ ਫੌਜੀ ਅਤੇ ਹੈਂਡੀਕੈਪ ਉਮੀਦਵਾਰ ਅਪਲਾਈ ਕਰ ਸਕਦੇ ਹਨ</li>
                  <li>ਉਮਰ ਸੀਮਾ: 18 ਤੋਂ 33 ਸਾਲ</li>
                  <li>ਫੀਸ: ₹300</li>
                  <li>ਲਿਖਤੀ ਪੇਪਰ ਹੋਵੇਗਾ</li>
                  <li>ਆਖ਼ਰੀ ਮਿਤੀ: 01-12-2026</li>
                </ul>
              </section>

              <section id="preparation" className={ctaCardClass}>
                <h2 className="text-2xl font-semibold text-white">Prepare With Elite Academy</h2>
                <p className="mt-3 leading-8 text-slate-300">
                  Prepare with{' '}
                  <Link to="/online-coaching" className="text-blue-300 underline">online coaching</Link>,{' '}
                  <Link to="/test-series" className="text-blue-300 underline">mock tests</Link>,{' '}
                  <Link to="/weekly-test" className="text-blue-300 underline">weekly tests</Link> and{' '}
                  <Link to="/monthly-current-affairs" className="text-blue-300 underline">monthly current affairs</Link>.
                </p>
                <CallButtons />
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={ANDROID_APP_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                    Download on Android
                  </a>
                  <a href={IOS_APP_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                    Download on iPhone
                  </a>
                </div>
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
                <h2 className="text-2xl font-semibold text-white">Related Resources</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {relatedLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition hover:border-blue-400/50"
                    >
                      <h3 className="text-lg font-semibold text-white">{link.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">{link.description}</p>
                    </Link>
                  ))}
                </div>
              </section>

              <div className="rounded-2xl border border-white/5 bg-slate-900/30 px-6 py-4 text-sm leading-7 text-slate-500">
                <span className="font-semibold text-slate-400">Last updated:</span> 27 November 2026. These details are
                based on information received by Elite Academy. The official notification link is awaited and will be
                added here. Elite Academy is not affiliated with DSSSB or any government department; verify all details
                in the official notification before applying or paying any fee.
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
              <section className={ctaCardClass}>
                <h2 className="text-lg font-semibold text-white">Last Date: 01 December 2026</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">Anganwadi MTS / Helper Recruitment 2026</p>
                <CallButtons />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(false)}
        >
          <button type="button" className={`${secondaryButton} fixed right-4 top-4`}>Close</button>
          <img src={POSTER} alt={POSTER_ALT} className="max-h-[90vh] max-w-[95vw] object-contain" />
        </div>
      )}
    </>
  );
}
