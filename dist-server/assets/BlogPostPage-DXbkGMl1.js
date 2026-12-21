import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, Stethoscope, PenLine, CheckCircle2, CalendarCheck, ArrowRight, Play } from "lucide-react";
import { D as useAuth, y as blogPosts, H as getRelatedVideosForPost, G as MEDICAL_DISCLAIMER, getYoutubeThumbnail } from "../entry-server.js";
import { m as mergeBuiltInAndCloudPosts, a as fetchAllAdminBlogPosts, f as fetchPublishedBlogPosts } from "./blogService-CHAjoPet.js";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
import "firebase/firestore";
import "./firebaseClient-DXWaF1wB.js";
import "firebase/app";
import "firebase/auth";
const formatDisplayDate = (isoDate) => {
  if (!isoDate) return "";
  const d = /* @__PURE__ */ new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
};
const BlogPostPage = () => {
  const { slug } = useParams();
  const { isAdmin } = useAuth();
  const [cloudPosts, setCloudPosts] = useState([]);
  const [loadingCloud, setLoadingCloud] = useState(
    () => !blogPosts.some((b) => b.slug.toLowerCase() === String(slug || "").toLowerCase())
  );
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  useEffect(() => {
    let active = true;
    const loader = isAdmin ? fetchAllAdminBlogPosts : fetchPublishedBlogPosts;
    loader().then((posts) => {
      if (active && Array.isArray(posts)) setCloudPosts(posts);
    }).catch(() => {
    }).finally(() => {
      if (active) setLoadingCloud(false);
    });
    return () => {
      active = false;
    };
  }, [isAdmin, slug]);
  const allPosts = useMemo(
    () => cloudPosts.length > 0 ? mergeBuiltInAndCloudPosts(cloudPosts) : blogPosts,
    [cloudPosts]
  );
  const normalizedSlug = String(slug || "").toLowerCase().trim();
  const post = allPosts.find((p) => p.slug.toLowerCase() === normalizedSlug);
  const relatedPosts = useMemo(() => {
    const others = allPosts.filter((p) => p.slug.toLowerCase() !== normalizedSlug);
    if (!post) return others.slice(0, 3);
    const sameCat = others.filter((p) => p.categoryId === post.categoryId);
    const diffCat = others.filter((p) => p.categoryId !== post.categoryId);
    return [...sameCat, ...diffCat].slice(0, 3);
  }, [allPosts, normalizedSlug, post]);
  const relatedVideos = useMemo(
    () => post ? getRelatedVideosForPost(post, 3) : [],
    [post]
  );
  useEffect(() => {
    if (!post) return;
    const isBuiltInStatic = blogPosts.some((b) => b.slug.toLowerCase() === normalizedSlug);
    if (isBuiltInStatic) return;
    const setMetaTag = (attr, key, val) => {
      if (!val) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", val);
    };
    const pageTitle = post.seoTitle || `${post.h1} | HTI Blog`;
    const pageDesc = post.metaDescription || post.excerpt || "";
    const pageUrl = `https://hti.com.pk/blog/${post.slug}`;
    const rawImg = post.coverImage || "";
    const pageImg = rawImg.startsWith("http") ? rawImg : rawImg.startsWith("/") ? `https://hti.com.pk${rawImg}` : "https://hti.com.pk/hti-preview.jpg";
    document.title = pageTitle;
    setMetaTag("name", "description", pageDesc);
    setMetaTag(
      "name",
      "robots",
      post.status === "draft" ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    setMetaTag("property", "og:type", "article");
    setMetaTag("property", "og:title", pageTitle);
    setMetaTag("property", "og:description", pageDesc);
    setMetaTag("property", "og:url", pageUrl);
    setMetaTag("property", "og:image", pageImg);
    setMetaTag("property", "og:image:alt", post.coverAlt || post.h1);
    setMetaTag("name", "twitter:title", pageTitle);
    setMetaTag("name", "twitter:description", pageDesc);
    setMetaTag("name", "twitter:image", pageImg);
    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", pageUrl);
  }, [normalizedSlug, post]);
  if (!post && loadingCloud) {
    return /* @__PURE__ */ jsxDEV("div", { className: "blog-post-page", children: /* @__PURE__ */ jsxDEV("div", { className: "bp-shell bp-not-found", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "Loading Clinical Article…" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 147,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Retrieving latest article details from Hair Transplant Institute." }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 148,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 146,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 145,
      columnNumber: 7
    }, void 0);
  }
  if (!post) {
    return /* @__PURE__ */ jsxDEV("div", { className: "blog-post-page", children: /* @__PURE__ */ jsxDEV("div", { className: "bp-shell bp-not-found", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "Article Not Found" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 158,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The requested clinical article could not be located. Browse our full journal for current patient guides." }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 159,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "bp-back-btn", children: [
        /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 163,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "View All Blog Articles" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 164,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 162,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 157,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 156,
      columnNumber: 7
    }, void 0);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "blog-post-page", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "bp-header-band", children: /* @__PURE__ */ jsxDEV("div", { className: "bp-shell", children: [
      /* @__PURE__ */ jsxDEV("nav", { className: "bp-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ jsxDEV(Link, { to: "/", children: "Home" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 176,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 177,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/blog", children: "Blog" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 178,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 179,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-current": "page", children: post.categoryLabel }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 180,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 175,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "bp-meta-row", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "bp-category-text", children: post.categoryLabel }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 184,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 185,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("time", { dateTime: post.publishedAt, className: "tabular-nums", children: [
          "Published ",
          formatDisplayDate(post.publishedAt)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 186,
          columnNumber: 13
        }, void 0),
        post.updatedAt && post.updatedAt !== post.publishedAt && /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 191,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("time", { dateTime: post.updatedAt, className: "tabular-nums", children: [
            "Updated ",
            formatDisplayDate(post.updatedAt)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 192,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 190,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 197,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { className: "tabular-nums", children: post.readTime }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 198,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 183,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { className: "bp-title", children: post.h1 }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 201,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "bp-lead", children: post.excerpt }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 202,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "bp-author-line", children: [
        /* @__PURE__ */ jsxDEV(Stethoscope, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 205,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Written by",
          " ",
          /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${post.authorId}`, children: post.authorName }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 208,
            columnNumber: 15
          }, void 0),
          " (",
          post.authorCredentials,
          ") · ",
          post.reviewedBy
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 206,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 204,
        columnNumber: 11
      }, void 0),
      isAdmin && /* @__PURE__ */ jsxDEV("p", { style: { margin: "12px 0 0" }, children: /* @__PURE__ */ jsxDEV(Link, { to: "/admin/blog", className: "bp-related-link", children: [
        /* @__PURE__ */ jsxDEV(PenLine, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 216,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Manage / Edit in Blog Studio" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 217,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 215,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 214,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 174,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 173,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "bp-shell bp-layout-grid", children: [
      /* @__PURE__ */ jsxDEV("article", { className: "bp-article-col", children: [
        /* @__PURE__ */ jsxDEV("figure", { className: "bp-cover-figure", children: [
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: post.coverImage,
              alt: post.coverAlt,
              width: post.coverWidth,
              height: post.coverHeight,
              loading: "eager",
              decoding: "async",
              fetchPriority: "high"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 227,
              columnNumber: 13
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("figcaption", { children: post.coverAlt }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 236,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 226,
          columnNumber: 11
        }, void 0),
        post.keyTakeaways && post.keyTakeaways.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "bp-takeaways", "aria-label": "Key clinical takeaways", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Key Clinical Takeaways" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 241,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { children: post.keyTakeaways.map((item, idx) => /* @__PURE__ */ jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 245,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: item }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 246,
              columnNumber: 21
            }, void 0)
          ] }, idx, true, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 244,
            columnNumber: 19
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 242,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 240,
          columnNumber: 13
        }, void 0),
        post.sections.map((section, sectionIdx) => /* @__PURE__ */ jsxDEV(
          "section",
          {
            id: section.id,
            className: "bp-article-section",
            children: [
              /* @__PURE__ */ jsxDEV("h2", { children: section.heading }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 259,
                columnNumber: 15
              }, void 0),
              section.paragraphs?.map((para, pIdx) => /* @__PURE__ */ jsxDEV(
                "p",
                {
                  className: sectionIdx === 0 && pIdx === 0 ? "bp-opening-para" : void 0,
                  children: para
                },
                pIdx,
                false,
                {
                  fileName: "/app/applet/src/components/BlogPostPage.jsx",
                  lineNumber: 262,
                  columnNumber: 17
                },
                void 0
              )),
              section.bullets && section.bullets.length > 0 && /* @__PURE__ */ jsxDEV("ul", { className: "bp-bullet-list", children: section.bullets.map((b, bIdx) => /* @__PURE__ */ jsxDEV("li", { children: b }, bIdx, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 275,
                columnNumber: 21
              }, void 0)) }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 273,
                columnNumber: 17
              }, void 0),
              section.numbered && section.numbered.length > 0 && /* @__PURE__ */ jsxDEV("ol", { className: "bp-numbered-list", children: section.numbered.map((n, nIdx) => /* @__PURE__ */ jsxDEV("li", { children: n }, nIdx, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 283,
                columnNumber: 21
              }, void 0)) }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 281,
                columnNumber: 17
              }, void 0),
              section.subsections?.map((sub, sIdx) => /* @__PURE__ */ jsxDEV("div", { className: "bp-subsection", children: [
                /* @__PURE__ */ jsxDEV("h3", { children: sub.heading }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogPostPage.jsx",
                  lineNumber: 290,
                  columnNumber: 19
                }, void 0),
                sub.paragraphs?.map((sp, spIdx) => /* @__PURE__ */ jsxDEV("p", { children: sp }, spIdx, false, {
                  fileName: "/app/applet/src/components/BlogPostPage.jsx",
                  lineNumber: 292,
                  columnNumber: 21
                }, void 0))
              ] }, sIdx, true, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 289,
                columnNumber: 17
              }, void 0))
            ]
          },
          section.id,
          true,
          {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 254,
            columnNumber: 13
          },
          void 0
        )),
        post.faq && post.faq.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "bp-faq-section", "aria-label": "Frequently asked patient questions", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Common Patient Questions" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 301,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "bp-faq-list", children: post.faq.map((item, idx) => /* @__PURE__ */ jsxDEV("details", { className: "bp-faq-item", children: [
            /* @__PURE__ */ jsxDEV("summary", { children: item.q }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 305,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { children: item.a }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 306,
              columnNumber: 21
            }, void 0)
          ] }, idx, true, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 304,
            columnNumber: 19
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 302,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 300,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("aside", { className: "bp-disclaimer", "aria-label": "Medical disclaimer", children: /* @__PURE__ */ jsxDEV("p", { children: MEDICAL_DISCLAIMER }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 314,
          columnNumber: 13
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 313,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "bp-bottom-nav", children: [
          /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "bp-back-btn", children: [
            /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 319,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "All Blog Articles" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 320,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 318,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "bp-cta-btn", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 323,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Book Surgeon Evaluation" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 324,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 322,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 317,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 225,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("aside", { className: "bp-sidebar", "aria-label": "Article table of contents and links", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bp-sidebar-card", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "On This Page" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 331,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("nav", { "aria-label": "Table of contents", children: /* @__PURE__ */ jsxDEV("ol", { className: "bp-toc-list", children: post.sections.map((section) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: `#${section.id}`, children: section.heading }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 336,
            columnNumber: 21
          }, void 0) }, section.id, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 335,
            columnNumber: 19
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 333,
            columnNumber: 15
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 332,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 330,
          columnNumber: 11
        }, void 0),
        post.internalLinks && post.internalLinks.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "bp-sidebar-card", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Related Procedures & Guides" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 345,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "bp-sidebar-links", children: post.internalLinks.map((link) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: link.to, children: [
            /* @__PURE__ */ jsxDEV("span", { children: link.label }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 350,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 351,
              columnNumber: 23
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 349,
            columnNumber: 21
          }, void 0) }, link.to, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 348,
            columnNumber: 19
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 346,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 344,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "bp-sidebar-card bp-sidebar-cta", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Personal Scalp Assessment" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 360,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Speak directly with our Islamabad or Peshawar surgical desk for a tailored graft and treatment plan." }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 361,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "bp-cta-btn full", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 365,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Schedule Consultation" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 366,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 364,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 359,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 329,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 224,
      columnNumber: 7
    }, void 0),
    relatedVideos.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "bp-videos-band", "aria-label": "Suggested clinical videos", children: /* @__PURE__ */ jsxDEV("div", { className: "bp-shell", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "bp-videos-head", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "bp-related-heading", children: "Suggested Clinical Videos" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 377,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "bp-videos-sub", children: "Watch surgeon talks, patient stories, and procedure breakdowns related to this article." }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 378,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 376,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/videos", className: "bp-related-link", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Browse All Videos" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 383,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 384,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 382,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 375,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "bp-related-grid", children: relatedVideos.map((vid) => /* @__PURE__ */ jsxDEV(
        Link,
        {
          to: `/videos/${vid.slug}`,
          className: "bp-video-card",
          "aria-label": `Watch video: ${vid.title}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bp-video-thumb", children: [
              /* @__PURE__ */ jsxDEV(
                "img",
                {
                  src: getYoutubeThumbnail(vid.youtubeId),
                  alt: vid.title,
                  width: 480,
                  height: 360,
                  loading: "lazy",
                  decoding: "async",
                  referrerPolicy: "no-referrer"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/BlogPostPage.jsx",
                  lineNumber: 397,
                  columnNumber: 21
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV("div", { className: "bp-video-scrim", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 406,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "bp-video-play", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(Play, { size: 18, fill: "currentColor" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 408,
                columnNumber: 23
              }, void 0) }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 407,
                columnNumber: 21
              }, void 0),
              vid.duration && /* @__PURE__ */ jsxDEV("span", { className: "bp-video-duration", children: vid.duration }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 411,
                columnNumber: 23
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 396,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV("h3", { children: vid.title }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 414,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { className: "bp-video-cta", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Watch Video Page" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 416,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 417,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogPostPage.jsx",
              lineNumber: 415,
              columnNumber: 19
            }, void 0)
          ]
        },
        vid.id,
        true,
        {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 390,
          columnNumber: 17
        },
        void 0
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 388,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 374,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 373,
      columnNumber: 9
    }, void 0),
    relatedPosts.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "bp-related-band", "aria-label": "More HTI articles", children: /* @__PURE__ */ jsxDEV("div", { className: "bp-shell", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "bp-related-heading", children: "Continue Reading" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 429,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "bp-related-grid", children: relatedPosts.map((rel) => /* @__PURE__ */ jsxDEV("article", { className: "bp-related-card", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bp-meta-row", children: [
          /* @__PURE__ */ jsxDEV("span", { children: rel.categoryLabel }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 434,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 435,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "tabular-nums", children: rel.readTime }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 436,
            columnNumber: 21
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 433,
          columnNumber: 19
        }, void 0),
        /* @__PURE__ */ jsxDEV("h3", { children: /* @__PURE__ */ jsxDEV(Link, { to: `/blog/${rel.slug}`, children: rel.h1 }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 439,
          columnNumber: 21
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPostPage.jsx",
          lineNumber: 438,
          columnNumber: 19
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: `/blog/${rel.slug}`,
            className: "bp-related-link",
            "aria-label": `Read article: ${rel.h1}`,
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Read Article" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 446,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPostPage.jsx",
                lineNumber: 447,
                columnNumber: 21
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/BlogPostPage.jsx",
            lineNumber: 441,
            columnNumber: 19
          },
          void 0
        )
      ] }, rel.slug, true, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 432,
        columnNumber: 17
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPostPage.jsx",
        lineNumber: 430,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 428,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogPostPage.jsx",
      lineNumber: 427,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/BlogPostPage.jsx",
    lineNumber: 172,
    columnNumber: 5
  }, void 0);
};
export {
  BlogPostPage as default
};
