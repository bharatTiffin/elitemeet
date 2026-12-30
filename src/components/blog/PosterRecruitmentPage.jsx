import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageSeo from '../PageSeo';
import { getFaqSchema, getOrganizationSchema } from '../../config/structuredData';
import { getCanonicalUrl } from '../../config/publicSeo';

const PHONE_PRIMARY = '7696954686';
const PHONE_SECONDARY = '9988414686';

const ANDROID_APP_URL = 'https://play.google.com/store/apps/details?id=com.johnnykhore.eliteacademy&hl=en_IN';
const IOS_APP_URL = 'https://apps.apple.com/in/app/elite-academy-mock-tests/id6746954938';

const cardClass = 'rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-xl shadow-black/20';
const ctaCardClass =
  'rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-slate-950/80 p-6 shadow-xl shadow-black/20';
const primaryButton =
  'inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500';
const secondaryButton =
  'inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10';

function EnrollButtons() {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      <Link to="/online-coaching" className={primaryButton}>Enroll in Elite Academy →</Link>
      <a href={`tel:+91${PHONE_PRIMARY}`} className={secondaryButton}>Call {PHONE_PRIMARY}</a>
      <a href={`tel:+91${PHONE_SECONDARY}`} className={secondaryButton}>Call {PHONE_SECONDARY}</a>
    </div>
  );
}

function BulletCard({ id, title, items, ordered = false, lang }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <section id={id} className={cardClass} lang={lang}>
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <List className={`mt-4 ml-5 ${ordered ? 'list-decimal' : 'list-disc'} space-y-2 leading-8 text-slate-300`}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
    </section>
  );
}

