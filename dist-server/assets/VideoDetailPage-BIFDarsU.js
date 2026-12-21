import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, Volume2, Stethoscope, CheckCircle2, CalendarCheck, ArrowRight, BookOpen, Play } from "lucide-react";
import { z as getVideoBySlug, A as getRelatedVideos, y as blogPosts, V as VIDEO_CATEGORIES, d as doctors, getYoutubeEmbedUrl, getYoutubeThumbnail } from "../entry-server.js";
/* empty css                   */
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const formatDisplayDate = (isoDate) => {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
};
const RelatedVideoCard = ({ vid }) => {
  const [thumbFailed, setThumbFailed] = useState(false);
  return /* @__PURE__ */ jsxDEV(Link, { to: `/videos/${vid.slug}`, className: "video-card video-card-link", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "thumbnail-wrapper", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "black-placeholder", children: [
        !thumbFailed && /* @__PURE__ */ jsxDEV(
          "img",
          {
            src: getYoutubeThumbnail(vid.youtubeId),
            alt: vid.title,
            width: 480,
            height: 360,
            className: "video-thumb-img",
            loading: "lazy",
            decoding: "async",
            referrerPolicy: "no-referrer",
            onError: () => setThumbFailed(true)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 44,
            columnNumber: 13
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "thumb-scrim", "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 56,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "play-circle", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(Play, { size: 18, fill: "currentColor" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 58,
          columnNumber: 13
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 57,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 42,
        columnNumber: 9
      }, void 0),
      vid.duration && /* @__PURE__ */ jsxDEV("span", { className: "duration", children: vid.duration }, void 0, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 61,
        columnNumber: 26
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 41,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("h3", { className: "video-title", children: vid.title }, void 0, false, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 64,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("span", { className: "video-card-status", children: "Watch Video Page" }, void 0, false, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 65,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/VideoDetailPage.jsx",
    lineNumber: 40,
    columnNumber: 5
  }, void 0);
};
const VideoDetailPage = () => {
  const { slug } = useParams();
  const video = getVideoBySlug(slug);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  const relatedVideos = useMemo(
    () => video ? getRelatedVideos(video.slug, 3) : [],
    [video]
  );
  const relatedArticles = useMemo(() => {
    if (!video) return [];
    const matched = [];
    const used = /* @__PURE__ */ new Set();
    if (Array.isArray(video.relatedBlogSlugs)) {
      for (const bSlug of video.relatedBlogSlugs) {
        const found = blogPosts.find((p) => p.slug === bSlug);
        if (found && !used.has(found.slug)) {
          matched.push(found);
          used.add(found.slug);
        }
      }
    }
    if (matched.length < 3 && Array.isArray(video.blogCategories)) {
      for (const p of blogPosts) {
        if (used.has(p.slug)) continue;
        if (video.blogCategories.includes(p.categoryId)) {
          matched.push(p);
          used.add(p.slug);
        }
        if (matched.length >= 3) break;
      }
    }
    if (matched.length < 3) {
      for (const p of blogPosts) {
        if (!used.has(p.slug)) {
          matched.push(p);
          used.add(p.slug);
        }
        if (matched.length >= 3) break;
      }
    }
    return matched.slice(0, 3);
  }, [video]);
  if (!video) {
    return /* @__PURE__ */ jsxDEV("div", { className: "video-detail-page", children: /* @__PURE__ */ jsxDEV("div", { className: "vd-shell vd-not-found", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "Video Not Found" }, void 0, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 126,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The requested video page could not be found. Browse our complete clinical video library below." }, void 0, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 127,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/videos", className: "video-action-btn primary", children: [
        /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 131,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Back to All Videos" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 132,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 130,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 125,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 124,
      columnNumber: 7
    }, void 0);
  }
  const categoryLabel = VIDEO_CATEGORIES.find((c) => c.id === video.category)?.label || "Clinic Video";
  const doctorInfo = video.doctorId ? doctors.find((d) => d.id === video.doctorId) : null;
  const embedUrl = getYoutubeEmbedUrl(video.youtubeId, false);
  const publishedDisplay = formatDisplayDate(video.uploadDate);
  return /* @__PURE__ */ jsxDEV("div", { className: "video-detail-page", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "vd-header-band", children: /* @__PURE__ */ jsxDEV("div", { className: "vd-shell", children: [
      /* @__PURE__ */ jsxDEV("nav", { className: "vd-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ jsxDEV(Link, { to: "/", children: "Home" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 152,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 153,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/videos", children: "Videos" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 154,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 155,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-current": "page", children: categoryLabel }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 156,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 151,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "vd-meta-row", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "vd-category-text", children: categoryLabel }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 160,
          columnNumber: 13
        }, void 0),
        video.duration && /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 163,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "tabular-nums", children: video.duration }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 164,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 162,
          columnNumber: 15
        }, void 0),
        publishedDisplay && /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 169,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("time", { dateTime: video.uploadDate, className: "tabular-nums", children: publishedDisplay }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 170,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 168,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 175,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { className: "video-audio-note", children: [
          /* @__PURE__ */ jsxDEV(Volume2, { size: 14, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 177,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Audio Enabled" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 178,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 176,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 159,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { className: "vd-title", children: video.title }, void 0, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 182,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "vd-lead", children: video.desc }, void 0, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 183,
        columnNumber: 11
      }, void 0),
      doctorInfo && /* @__PURE__ */ jsxDEV("div", { className: "vd-author-line", children: [
        /* @__PURE__ */ jsxDEV(Stethoscope, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 187,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: [
          "Featuring",
          " ",
          /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${doctorInfo.id}`, children: doctorInfo.fullName || doctorInfo.name }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 190,
            columnNumber: 17
          }, void 0),
          doctorInfo.title ? ` — ${doctorInfo.title}` : ""
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 188,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 186,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 150,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 149,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "vd-shell vd-main-grid", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "vd-player-col", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "video-container vd-player-frame", children: /* @__PURE__ */ jsxDEV(
          "iframe",
          {
            src: embedUrl,
            title: video.title,
            allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: true,
            className: "iframe-player"
          },
          embedUrl,
          false,
          {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 203,
            columnNumber: 13
          },
          void 0
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 202,
          columnNumber: 11
        }, void 0),
        video.keyHighlights && video.keyHighlights.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "vd-highlight-card", "aria-label": "Key topics covered in this video", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Key Points Covered in This Video" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 215,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "vd-highlight-list", children: video.keyHighlights.map((point, idx) => /* @__PURE__ */ jsxDEV("li", { children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 219,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: point }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 220,
              columnNumber: 21
            }, void 0)
          ] }, idx, true, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 218,
            columnNumber: 19
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 216,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 214,
          columnNumber: 13
        }, void 0),
        video.topics && video.topics.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "vd-topics-row", "aria-label": "Video topics", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "vd-topics-label", children: "Topics:" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 229,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "vd-topics-list", children: video.topics.map((topic) => /* @__PURE__ */ jsxDEV("span", { className: "vd-topic-tag", children: topic }, topic, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 232,
            columnNumber: 19
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 230,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 228,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "vd-bottom-actions", children: [
          /* @__PURE__ */ jsxDEV(Link, { to: "/videos", className: "video-action-btn secondary", children: [
            /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 242,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "All Clinical Videos" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 243,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 241,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "video-action-btn primary", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 246,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Book Consultation" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 247,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 245,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 240,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 201,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("aside", { className: "vd-sidebar", "aria-label": "Related procedures and resources", children: [
        video.relatedServices && video.relatedServices.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "vd-side-card", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Related Procedures" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 255,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "vd-side-links", children: [
            video.relatedServices.map((svc) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: `/service/${svc.id}`, children: [
              /* @__PURE__ */ jsxDEV("span", { children: svc.label }, void 0, false, {
                fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                lineNumber: 260,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                lineNumber: 261,
                columnNumber: 23
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 259,
              columnNumber: 21
            }, void 0) }, svc.id, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 258,
              columnNumber: 19
            }, void 0)),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/hair-transplant-cost-pakistan", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Hair Transplant Cost in Pakistan" }, void 0, false, {
                fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                lineNumber: 267,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                lineNumber: 268,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 266,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 265,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/fellowship", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "ISHRS Fellowship Program" }, void 0, false, {
                fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                lineNumber: 273,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                lineNumber: 274,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 272,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 271,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 256,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 254,
          columnNumber: 13
        }, void 0),
        doctorInfo && /* @__PURE__ */ jsxDEV("div", { className: "vd-side-card", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "About the Surgeon" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 283,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "vd-side-desc", children: [
            "Explore credentials, international board memberships, and verified patient cases for",
            " ",
            /* @__PURE__ */ jsxDEV("strong", { children: doctorInfo.fullName || doctorInfo.name }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 286,
              columnNumber: 17
            }, void 0),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 284,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${doctorInfo.id}`, className: "video-action-btn secondary vd-full-btn", children: /* @__PURE__ */ jsxDEV("span", { children: "View Surgeon Profile" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 289,
            columnNumber: 17
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 288,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 282,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "vd-side-card", children: [
          /* @__PURE__ */ jsxDEV("h2", { children: "Request an Evaluation" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 295,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "vd-side-desc", children: "Speak directly with our Islamabad or Peshawar surgical desk for donor assessment and a tailored graft plan." }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 296,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "video-action-btn primary vd-full-btn", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 300,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Schedule Consultation" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 301,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 299,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 294,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 252,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 200,
      columnNumber: 7
    }, void 0),
    relatedArticles.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "vd-related-band", "aria-label": "Related patient guides and articles", children: /* @__PURE__ */ jsxDEV("div", { className: "vd-shell", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "vd-section-head", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "vd-section-title", children: "Related Articles & Patient Guides" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 312,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "vd-section-sub", children: "Read surgeon-reviewed guides expanding on the topics discussed in this video." }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 313,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 311,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "vd-see-all-link", children: [
          /* @__PURE__ */ jsxDEV(BookOpen, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 318,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "View All Articles" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 319,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 317,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 310,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "vd-article-grid", children: relatedArticles.map((art) => /* @__PURE__ */ jsxDEV("article", { className: "vd-article-card", children: [
        /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: `/blog/${art.slug}`,
            className: "vd-article-media",
            "aria-label": `Read article: ${art.h1}`,
            children: /* @__PURE__ */ jsxDEV(
              "img",
              {
                src: art.coverImage,
                alt: art.coverAlt,
                width: art.coverWidth,
                height: art.coverHeight,
                loading: "lazy",
                decoding: "async"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                lineNumber: 331,
                columnNumber: 21
              },
              void 0
            )
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 326,
            columnNumber: 19
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "vd-article-body", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "vd-article-meta", children: [
            art.categoryLabel,
            " · ",
            art.readTime
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 341,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: /* @__PURE__ */ jsxDEV(Link, { to: `/blog/${art.slug}`, children: art.h1 }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 345,
            columnNumber: 23
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 344,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: `/blog/${art.slug}`,
              className: "vd-article-read",
              "aria-label": `Read full guide: ${art.h1}`,
              children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Read Full Guide" }, void 0, false, {
                  fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                  lineNumber: 352,
                  columnNumber: 23
                }, void 0),
                /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/VideoDetailPage.jsx",
                  lineNumber: 353,
                  columnNumber: 23
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/VideoDetailPage.jsx",
              lineNumber: 347,
              columnNumber: 21
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 340,
          columnNumber: 19
        }, void 0)
      ] }, art.slug, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 325,
        columnNumber: 17
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 323,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 309,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 308,
      columnNumber: 9
    }, void 0),
    relatedVideos.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "vd-more-videos-band", "aria-label": "More clinical videos", children: /* @__PURE__ */ jsxDEV("div", { className: "vd-shell", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "vd-section-head", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "vd-section-title", children: "More Clinical Videos" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 368,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "vd-section-sub", children: "Continue watching surgeon talks, patient stories, and procedure guides from HTI." }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 369,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 367,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/videos", className: "vd-see-all-link", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Browse Full Library" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 374,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoDetailPage.jsx",
            lineNumber: 375,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoDetailPage.jsx",
          lineNumber: 373,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 366,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "video-grid", children: relatedVideos.map((vid) => /* @__PURE__ */ jsxDEV(RelatedVideoCard, { vid }, vid.id, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 381,
        columnNumber: 17
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/VideoDetailPage.jsx",
        lineNumber: 379,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 365,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/VideoDetailPage.jsx",
      lineNumber: 364,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/VideoDetailPage.jsx",
    lineNumber: 148,
    columnNumber: 5
  }, void 0);
};
export {
  VideoDetailPage as default
};
