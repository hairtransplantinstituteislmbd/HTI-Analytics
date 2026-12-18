import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, ChevronRight, PenLine, Search, X } from 'lucide-react';
import { BLOG_CATEGORIES, MEDICAL_DISCLAIMER, blogPosts } from '../blogData';
import { fetchPublishedBlogPosts, mergeBuiltInAndCloudPosts } from '../blogService';
import { useAuth } from './AuthContext';
import './BlogPage.css';

const formatDisplayDate = (isoDate) => {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cloudPosts, setCloudPosts] = useState([]);
  const { isAdmin } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublishedBlogPosts()
      .then((posts) => {
        if (active && Array.isArray(posts)) setCloudPosts(posts);
      })
      .catch(() => {
        // Fall back silently to static built-in articles if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const allPosts = useMemo(
    () =>
      cloudPosts.length > 0
        ? mergeBuiltInAndCloudPosts(cloudPosts)
        : blogPosts,
    [cloudPosts]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const catMatch = activeCategory === 'all' || post.categoryId === activeCategory;
      if (!catMatch) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        post.h1,
        post.excerpt,
        post.categoryLabel,
        post.authorName,
        ...(post.keyTakeaways || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, allPosts, normalizedQuery]);

  const featuredPost =
    activeCategory === 'all' && !normalizedQuery
      ? filteredPosts.find((p) => p.featured) || filteredPosts[0]
      : null;

  const secondaryPosts = featuredPost
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <div className="blog-page">
      <section className="blog-hero-band">
        <div className="blog-shell">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Blog</span>
          </nav>

          <p className="blog-eyebrow">
            Clinical Journal &amp; Patient Guides · Islamabad &amp; Peshawar
          </p>
          <h1 className="blog-main-title">
            Hair Restoration &amp; Scalp Care Articles
          </h1>
          <p className="blog-main-lead">
            Evidence-based guides written and reviewed by HTI surgeons covering FUE, FUT, hairline planning, recovery stages, facial hair restoration, and supportive PRP or exosome therapy.
          </p>

          {isAdmin && (
            <p style={{ margin: '0 0 18px' }}>
              <Link to="/admin/blog" className="blog-read-link">
                <PenLine size={15} aria-hidden="true" />
                <span>Open No-Code Blog Studio (Add / Edit Articles)</span>
              </Link>
            </p>
          )}

          <div className="blog-controls-row">
            <div className="blog-search-wrap" role="search">
              <Search size={17} className="blog-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics: FUE, recovery, PRP, beard, cost..."
                aria-label="Search blog articles"
                className="blog-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="blog-search-clear"
                  aria-label="Clear blog search"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="blog-category-tabs" role="tablist" aria-label="Filter articles by category">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`blog-cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="blog-content-band" aria-label="Published clinical articles">
        <div className="blog-shell">
          {filteredPosts.length === 0 ? (
            <div className="blog-empty-state">
              <h2>No matching articles found</h2>
              <p>
                Try clearing your search or switching back to all clinical categories.
              </p>
              <button
                type="button"
                className="blog-reset-btn"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <>
              {featuredPost && (
                <article className="blog-lead-card">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="blog-lead-media"
                    aria-label={`Read featured article: ${featuredPost.h1}`}
                  >
                    <img
                      src={featuredPost.coverImage}
                      alt={featuredPost.coverAlt}
                      width={featuredPost.coverWidth}
                      height={featuredPost.coverHeight}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                    />
                  </Link>

                  <div className="blog-lead-body">
                    <div className="blog-meta-line">
                      <span className="blog-meta-kicker">Featured Guide</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredPost.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={featuredPost.updatedAt} className="tabular-nums">
                        Updated {formatDisplayDate(featuredPost.updatedAt)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{featuredPost.readTime}</span>
                    </div>

                    <h2 className="blog-lead-title">
                      <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.h1}</Link>
                    </h2>

                    <p className="blog-lead-excerpt">{featuredPost.excerpt}</p>

                    <div className="blog-card-footer">
                      <div className="blog-byline">
                        <span>By </span>
                        <Link to={`/doctor/${featuredPost.authorId}`}>
                          {featuredPost.authorName}
                        </Link>
                      </div>

                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="blog-read-link"
                        aria-label={`Read full guide: ${featuredPost.h1}`}
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {secondaryPosts.length > 0 && (
                <div className="blog-articles-grid">
                  {secondaryPosts.map((post, idx) => (
                    <article key={post.slug} className="blog-article-card">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="blog-card-media"
                        aria-label={`Read article: ${post.h1}`}
                      >
                        <img
                          src={post.coverImage}
                          alt={post.coverAlt}
                          width={post.coverWidth}
                          height={post.coverHeight}
                          loading={!featuredPost && idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                      </Link>

                      <div className="blog-card-body">
                        <div className="blog-meta-line">
                          <span>{post.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={post.updatedAt} className="tabular-nums">
                            {formatDisplayDate(post.updatedAt)}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{post.readTime}</span>
                        </div>

                        <h2 className="blog-card-title">
                          <Link to={`/blog/${post.slug}`}>{post.h1}</Link>
                        </h2>

                        <p className="blog-card-excerpt">{post.excerpt}</p>

                        <div className="blog-card-footer">
                          <div className="blog-byline">
                            <Link to={`/doctor/${post.authorId}`}>
                              {post.authorName}
                            </Link>
                          </div>

                          <Link
                            to={`/blog/${post.slug}`}
                            className="blog-read-link"
                            aria-label={`Read article: ${post.h1}`}
                          >
                            <span>Read Article</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          <aside className="blog-disclaimer-box" aria-label="Medical disclaimer">
            <p>{MEDICAL_DISCLAIMER}</p>
          </aside>

          <section className="blog-directory-strip" aria-label="Related clinic resources">
            <div>
              <h2>Explore Procedures, Outcomes &amp; Surgeon Profiles</h2>
              <p>
                Connect clinical articles directly with our surgical services, documented before-and-after results, and Islamabad or Peshawar consultation desk.
              </p>
            </div>
            <div className="blog-directory-links">
              <Link to="/videos" className="blog-dir-link">Clinical Videos</Link>
              <Link to="/services" className="blog-dir-link">FUE &amp; FUT Services</Link>
              <Link to="/gallery" className="blog-dir-link">Results Gallery</Link>
              <Link to="/hair-transplant-cost-pakistan" className="blog-dir-link">Cost Guide</Link>
              <Link to="/fellowship" className="blog-dir-link">ISHRS Fellowship</Link>
              <Link to="/doctors" className="blog-dir-link">Meet Our Doctors</Link>
              <Link to="/contact" className="blog-dir-link primary">
                <CalendarCheck size={15} aria-hidden="true" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