export default function PosterRecruitmentPage({ blog }) {
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [blog.slug]);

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

  const path = `/blog/${blog.slug}`;
  const canonicalUrl = getCanonicalUrl(path);
  const { image } = blog;
  const keywordText = blog.keywords.join(', ');

  const tocItems = [
    ...(blog.jobs ? [{ id: 'vacancies', title: 'Vacancy List (All Posts)' }] : []),
    { id: 'details', title: 'Recruitment Details' },
    { id: 'eligibility', title: blog.eligibility.title },
    { id: 'apply', title: 'How to Apply' },
    { id: 'documents', title: 'Documents Required' },
    { id: 'punjabi', title: 'ਪੰਜਾਬੀ ਵਿੱਚ ਜਾਣਕਾਰੀ' },
    { id: 'preparation', title: 'Exam Preparation' },
    { id: 'faq', title: 'Frequently Asked Questions' },
  ].filter((item) => !(blog.noEnroll && item.id === 'preparation'));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.description,
    image: getCanonicalUrl(image.src),
    author: { '@type': 'Organization', name: 'Elite Academy' },
    publisher: { '@type': 'Organization', name: 'Elite Academy', url: getCanonicalUrl('/') },
    datePublished: blog.published,
    dateModified: blog.published,
    keywords: keywordText,
    articleSection: 'Recruitment Update',
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: blog.title,
    url: canonicalUrl,
    description: blog.description,
    datePublished: blog.published,
    dateModified: blog.published,
  };

  const itemListSchema = blog.jobs
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: blog.title,
        numberOfItems: blog.jobs.length,
        itemListElement: blog.jobs.map((job, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${job.org} - ${job.post} (${job.vacancies} vacancies)`,
          ...(job.guide ? { url: getCanonicalUrl(job.guide) } : {}),
        })),
      }
    : null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: blog.title, url: canonicalUrl }).catch(() => {});
    } else {
      navigator.clipboard.writeText(canonicalUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const toc = (
    <ol className="mt-4 list-inside list-decimal space-y-2 text-sm text-slate-400">
      {tocItems.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} className="transition hover:text-blue-300">{item.title}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <PageSeo
        path={path}
        titleOverride={blog.title}
        descriptionOverride={blog.description}
        keywords={keywordText}
        imageUrl={image.src}
        publishedTime={blog.published}
        modifiedTime={blog.published}
        author="Elite Academy Editorial Team"
        publisher="Elite Academy"
        article
        section="Recruitment Update"
        tags={blog.keywords.slice(0, 4)}
        extraSchema={[articleSchema, getFaqSchema(blog.faqs), webPageSchema, itemListSchema, getOrganizationSchema()].filter(Boolean)}
      />

      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.2),_transparent_45%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <Link to="/" className="hover:text-blue-300">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-blue-300">Blog</Link>
              <span>/</span>
              <span className="text-slate-200">{blog.shortName}</span>
            </div>
          </nav>

          <header className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_0.8fr] lg:items-start">
            <div className="space-y-5">
              <span className="inline-flex w-fit items-center rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-200">
                {blog.badge}
              </span>
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{blog.heading}</h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-300">{blog.description}</p>
              {blog.quickAnswer && (
                <p className="max-w-3xl rounded-2xl border border-blue-400/30 bg-blue-600/10 p-4 text-base leading-7 text-slate-200">
                  <strong className="text-white">Quick answer:</strong> {blog.quickAnswer}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span>By Elite Academy Editorial Team</span>
                <span>•</span>
                <time dateTime={blog.published}>Published: {blog.publishedLabel}</time>
                <span>•</span>
                <span>5 min read</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {blog.noEnroll ? (
                  <a href={blog.officialUrl} target="_blank" rel="noreferrer" className={primaryButton}>
                    Official Website
                  </a>
                ) : (
                  <Link to="/online-coaching" className={primaryButton}>Enroll in Elite Academy</Link>
                )}
                <a href="#apply" className={secondaryButton}>How to Apply</a>
                <button type="button" onClick={handleShare} className={secondaryButton}>
                  {copied ? 'Link copied' : 'Share this article'}
                </button>
              </div>
            </div>

            <div className={cardClass}>
              <button
                type="button"
                onClick={() => setLightbox(true)}
                style={{ cursor: 'zoom-in' }}
                className="mx-auto block w-full max-w-[420px] overflow-hidden rounded-2xl"
                aria-label={`Open ${blog.shortName} poster in full size`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  title={blog.shortName}
                  loading="eager"
                  width={image.width}
                  height={image.height}
                  className="h-auto w-full"
                />
              </button>
              <p className="mt-3 text-center text-sm text-slate-500">Click to view in full size</p>
            </div>
          </header>

          <section className={cardClass} aria-label="Recruitment at a glance">
            <h2 className="text-2xl font-semibold text-white">{blog.shortName} at a Glance</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {blog.quickSummary.map((item) => (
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
                {toc}
              </section>

              {!blog.noEnroll && (
              <section className={ctaCardClass}>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">Enroll in Elite Academy and Start Preparing</h2>
                <p className="mt-2 leading-7 text-slate-300">{blog.prepNote}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {blog.prepSubjects.map((subject) => (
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
              )}

              {blog.jobs && (
                <section id="vacancies" className={cardClass}>
                  <h2 className="text-2xl font-semibold text-white">{blog.jobsTitle}</h2>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {blog.jobs.map((job) => (
                      <div key={job.org} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                        <h3 className="text-lg font-semibold text-white">{job.org}</h3>
                        <p className="mt-1 text-sm font-medium text-blue-300">{job.post}</p>
                        <p className="mt-3 text-3xl font-bold text-amber-300">
                          {job.vacancies} <span className="text-sm font-medium text-slate-400">vacancies</span>
                        </p>
                        <dl className="mt-3 space-y-1 text-sm text-slate-300">
                          <div className="flex justify-between gap-3">
                            <dt className="text-slate-400">Last date</dt>
                            <dd className="text-right font-semibold text-white">{job.lastDate}</dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-slate-400">Qualification</dt>
                            <dd className="text-right">{job.qualification}</dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-slate-400">Age limit</dt>
                            <dd className="text-right">{job.age}</dd>
                          </div>
                        </dl>
                        {job.guide && (
                          <Link to={job.guide} className="mt-4 inline-block text-sm font-semibold text-blue-300 underline">
                            Read full guide →
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section id="details" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">{blog.shortName} Details</h2>
                <div className="mt-4 space-y-4 leading-8 text-slate-300">
                  {blog.intro.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
                <div className="mt-6 overflow-x-auto rounded-2xl">
                  <table className="min-w-full border-collapse text-left text-sm">
                    <tbody>
                      {blog.detailRows.map(([label, value]) => (
                        <tr key={label} className="odd:bg-slate-900/50">
                          <th scope="row" className="border border-slate-800 px-4 py-3 font-semibold text-white">{label}</th>
                          <td className="border border-slate-800 px-4 py-3 text-slate-300">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {!blog.noEnroll && (
              <section className={ctaCardClass}>
                <p className="leading-7 text-slate-200">
                  <strong className="text-white">Want this government job?</strong> Enroll in Elite Academy and talk to
                  our team about eligibility and exam preparation.
                </p>
                <EnrollButtons />
              </section>
              )}

              <BulletCard id="eligibility" title={blog.eligibility.title} items={blog.eligibility.items} />
              <BulletCard id="apply" title={`How to Apply for ${blog.shortName}`} items={blog.applySteps} ordered />
              <BulletCard id="documents" title="Documents to Keep Ready" items={blog.documents} />
              <BulletCard id="punjabi" title={blog.punjabi.title} items={blog.punjabi.items} lang="pa" />

              {!blog.noEnroll && (
              <section id="preparation" className={ctaCardClass}>
                <h2 className="text-2xl font-semibold text-white">Prepare With Elite Academy</h2>
                <p className="mt-3 leading-8 text-slate-300">
                  Enroll in Elite Academy for{' '}
                  <Link to="/online-coaching" className="text-blue-300 underline">online coaching</Link>,{' '}
                  <Link to="/test-series" className="text-blue-300 underline">mock tests</Link>,{' '}
                  <Link to="/weekly-test" className="text-blue-300 underline">weekly tests</Link> and{' '}
                  <Link to="/monthly-current-affairs" className="text-blue-300 underline">monthly current affairs</Link>.
                  {blog.showTyping && (
                    <>
                      {' '}Clerk aspirants can also practise{' '}
                      <Link to="/punjabi-typing" className="text-blue-300 underline">Punjabi typing</Link>.
                    </>
                  )}
                </p>
                <EnrollButtons />
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={ANDROID_APP_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                    Download on Android
                  </a>
                  <a href={IOS_APP_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
                    Download on iPhone
                  </a>
                </div>
              </section>
              )}

              <section id="faq" className={cardClass}>
                <h2 className="text-2xl font-semibold text-white">Frequently Asked Questions</h2>
                <div className="mt-6 space-y-3">
                  {blog.faqs.map((faq) => (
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
                  {blog.relatedLinks.map((link) => (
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
                <span className="font-semibold text-slate-400">Last updated:</span> {blog.publishedLabel}.{' '}
                {blog.disclaimer}
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
              <section className={cardClass}>
                <h2 className="text-lg font-semibold text-white">On this page</h2>
                {toc}
              </section>
              <section className={ctaCardClass}>
                <h2 className="text-lg font-semibold text-white">{blog.badge}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{blog.shortName}</p>
                {blog.noEnroll ? (
                  <a href={blog.officialUrl} target="_blank" rel="noreferrer" className={`${primaryButton} mt-5`}>
                    Official Website
                  </a>
                ) : (
                  <EnrollButtons />
                )}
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
          <img src={image.src} alt={image.alt} className="max-h-[90vh] max-w-[95vw] object-contain" />
        </div>
      )}
    </>
  );
}
