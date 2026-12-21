import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, PenLine, Search, X, ArrowRight, CalendarCheck } from "lucide-react";
import { D as useAuth, y as blogPosts, E as BLOG_CATEGORIES, G as MEDICAL_DISCLAIMER } from "../entry-server.js";
import { f as fetchPublishedBlogPosts, m as mergeBuiltInAndCloudPosts } from "./blogService-CHAjoPet.js";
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
    month: "short",
    day: "numeric"
  });
};
const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cloudPosts, setCloudPosts] = useState([]);
  const { isAdmin } = useAuth();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    let active = true;
    fetchPublishedBlogPosts().then((posts) => {
      if (active && Array.isArray(posts)) setCloudPosts(posts);
    }).catch(() => {
    });
    return () => {
      active = false;
    };
  }, []);
  const allPosts = useMemo(
    () => cloudPosts.length > 0 ? mergeBuiltInAndCloudPosts(cloudPosts) : blogPosts,
    [cloudPosts]
  );
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const catMatch = activeCategory === "all" || post.categoryId === activeCategory;
      if (!catMatch) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        post.h1,
        post.excerpt,
        post.categoryLabel,
        post.authorName,
        ...post.keyTakeaways || []
      ].join(" ").toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, allPosts, normalizedQuery]);
  const featuredPost = activeCategory === "all" && !normalizedQuery ? filteredPosts.find((p) => p.featured) || filteredPosts[0] : null;
  const secondaryPosts = featuredPost ? filteredPosts.filter((p) => p.slug !== featuredPost.slug) : filteredPosts;
  return /* @__PURE__ */ jsxDEV("div", { className: "blog-page", children: [
    /* @__PURE__ */ jsxDEV("section", { className: "blog-hero-band", children: /* @__PURE__ */ jsxDEV("div", { className: "blog-shell", children: [
      /* @__PURE__ */ jsxDEV("nav", { className: "blog-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ jsxDEV(Link, { to: "/", children: "Home" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 85,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 86,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-current": "page", children: "Blog" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 87,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 84,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "blog-eyebrow", children: "Clinical Journal & Patient Guides · Islamabad & Peshawar" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 90,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { className: "blog-main-title", children: "Hair Restoration & Scalp Care Articles" }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 93,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "blog-main-lead", children: "Evidence-based guides written and reviewed by HTI surgeons covering FUE, FUT, hairline planning, recovery stages, facial hair restoration, and supportive PRP or exosome therapy." }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 96,
        columnNumber: 11
      }, void 0),
      isAdmin && /* @__PURE__ */ jsxDEV("p", { style: { margin: "0 0 18px" }, children: /* @__PURE__ */ jsxDEV(Link, { to: "/admin/blog", className: "blog-read-link", children: [
        /* @__PURE__ */ jsxDEV(PenLine, { size: 15, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 103,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Open No-Code Blog Studio (Add / Edit Articles)" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 104,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 102,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 101,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "blog-controls-row", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "blog-search-wrap", role: "search", children: [
          /* @__PURE__ */ jsxDEV(Search, { size: 17, className: "blog-search-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 111,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "search",
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              placeholder: "Search topics: FUE, recovery, PRP, beard, cost...",
              "aria-label": "Search blog articles",
              className: "blog-search-input"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 112,
              columnNumber: 15
            },
            void 0
          ),
          searchQuery && /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setSearchQuery(""),
              className: "blog-search-clear",
              "aria-label": "Clear blog search",
              children: /* @__PURE__ */ jsxDEV(X, { size: 15, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 127,
                columnNumber: 19
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 121,
              columnNumber: 17
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 110,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "blog-category-tabs", role: "tablist", "aria-label": "Filter articles by category", children: BLOG_CATEGORIES.map((cat) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeCategory === cat.id,
            className: `blog-cat-tab ${activeCategory === cat.id ? "active" : ""}`,
            onClick: () => setActiveCategory(cat.id),
            children: cat.label
          },
          cat.id,
          false,
          {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 134,
            columnNumber: 17
          },
          void 0
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 132,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 109,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPage.jsx",
      lineNumber: 83,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogPage.jsx",
      lineNumber: 82,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "blog-content-band", "aria-label": "Published clinical articles", children: /* @__PURE__ */ jsxDEV("div", { className: "blog-shell", children: [
      filteredPosts.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "blog-empty-state", children: [
        /* @__PURE__ */ jsxDEV("h2", { children: "No matching articles found" }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 154,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: "Try clearing your search or switching back to all clinical categories." }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 155,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "blog-reset-btn",
            onClick: () => {
              setActiveCategory("all");
              setSearchQuery("");
            },
            children: "Show All Articles"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 158,
            columnNumber: 15
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 153,
        columnNumber: 13
      }, void 0) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
        featuredPost && /* @__PURE__ */ jsxDEV("article", { className: "blog-lead-card", children: [
          /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: `/blog/${featuredPost.slug}`,
              className: "blog-lead-media",
              "aria-label": `Read featured article: ${featuredPost.h1}`,
              children: /* @__PURE__ */ jsxDEV(
                "img",
                {
                  src: featuredPost.coverImage,
                  alt: featuredPost.coverAlt,
                  width: featuredPost.coverWidth,
                  height: featuredPost.coverHeight,
                  loading: "eager",
                  decoding: "async",
                  fetchPriority: "high"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/BlogPage.jsx",
                  lineNumber: 178,
                  columnNumber: 21
                },
                void 0
              )
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 173,
              columnNumber: 19
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "blog-lead-body", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "blog-meta-line", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "blog-meta-kicker", children: "Featured Guide" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 191,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 192,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: featuredPost.categoryLabel }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 193,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 194,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("time", { dateTime: featuredPost.updatedAt, className: "tabular-nums", children: [
                "Updated ",
                formatDisplayDate(featuredPost.updatedAt)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 195,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 198,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { className: "tabular-nums", children: featuredPost.readTime }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 199,
                columnNumber: 23
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 190,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("h2", { className: "blog-lead-title", children: /* @__PURE__ */ jsxDEV(Link, { to: `/blog/${featuredPost.slug}`, children: featuredPost.h1 }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 203,
              columnNumber: 23
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 202,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { className: "blog-lead-excerpt", children: featuredPost.excerpt }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 206,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "blog-card-footer", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "blog-byline", children: [
                /* @__PURE__ */ jsxDEV("span", { children: "By " }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogPage.jsx",
                  lineNumber: 210,
                  columnNumber: 25
                }, void 0),
                /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${featuredPost.authorId}`, children: featuredPost.authorName }, void 0, false, {
                  fileName: "/app/applet/src/components/BlogPage.jsx",
                  lineNumber: 211,
                  columnNumber: 25
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 209,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV(
                Link,
                {
                  to: `/blog/${featuredPost.slug}`,
                  className: "blog-read-link",
                  "aria-label": `Read full guide: ${featuredPost.h1}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Read Full Guide" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogPage.jsx",
                      lineNumber: 221,
                      columnNumber: 25
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogPage.jsx",
                      lineNumber: 222,
                      columnNumber: 25
                    }, void 0)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/BlogPage.jsx",
                  lineNumber: 216,
                  columnNumber: 23
                },
                void 0
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 208,
              columnNumber: 21
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 189,
            columnNumber: 19
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 172,
          columnNumber: 17
        }, void 0),
        secondaryPosts.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "blog-articles-grid", children: secondaryPosts.map((post, idx) => /* @__PURE__ */ jsxDEV("article", { className: "blog-article-card", children: [
          /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: `/blog/${post.slug}`,
              className: "blog-card-media",
              "aria-label": `Read article: ${post.h1}`,
              children: /* @__PURE__ */ jsxDEV(
                "img",
                {
                  src: post.coverImage,
                  alt: post.coverAlt,
                  width: post.coverWidth,
                  height: post.coverHeight,
                  loading: !featuredPost && idx === 0 ? "eager" : "lazy",
                  decoding: "async"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/BlogPage.jsx",
                  lineNumber: 238,
                  columnNumber: 25
                },
                void 0
              )
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 233,
              columnNumber: 23
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "blog-card-body", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "blog-meta-line", children: [
              /* @__PURE__ */ jsxDEV("span", { children: post.categoryLabel }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 250,
                columnNumber: 27
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 251,
                columnNumber: 27
              }, void 0),
              /* @__PURE__ */ jsxDEV("time", { dateTime: post.updatedAt, className: "tabular-nums", children: formatDisplayDate(post.updatedAt) }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 252,
                columnNumber: 27
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 255,
                columnNumber: 27
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { className: "tabular-nums", children: post.readTime }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 256,
                columnNumber: 27
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 249,
              columnNumber: 25
            }, void 0),
            /* @__PURE__ */ jsxDEV("h2", { className: "blog-card-title", children: /* @__PURE__ */ jsxDEV(Link, { to: `/blog/${post.slug}`, children: post.h1 }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 260,
              columnNumber: 27
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 259,
              columnNumber: 25
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { className: "blog-card-excerpt", children: post.excerpt }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 263,
              columnNumber: 25
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "blog-card-footer", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "blog-byline", children: /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${post.authorId}`, children: post.authorName }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 267,
                columnNumber: 29
              }, void 0) }, void 0, false, {
                fileName: "/app/applet/src/components/BlogPage.jsx",
                lineNumber: 266,
                columnNumber: 27
              }, void 0),
              /* @__PURE__ */ jsxDEV(
                Link,
                {
                  to: `/blog/${post.slug}`,
                  className: "blog-read-link",
                  "aria-label": `Read article: ${post.h1}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Read Article" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogPage.jsx",
                      lineNumber: 277,
                      columnNumber: 29
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                      fileName: "/app/applet/src/components/BlogPage.jsx",
                      lineNumber: 278,
                      columnNumber: 29
                    }, void 0)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/BlogPage.jsx",
                  lineNumber: 272,
                  columnNumber: 27
                },
                void 0
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 265,
              columnNumber: 25
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 248,
            columnNumber: 23
          }, void 0)
        ] }, post.slug, true, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 232,
          columnNumber: 21
        }, void 0)) }, void 0, false, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 230,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 170,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("aside", { className: "blog-disclaimer-box", "aria-label": "Medical disclaimer", children: /* @__PURE__ */ jsxDEV("p", { children: MEDICAL_DISCLAIMER }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 290,
        columnNumber: 13
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 289,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("section", { className: "blog-directory-strip", "aria-label": "Related clinic resources", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Explore Procedures, Outcomes & Surgeon Profiles" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 295,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Connect clinical articles directly with our surgical services, documented before-and-after results, and Islamabad or Peshawar consultation desk." }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 296,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 294,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "blog-directory-links", children: [
          /* @__PURE__ */ jsxDEV(Link, { to: "/videos", className: "blog-dir-link", children: "Clinical Videos" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 301,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/services", className: "blog-dir-link", children: "FUE & FUT Services" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 302,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/gallery", className: "blog-dir-link", children: "Results Gallery" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 303,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/hair-transplant-cost-pakistan", className: "blog-dir-link", children: "Cost Guide" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 304,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/fellowship", className: "blog-dir-link", children: "ISHRS Fellowship" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 305,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/doctors", className: "blog-dir-link", children: "Meet Our Doctors" }, void 0, false, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 306,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "blog-dir-link primary", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 308,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Book Consultation" }, void 0, false, {
              fileName: "/app/applet/src/components/BlogPage.jsx",
              lineNumber: 309,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/BlogPage.jsx",
            lineNumber: 307,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/BlogPage.jsx",
          lineNumber: 300,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/BlogPage.jsx",
        lineNumber: 293,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/BlogPage.jsx",
      lineNumber: 151,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/BlogPage.jsx",
      lineNumber: 150,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/BlogPage.jsx",
    lineNumber: 81,
    columnNumber: 5
  }, void 0);
};
export {
  BlogPage as default
};
