import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Stethoscope,
} from 'lucide-react';
import {
  MEDICAL_DISCLAIMER,
  getBlogPostBySlug,
  getRelatedPosts,
} from '../blogData';
import './BlogPostPage.css';

const formatDisplayDate = (isoDate) => {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);
  const relatedPosts = getRelatedPosts(slug, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="blog-post-page">
        <div className="bp-shell bp-not-found">
          <h1>Article Not Found</h1>
          <p>
            The requested clinical article could not be located. Browse our full journal for current patient guides.
          </p>
          <Link to="/blog" className="bp-back-btn">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>View All Blog Articles</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      <header className="bp-header-band">
        <div className="bp-shell">
          <nav className="bp-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/blog">Blog</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{post.categoryLabel}</span>
          </nav>

          <div className="bp-meta-row">
            <span className="bp-category-text">{post.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt} className="tabular-nums">
              Published {formatDisplayDate(post.publishedAt)}
            </time>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <>
                <span aria-hidden="true">·</span>
                <time dateTime={post.updatedAt} className="tabular-nums">
                  Updated {formatDisplayDate(post.updatedAt)}
                </time>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.readTime}</span>
          </div>

          <h1 className="bp-title">{post.h1}</h1>
          <p className="bp-lead">{post.excerpt}</p>

          <div className="bp-author-line">
            <Stethoscope size={16} aria-hidden="true" />
            <span>
              Written by{' '}
              <Link to={`/doctor/${post.authorId}`}>{post.authorName}</Link> (
              {post.authorCredentials}) · {post.reviewedBy}
            </span>
          </div>
        </div>
      </header>

      <div className="bp-shell bp-layout-grid">
        <article className="bp-article-col">
          <figure className="bp-cover-figure">
            <img
              src={post.coverImage}
              alt={post.coverAlt}
              width={post.coverWidth}
              height={post.coverHeight}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <figcaption>{post.coverAlt}</figcaption>
          </figure>

          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <section className="bp-takeaways" aria-label="Key clinical takeaways">
              <h2>Key Clinical Takeaways</h2>
              <ul>
                {post.keyTakeaways.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {post.sections.map((section, sectionIdx) => (
            <section
              key={section.id}
              id={section.id}
              className="bp-article-section"
            >
              <h2>{section.heading}</h2>

              {section.paragraphs?.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    sectionIdx === 0 && pIdx === 0 ? 'bp-opening-para' : undefined
                  }
                >
                  {para}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="bp-bullet-list">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}

              {section.numbered && section.numbered.length > 0 && (
                <ol className="bp-numbered-list">
                  {section.numbered.map((n, nIdx) => (
                    <li key={nIdx}>{n}</li>
                  ))}
                </ol>
              )}

              {section.subsections?.map((sub, sIdx) => (
                <div key={sIdx} className="bp-subsection">
                  <h3>{sub.heading}</h3>
                  {sub.paragraphs?.map((sp, spIdx) => (
                    <p key={spIdx}>{sp}</p>
                  ))}
                </div>
              ))}
            </section>
          ))}

          {post.faq && post.faq.length > 0 && (
            <section className="bp-faq-section" aria-label="Frequently asked patient questions">
              <h2>Common Patient Questions</h2>
              <div className="bp-faq-list">
                {post.faq.map((item, idx) => (
                  <details key={idx} className="bp-faq-item">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <aside className="bp-disclaimer" aria-label="Medical disclaimer">
            <p>{MEDICAL_DISCLAIMER}</p>
          </aside>

          <div className="bp-bottom-nav">
            <Link to="/blog" className="bp-back-btn">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>All Blog Articles</span>
            </Link>
            <Link to="/contact" className="bp-cta-btn">
              <CalendarCheck size={16} aria-hidden="true" />
              <span>Book Surgeon Evaluation</span>
            </Link>
          </div>
        </article>

        <aside className="bp-sidebar" aria-label="Article table of contents and links">
          <div className="bp-sidebar-card">
            <h2>On This Page</h2>
            <nav aria-label="Table of contents">
              <ol className="bp-toc-list">
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          {post.internalLinks && post.internalLinks.length > 0 && (
            <div className="bp-sidebar-card">
              <h2>Related Procedures &amp; Guides</h2>
              <ul className="bp-sidebar-links">
                {post.internalLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>
                      <span>{link.label}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bp-sidebar-card bp-sidebar-cta">
            <h2>Personal Scalp Assessment</h2>
            <p>
              Speak directly with our Islamabad or Peshawar surgical desk for a tailored graft and treatment plan.
            </p>
            <Link to="/contact" className="bp-cta-btn full">
              <CalendarCheck size={16} aria-hidden="true" />
              <span>Schedule Consultation</span>
            </Link>
          </div>
        </aside>
      </div>

      {relatedPosts.length > 0 && (
        <section className="bp-related-band" aria-label="More HTI articles">
          <div className="bp-shell">
            <h2 className="bp-related-heading">Continue Reading</h2>
            <div className="bp-related-grid">
              {relatedPosts.map((rel) => (
                <article key={rel.slug} className="bp-related-card">
                  <div className="bp-meta-row">
                    <span>{rel.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{rel.readTime}</span>
                  </div>
                  <h3>
                    <Link to={`/blog/${rel.slug}`}>{rel.h1}</Link>
                  </h3>
                  <Link
                    to={`/blog/${rel.slug}`}
                    className="bp-related-link"
                    aria-label={`Read article: ${rel.h1}`}
                  >
                    <span>Read Article</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default BlogPostPage;
