import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Volume2, CalendarCheck, BookOpen, ArrowRight, Play } from "lucide-react";
import { clinicVideos, getYoutubeEmbedUrl, V as VIDEO_CATEGORIES, y as blogPosts, getYoutubeThumbnail } from "../entry-server.js";
/* empty css                   */
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const VideoCard = ({ vid, isActive }) => {
  const [thumbFailed, setThumbFailed] = useState(false);
  return /* @__PURE__ */ jsxDEV(
    Link,
    {
      to: `/videos/${vid.slug}`,
      className: `video-card video-card-link ${isActive ? "is-playing" : ""}`,
      "aria-label": `Watch video: ${vid.title}`,
      children: [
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
                fileName: "/app/applet/src/components/VideoPage.jsx",
                lineNumber: 25,
                columnNumber: 13
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "thumb-scrim", "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 37,
              columnNumber: 11
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "play-circle", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(Play, { size: 20, fill: "currentColor" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 39,
              columnNumber: 13
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 38,
              columnNumber: 11
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 23,
            columnNumber: 9
          }, void 0),
          vid.duration && /* @__PURE__ */ jsxDEV("span", { className: "duration", children: vid.duration }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 42,
            columnNumber: 26
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 22,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("h3", { className: "video-title", children: vid.title }, void 0, false, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 45,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "video-card-desc", children: vid.desc }, void 0, false, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 46,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { className: "video-card-status", children: isActive ? "Featured Above · Open Video Page" : "Watch Full Video Page" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 47,
          columnNumber: 7
        }, void 0)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/VideoPage.jsx",
      lineNumber: 17,
      columnNumber: 5
    },
    void 0
  );
};
const VideoPage = () => {
  const [searchParams] = useSearchParams();
  const initialQueryId = searchParams.get("v");
  const selectedVideo = clinicVideos.find((v) => v.youtubeId === initialQueryId || v.slug === initialQueryId) || clinicVideos[0];
  const [activeCategory, setActiveCategory] = useState("all");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const filteredVideos = useMemo(() => {
    if (activeCategory === "all") return clinicVideos;
    return clinicVideos.filter((vid) => vid.category === activeCategory);
  }, [activeCategory]);
  const embedUrl = getYoutubeEmbedUrl(selectedVideo.youtubeId, Boolean(initialQueryId));
  const categoryLabel = VIDEO_CATEGORIES.find((c) => c.id === selectedVideo.category)?.label || "Clinic Video";
  return /* @__PURE__ */ jsxDEV("div", { className: "video-page", children: [
    /* @__PURE__ */ jsxDEV("section", { className: "main-video-section", "aria-label": "Featured video player", children: /* @__PURE__ */ jsxDEV("div", { className: "video-player-shell", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "video-kicker", children: [
        /* @__PURE__ */ jsxDEV("span", { children: categoryLabel }, void 0, false, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 82,
          columnNumber: 13
        }, void 0),
        selectedVideo.duration && /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 85,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: selectedVideo.duration }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 86,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 84,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 89,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { className: "video-audio-note", children: [
          /* @__PURE__ */ jsxDEV(Volume2, { size: 14, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 91,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Full Audio Enabled" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 92,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 90,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 81,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { className: "page-title", children: selectedVideo.title }, void 0, false, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 96,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "video-container", children: /* @__PURE__ */ jsxDEV(
        "iframe",
        {
          src: embedUrl,
          title: selectedVideo.title,
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
          allowFullScreen: true,
          className: "iframe-player"
        },
        embedUrl,
        false,
        {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 99,
          columnNumber: 13
        },
        void 0
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 98,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "video-description-bar", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "video-description", children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "desc-title", children: "About This Video" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 111,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "desc-text", children: selectedVideo.desc }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 112,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 110,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "video-player-actions", children: [
          /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: `/videos/${selectedVideo.slug}`,
              className: "video-action-btn secondary",
              children: /* @__PURE__ */ jsxDEV("span", { children: "Open Video Page" }, void 0, false, {
                fileName: "/app/applet/src/components/VideoPage.jsx",
                lineNumber: 120,
                columnNumber: 17
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 116,
              columnNumber: 15
            },
            void 0
          ),
          selectedVideo.doctorId && /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: `/doctor/${selectedVideo.doctorId}`,
              className: "video-action-btn secondary",
              children: /* @__PURE__ */ jsxDEV("span", { children: "Surgeon Profile" }, void 0, false, {
                fileName: "/app/applet/src/components/VideoPage.jsx",
                lineNumber: 127,
                columnNumber: 19
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 123,
              columnNumber: 17
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "video-action-btn primary", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 131,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Book Consultation" }, void 0, false, {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 132,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 130,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 115,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 109,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoPage.jsx",
      lineNumber: 80,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/VideoPage.jsx",
      lineNumber: 79,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "video-gallery-section", "aria-label": "Clinic video library", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "video-gallery-header", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "category-title", children: "HTI Clinic Video Library" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 142,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "video-library-sub", children: "Every video opens on its own full guide page with key takeaways, related procedures, and matching articles." }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 143,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 141,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "video-category-tabs",
            role: "tablist",
            "aria-label": "Filter videos by topic",
            children: VIDEO_CATEGORIES.map((cat) => /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeCategory === cat.id,
                className: `video-cat-tab ${activeCategory === cat.id ? "active" : ""}`,
                onClick: () => setActiveCategory(cat.id),
                children: cat.label
              },
              cat.id,
              false,
              {
                fileName: "/app/applet/src/components/VideoPage.jsx",
                lineNumber: 154,
                columnNumber: 15
              },
              void 0
            ))
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 148,
            columnNumber: 11
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 140,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "video-grid", children: filteredVideos.map((vid) => /* @__PURE__ */ jsxDEV(
        VideoCard,
        {
          vid,
          isActive: vid.youtubeId === selectedVideo.youtubeId
        },
        vid.id,
        false,
        {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 170,
          columnNumber: 13
        },
        void 0
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 168,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoPage.jsx",
      lineNumber: 139,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "video-hub-articles", "aria-label": "Related patient guide articles", children: /* @__PURE__ */ jsxDEV("div", { className: "video-hub-articles-inner", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "vd-section-head", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "category-title", children: "Read In-Depth Hair Restoration Articles" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 183,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "video-library-sub", children: "Explore surgeon-written articles paired directly with our clinical video library." }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 184,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 182,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "vd-see-all-link", children: [
          /* @__PURE__ */ jsxDEV(BookOpen, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 189,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "View All Articles" }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 190,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 188,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 181,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "vd-article-grid", children: blogPosts.slice(0, 3).map((art) => /* @__PURE__ */ jsxDEV("article", { className: "vd-article-card", children: [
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
                fileName: "/app/applet/src/components/VideoPage.jsx",
                lineNumber: 202,
                columnNumber: 19
              },
              void 0
            )
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 197,
            columnNumber: 17
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "vd-article-body", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "vd-article-meta", children: [
            art.categoryLabel,
            " · ",
            art.readTime
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 212,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: /* @__PURE__ */ jsxDEV(Link, { to: `/blog/${art.slug}`, children: art.h1 }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 216,
            columnNumber: 21
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/VideoPage.jsx",
            lineNumber: 215,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: `/blog/${art.slug}`,
              className: "vd-article-read",
              "aria-label": `Read article: ${art.h1}`,
              children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Read Full Guide" }, void 0, false, {
                  fileName: "/app/applet/src/components/VideoPage.jsx",
                  lineNumber: 223,
                  columnNumber: 21
                }, void 0),
                /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/VideoPage.jsx",
                  lineNumber: 224,
                  columnNumber: 21
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/VideoPage.jsx",
              lineNumber: 218,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/VideoPage.jsx",
          lineNumber: 211,
          columnNumber: 17
        }, void 0)
      ] }, art.slug, true, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 196,
        columnNumber: 15
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/VideoPage.jsx",
        lineNumber: 194,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/VideoPage.jsx",
      lineNumber: 180,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/VideoPage.jsx",
      lineNumber: 179,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/VideoPage.jsx",
    lineNumber: 78,
    columnNumber: 5
  }, void 0);
};
export {
  VideoPage as default
};
