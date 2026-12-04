import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { articlesData, Article } from '@/data/articles';
import { 
  Clock, 
  Calendar, 
  User, 
  ChevronRight, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  Lightbulb, 
  Share2, 
  BookOpen, 
  GraduationCap 
} from 'lucide-react';
import styles from './ArticleDetail.module.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articlesData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: 'Article Not Found | Abbott Law College Mansehra',
    };
  }

  return {
    title: `${article.title} | Abbott Law College Mansehra`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: 'article',
      publishedTime: article.publishDate,
      authors: [article.author.name],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  // Related articles in the same category or general list
  const relatedArticles = articlesData
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <div className={styles.pageWrapper}>
      {/* Breadcrumb Header */}
      <div className={styles.headerBand}>
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumbs">
            <Link href="/">Home</Link>
            <ChevronRight size={14} />
            <Link href="/articles">Law Guides</Link>
            <ChevronRight size={14} />
            <span className={styles.currentCrumb}>{article.title}</span>
          </nav>

          <div className={styles.metaBadgeRow}>
            <span className={styles.categoryBadge}>{article.category}</span>
            <span className={styles.readTime}>
              <Clock size={14} /> {article.readTime}
            </span>
            <span className={styles.publishDate}>
              <Calendar size={14} /> Published: {article.publishDate}
            </span>
          </div>

          <h1 className={styles.articleTitle}>{article.title}</h1>
          <p className={styles.articleSubtitle}>{article.subtitle}</p>

          <div className={styles.authorBar}>
            <div className={styles.authorAvatar}>
              <GraduationCap size={22} />
            </div>
            <div>
              <span className={styles.authorName}>{article.author.name}</span>
              <span className={styles.authorRole}>{article.author.role}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className={styles.contentSection}>
        <div className="container">
          <div className={styles.layoutGrid}>
            {/* Main Article Body */}
            <article className={styles.articleBody}>
              {/* Executive Summary Box */}
              <div className={styles.summaryBox}>
                <div className={styles.summaryHeader}>
                  <BookOpen size={20} />
                  <span>Executive Overview</span>
                </div>
                <p>{article.summary}</p>
              </div>

              {/* Sections */}
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className={styles.sectionItem}>
                  <h2>{section.heading}</h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}

                  {section.bullets && (
                    <ul className={styles.bulletList}>
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>
                          <CheckCircle2 size={18} className={styles.checkIcon} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className={styles.tableWrapper}>
                      <table className={styles.articleTable}>
                        <thead>
                          <tr>
                            {section.table.headers.map((th, thIdx) => (
                              <th key={thIdx}>{th}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.callout && (
                    <div
                      className={`${styles.callout} ${
                        section.callout.type === 'tip'
                          ? styles.calloutTip
                          : section.callout.type === 'warning'
                          ? styles.calloutWarning
                          : styles.calloutNote
                      }`}
                    >
                      <div className={styles.calloutIcon}>
                        {section.callout.type === 'tip' ? (
                          <Lightbulb size={22} />
                        ) : (
                          <AlertCircle size={22} />
                        )}
                      </div>
                      <div>
                        <h4>{section.callout.title}</h4>
                        <p>{section.callout.text}</p>
                      </div>
                    </div>
                  )}
                </section>
              ))}

              {/* End of Article Notice */}
              <div className={styles.advisoryNotice}>
                <p>
                  <strong>Institutional Advisory:</strong> Abbott Law College Mansehra provides these academic 
                  guides to foster legal literacy and guide prospective candidates. For direct admission queries, 
                  prospectus dispatch, or verified fee schedules for the current academic session, please contact our 
                  campus admissions registry.
                </p>
              </div>
            </article>

            {/* Sidebar with Table of Contents and Apply CTA */}
            <aside className={styles.sidebar}>
              <div className={styles.tocCard}>
                <h3>Table of Contents</h3>
                <ul className={styles.tocList}>
                  {article.tableOfContents.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.title}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.admissionWidget}>
                <span className={styles.widgetBadge}>ADMISSIONS 2026</span>
                <h4>Join Abbott Law College</h4>
                <p>
                  Pursue your 5-Year Bachelor of Laws (LL.B.) at the premier law college in Mansehra. 
                  PBC recognized and Hazara University affiliated.
                </p>
                <Link href="/apply" className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                  Apply For Admission
                </Link>
                <div style={{ marginTop: '12px', textAlign: 'center' }}>
                  <Link href="/contact" style={{ fontSize: '0.85rem', color: '#0c4a6e', fontWeight: 600 }}>
                    Inquire via Contact Desk &rarr;
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles Strip */}
          <div className={styles.relatedSection}>
            <div className={styles.relatedHeader}>
              <h2>Explore More Educational Law Guides</h2>
              <Link href="/articles" className={styles.viewAllLink}>
                View All Guides &rarr;
              </Link>
            </div>

            <div className={styles.relatedGrid}>
              {relatedArticles.map((rel) => (
                <div key={rel.slug} className={styles.relatedCard}>
                  <span className={styles.relCategory}>{rel.category}</span>
                  <h3>
                    <Link href={`/articles/${rel.slug}`}>{rel.title}</Link>
                  </h3>
                  <p>{rel.subtitle}</p>
                  <Link href={`/articles/${rel.slug}`} className={styles.relReadBtn}>
                    Read Guide &rarr;
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
