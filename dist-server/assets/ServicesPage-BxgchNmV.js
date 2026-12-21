import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { useState, useEffect, useMemo, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { ChevronRight, Search, X, ArrowRight, CalendarCheck, Images, Maximize2 } from "lucide-react";
import { w as servicesData, x as getRelatedResultsForService } from "../entry-server.js";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const CATEGORY_FILTERS = [
  { id: "all", label: "All Procedures" },
  { id: "FUT & FUE Core", label: "FUT & FUE" },
  { id: "Specialized Transplants", label: "Specialized" },
  { id: "Regenerative Treatments", label: "Regenerative" }
];
const FEATURED_SHORTCUTS = [
  {
    id: "linear-strip-excision-fut",
    code: "FUT",
    title: "Linear Strip Excision (FUT)",
    subtitle: "High graft yield · Ideal for advanced coverage"
  },
  {
    id: "follicular-unit-extraction",
    code: "FUE",
    title: "Follicular Unit Extraction (FUE)",
    subtitle: "Minimally invasive · Rapid donor healing"
  },
  {
    id: "hybrid-combo-fut-fue",
    code: "FUT + FUE",
    title: "Hybrid / Combo (FUT + FUE)",
    subtitle: "4,000+ grafts · Combined full-scalp density"
  }
];
const MiniCompareSlider = ({ before, after, patientName }) => {
  const [pos, setPos] = useState(50);
  const boxRef = useRef(null);
  const rafRef = useRef(null);
  const handleMove = (e) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === void 0) return;
    const pct = Math.max(0, Math.min(100, (clientX - rect.left) / rect.width * 100));
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setPos(pct);
    });
  };
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      className: "sp-compare-box",
      ref: boxRef,
      onMouseMove: handleMove,
      onTouchMove: handleMove,
      onClick: handleMove,
      role: "img",
      "aria-label": `${patientName} before and after comparison`,
      children: [
        /* @__PURE__ */ jsxDEV(
          "img",
          {
            loading: "lazy",
            decoding: "async",
            src: after,
            alt: `${patientName} after hair restoration`,
            width: 560,
            height: 560,
            className: "sp-compare-base"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 70,
            columnNumber: 7
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("span", { className: "sp-ba-tag after", children: "After" }, void 0, false, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 79,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "sp-compare-overlay", style: { width: `${pos}%` }, children: [
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              loading: "lazy",
              decoding: "async",
              src: before,
              alt: `${patientName} before hair restoration`,
              width: 560,
              height: 560
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 82,
              columnNumber: 9
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("span", { className: "sp-ba-tag before", children: "Before" }, void 0, false, {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 90,
            columnNumber: 9
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 81,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "sp-compare-line", style: { left: `${pos}%` }, "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV("span", { className: "sp-compare-knob", children: "↔" }, void 0, false, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 94,
          columnNumber: 9
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 93,
          columnNumber: 7
        }, void 0)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/ServicesPage.jsx",
      lineNumber: 61,
      columnNumber: 5
    },
    void 0
  );
};
const ServicesPage = () => {
  const { hash, search } = useLocation();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [focusedServiceId, setFocusedServiceId] = useState("");
  const [previewCase, setPreviewCase] = useState(null);
  const scrollToService = (serviceId) => {
    if (!serviceId) return;
    setActiveCategory("all");
    setQuery("");
    setFocusedServiceId(serviceId);
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(serviceId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
    });
  };
  useEffect(() => {
    const params = new URLSearchParams(search);
    const paramFocus = params.get("focus") || params.get("service") || "";
    const paramType = (params.get("type") || "").toLowerCase();
    const hashId = hash ? hash.replace("#", "") : "";
    const targetId = paramFocus || hashId;
    if (targetId) {
      const matched = servicesData.find(
        (s) => s.id === targetId || s.shortLabel.toLowerCase() === targetId.toLowerCase()
      );
      if (matched) {
        setTimeout(() => scrollToService(matched.id), 40);
        return;
      }
    }
    if (paramType === "fut" || paramType === "futa") {
      setTimeout(() => scrollToService("linear-strip-excision-fut"), 40);
      return;
    }
    if (paramType === "fue") {
      setTimeout(() => scrollToService("follicular-unit-extraction"), 40);
      return;
    }
    if (paramType === "hybrid" || paramType === "combo") {
      setTimeout(() => scrollToService("hybrid-combo-fut-fue"), 40);
      return;
    }
    window.scrollTo(0, 0);
  }, [hash, search]);
  const normalizedQuery = query.trim().toLowerCase();
  const searchSuggestions = useMemo(() => {
    if (!normalizedQuery) return [];
    return servicesData.filter((s) => {
      const haystack = [
        s.title,
        s.shortLabel,
        s.category,
        s.description,
        ...s.searchTags || []
      ].join(" ").toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);
  const visibleServices = useMemo(() => {
    return servicesData.filter((s) => {
      const matchesCat = activeCategory === "all" || s.category === activeCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        s.title,
        s.shortLabel,
        s.category,
        s.description,
        s.fullDetails,
        ...s.searchTags || []
      ].join(" ").toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchSuggestions.length > 0) {
      scrollToService(searchSuggestions[0].id);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "services-hub-page", children: [
    /* @__PURE__ */ jsxDEV("section", { className: "services-hero-band", children: /* @__PURE__ */ jsxDEV("div", { className: "services-hero-inner", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "services-hero-header", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "services-eyebrow", children: "HTI Islamabad · Surgical & Regenerative Procedures" }, void 0, false, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 209,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("h1", { className: "services-main-title", children: "FUT, FUE & Hair Restoration Services" }, void 0, false, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 210,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "services-main-subtitle", children: "Compare surgical harvesting techniques, search any procedure, jump straight to FUT or FUE details, and inspect linked clinical before-and-after results." }, void 0, false, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 211,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ServicesPage.jsx",
        lineNumber: 208,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "fut-fue-selector-grid", role: "region", "aria-label": "Featured hair transplant techniques", children: FEATURED_SHORTCUTS.map((item) => {
        const isFocused = focusedServiceId === item.id;
        return /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            onClick: () => scrollToService(item.id),
            className: `technique-select-card ${isFocused ? "active" : ""}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "technique-card-top", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "technique-code", children: item.code }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 228,
                  columnNumber: 21
                }, void 0),
                /* @__PURE__ */ jsxDEV(ChevronRight, { size: 17, className: "technique-arrow", "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 229,
                  columnNumber: 21
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 227,
                columnNumber: 19
              }, void 0),
              /* @__PURE__ */ jsxDEV("strong", { className: "technique-card-title", children: item.title }, void 0, false, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 231,
                columnNumber: 19
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { className: "technique-card-sub", children: item.subtitle }, void 0, false, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 232,
                columnNumber: 19
              }, void 0)
            ]
          },
          item.id,
          true,
          {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 221,
            columnNumber: 17
          },
          void 0
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/ServicesPage.jsx",
        lineNumber: 217,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "services-controls-bar", children: [
        /* @__PURE__ */ jsxDEV("form", { className: "services-search-form", onSubmit: handleSearchSubmit, role: "search", children: [
          /* @__PURE__ */ jsxDEV(Search, { size: 18, className: "search-field-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 241,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "search",
              value: query,
              onChange: (e) => setQuery(e.target.value),
              placeholder: "Search FUE, FUT, Hybrid, PRP, Beard, Long Hair...",
              "aria-label": "Search services",
              className: "services-search-input"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 242,
              columnNumber: 15
            },
            void 0
          ),
          query && /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              onClick: () => setQuery(""),
              className: "search-clear-btn",
              "aria-label": "Clear search",
              children: /* @__PURE__ */ jsxDEV(X, { size: 16, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 257,
                columnNumber: 19
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 251,
              columnNumber: 17
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("button", { type: "submit", className: "search-jump-btn", children: "Go" }, void 0, false, {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 260,
            columnNumber: 15
          }, void 0),
          normalizedQuery && searchSuggestions.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "search-suggestions-panel", role: "listbox", "aria-label": "Matching procedures", children: searchSuggestions.slice(0, 6).map((item) => {
            const count = getRelatedResultsForService(item.id).length;
            return /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": focusedServiceId === item.id,
                className: "search-suggestion-row",
                onClick: () => scrollToService(item.id),
                children: [
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "suggestion-title", children: item.title }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 278,
                      columnNumber: 27
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { className: "suggestion-meta", children: [
                      item.category,
                      count > 0 ? ` · ${count} patient result${count > 1 ? "s" : ""}` : ""
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 279,
                      columnNumber: 27
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 277,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 284,
                    columnNumber: 25
                  }, void 0)
                ]
              },
              item.id,
              true,
              {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 269,
                columnNumber: 23
              },
              void 0
            );
          }) }, void 0, false, {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 265,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 240,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "services-category-tabs", role: "tablist", "aria-label": "Filter procedures by category", children: CATEGORY_FILTERS.map((cat) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeCategory === cat.id,
            className: `category-tab-btn ${activeCategory === cat.id ? "active" : ""}`,
            onClick: () => setActiveCategory(cat.id),
            children: cat.label
          },
          cat.id,
          false,
          {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 294,
            columnNumber: 17
          },
          void 0
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 292,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ServicesPage.jsx",
        lineNumber: 239,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "services-quick-index", "aria-label": "Scroll directly to procedure", children: servicesData.map((s) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          onClick: () => scrollToService(s.id),
          className: `quick-index-btn ${focusedServiceId === s.id ? "active" : ""}`,
          children: s.shortLabel
        },
        s.id,
        false,
        {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 311,
          columnNumber: 15
        },
        void 0
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/ServicesPage.jsx",
        lineNumber: 309,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ServicesPage.jsx",
      lineNumber: 207,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/ServicesPage.jsx",
      lineNumber: 206,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "services-list-band", children: /* @__PURE__ */ jsxDEV("div", { className: "services-list-inner", children: visibleServices.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "services-empty-state", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "No matching procedures found" }, void 0, false, {
        fileName: "/app/applet/src/components/ServicesPage.jsx",
        lineNumber: 329,
        columnNumber: 15
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Try searching for FUT, FUE, Hybrid, PRP, Beard, Eyebrow, or Exosomes." }, void 0, false, {
        fileName: "/app/applet/src/components/ServicesPage.jsx",
        lineNumber: 330,
        columnNumber: 15
      }, void 0),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "reset-filter-btn",
          onClick: () => {
            setQuery("");
            setActiveCategory("all");
          },
          children: "Show All Procedures"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 331,
          columnNumber: 15
        },
        void 0
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ServicesPage.jsx",
      lineNumber: 328,
      columnNumber: 13
    }, void 0) : visibleServices.map((service, index) => {
      const linkedResults = getRelatedResultsForService(service.id);
      const isHighlighted = focusedServiceId === service.id;
      const numLabel = String(index + 1).padStart(2, "0");
      return /* @__PURE__ */ jsxDEV(
        "article",
        {
          id: service.id,
          className: `service-showcase-card ${isHighlighted ? "is-focused" : ""}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "service-showcase-grid", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "service-photo-container", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "service-main-media", children: /* @__PURE__ */ jsxDEV(
                  "img",
                  {
                    src: service.image,
                    alt: service.title,
                    width: 800,
                    height: 600,
                    loading: index < 2 ? "eager" : "lazy",
                    decoding: "async"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 358,
                    columnNumber: 25
                  },
                  void 0
                ) }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 357,
                  columnNumber: 23
                }, void 0),
                service.galleryImages && service.galleryImages.length > 1 && /* @__PURE__ */ jsxDEV("div", { className: "service-secondary-thumbs", children: service.galleryImages.map((imgSrc, i) => /* @__PURE__ */ jsxDEV("div", { className: "service-thumb-frame", children: /* @__PURE__ */ jsxDEV(
                  "img",
                  {
                    src: imgSrc,
                    alt: `${service.shortLabel} clinical view ${i + 1}`,
                    width: 240,
                    height: 180,
                    loading: "lazy",
                    decoding: "async"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 372,
                    columnNumber: 31
                  },
                  void 0
                ) }, i, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 371,
                  columnNumber: 29
                }, void 0)) }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 369,
                  columnNumber: 25
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 356,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "service-writing-container", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "service-meta-line", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "service-index-num", children: numLabel }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 389,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 390,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { children: service.category }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 391,
                    columnNumber: 25
                  }, void 0),
                  linkedResults.length > 0 && /* @__PURE__ */ jsxDEV(Fragment, { children: [
                    /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 394,
                      columnNumber: 29
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      linkedResults.length,
                      " Linked Patient Cases"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 395,
                      columnNumber: 29
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 393,
                    columnNumber: 27
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 388,
                  columnNumber: 23
                }, void 0),
                /* @__PURE__ */ jsxDEV("h2", { className: "service-card-title", children: service.title }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 400,
                  columnNumber: 23
                }, void 0),
                /* @__PURE__ */ jsxDEV("p", { className: "service-card-lead", children: service.description }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 401,
                  columnNumber: 23
                }, void 0),
                /* @__PURE__ */ jsxDEV("p", { className: "service-card-body", children: service.fullDetails }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 402,
                  columnNumber: 23
                }, void 0),
                service.highlights && service.highlights.length > 0 && /* @__PURE__ */ jsxDEV("dl", { className: "service-specs-grid", children: service.highlights.map((spec) => /* @__PURE__ */ jsxDEV("div", { className: "service-spec-item", children: [
                  /* @__PURE__ */ jsxDEV("dt", { children: spec.label }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 408,
                    columnNumber: 31
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("dd", { children: spec.value }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 409,
                    columnNumber: 31
                  }, void 0)
                ] }, spec.label, true, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 407,
                  columnNumber: 29
                }, void 0)) }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 405,
                  columnNumber: 25
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "service-actions-row", children: [
                  /* @__PURE__ */ jsxDEV(Link, { to: `/service/${service.id}`, className: "service-primary-link", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: "Read Full Procedure Guide" }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 417,
                      columnNumber: 27
                    }, void 0),
                    /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 418,
                      columnNumber: 27
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 416,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "service-secondary-link", children: [
                    /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 15, "aria-hidden": "true" }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 422,
                      columnNumber: 27
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { children: [
                      "Book ",
                      service.shortLabel,
                      " Consult"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 423,
                      columnNumber: 27
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 421,
                    columnNumber: 25
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 415,
                  columnNumber: 23
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 387,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 354,
              columnNumber: 19
            }, void 0),
            linkedResults.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "service-linked-results", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "linked-results-header", children: [
                /* @__PURE__ */ jsxDEV("div", { children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "linked-results-kicker", children: "Verified Clinical Evidence" }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 434,
                    columnNumber: 27
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("h3", { className: "linked-results-heading", children: [
                    "Before & After Results for ",
                    service.shortLabel
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 435,
                    columnNumber: 27
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 433,
                  columnNumber: 25
                }, void 0),
                /* @__PURE__ */ jsxDEV(
                  Link,
                  {
                    to: service.id === "linear-strip-excision-fut" ? "/gallery#fut" : service.id === "follicular-unit-extraction" ? "/gallery#fue" : service.id === "hybrid-combo-fut-fue" ? "/gallery#combo" : "/gallery",
                    className: "linked-gallery-btn",
                    children: [
                      /* @__PURE__ */ jsxDEV(Images, { size: 15, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/ServicesPage.jsx",
                        lineNumber: 452,
                        columnNumber: 27
                      }, void 0),
                      /* @__PURE__ */ jsxDEV("span", { children: "Open Full Results Gallery" }, void 0, false, {
                        fileName: "/app/applet/src/components/ServicesPage.jsx",
                        lineNumber: 453,
                        columnNumber: 27
                      }, void 0)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 440,
                    columnNumber: 25
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 432,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "linked-cases-grid", children: linkedResults.map((caseItem) => /* @__PURE__ */ jsxDEV("div", { className: "linked-case-card", children: [
                /* @__PURE__ */ jsxDEV(
                  MiniCompareSlider,
                  {
                    before: caseItem.before,
                    after: caseItem.after,
                    patientName: caseItem.patientName
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 460,
                    columnNumber: 29
                  },
                  void 0
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "linked-case-body", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "linked-case-meta", children: [
                    /* @__PURE__ */ jsxDEV("span", { children: caseItem.procedureTag }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 468,
                      columnNumber: 33
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 469,
                      columnNumber: 33
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { className: "tabular-nums", children: caseItem.graftCount }, void 0, false, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 470,
                      columnNumber: 33
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 467,
                    columnNumber: 31
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("h4", { className: "linked-case-title", children: [
                    caseItem.patientName,
                    " — ",
                    caseItem.title
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 473,
                    columnNumber: 31
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("p", { className: "linked-case-summary", children: caseItem.summary }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 476,
                    columnNumber: 31
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "linked-case-actions", children: [
                    /* @__PURE__ */ jsxDEV(
                      "button",
                      {
                        type: "button",
                        className: "case-preview-btn",
                        onClick: () => setPreviewCase(caseItem),
                        children: [
                          /* @__PURE__ */ jsxDEV(Maximize2, { size: 14, "aria-hidden": "true" }, void 0, false, {
                            fileName: "/app/applet/src/components/ServicesPage.jsx",
                            lineNumber: 484,
                            columnNumber: 35
                          }, void 0),
                          /* @__PURE__ */ jsxDEV("span", { children: "Enlarge Photos" }, void 0, false, {
                            fileName: "/app/applet/src/components/ServicesPage.jsx",
                            lineNumber: 485,
                            columnNumber: 35
                          }, void 0)
                        ]
                      },
                      void 0,
                      true,
                      {
                        fileName: "/app/applet/src/components/ServicesPage.jsx",
                        lineNumber: 479,
                        columnNumber: 33
                      },
                      void 0
                    ),
                    /* @__PURE__ */ jsxDEV(Link, { to: caseItem.detailLink, className: "case-detail-link", children: [
                      /* @__PURE__ */ jsxDEV("span", { children: "All Angles" }, void 0, false, {
                        fileName: "/app/applet/src/components/ServicesPage.jsx",
                        lineNumber: 489,
                        columnNumber: 35
                      }, void 0),
                      /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/ServicesPage.jsx",
                        lineNumber: 490,
                        columnNumber: 35
                      }, void 0)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/ServicesPage.jsx",
                      lineNumber: 488,
                      columnNumber: 33
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 478,
                    columnNumber: 31
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 466,
                  columnNumber: 29
                }, void 0)
              ] }, caseItem.id, true, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 459,
                columnNumber: 27
              }, void 0)) }, void 0, false, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 457,
                columnNumber: 23
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 431,
              columnNumber: 21
            }, void 0)
          ]
        },
        service.id,
        true,
        {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 349,
          columnNumber: 17
        },
        void 0
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/ServicesPage.jsx",
      lineNumber: 326,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/ServicesPage.jsx",
      lineNumber: 325,
      columnNumber: 7
    }, void 0),
    previewCase && /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "case-lightbox-backdrop",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `${previewCase.patientName} Before and After Comparison`,
        onClick: () => setPreviewCase(null),
        children: /* @__PURE__ */ jsxDEV("div", { className: "case-lightbox-dialog", onClick: (e) => e.stopPropagation(), children: [
          /* @__PURE__ */ jsxDEV("div", { className: "case-lightbox-header", children: [
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("span", { className: "case-lightbox-meta", children: [
                previewCase.procedureTag,
                " · ",
                previewCase.graftCount
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 518,
                columnNumber: 17
              }, void 0),
              /* @__PURE__ */ jsxDEV("h3", { children: [
                previewCase.patientName,
                " — ",
                previewCase.title
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 521,
                columnNumber: 17
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 517,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                className: "case-lightbox-close",
                onClick: () => setPreviewCase(null),
                "aria-label": "Close photo preview",
                children: /* @__PURE__ */ jsxDEV(X, { size: 20, "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 531,
                  columnNumber: 17
                }, void 0)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 525,
                columnNumber: 15
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 516,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "case-lightbox-pair", children: [
            /* @__PURE__ */ jsxDEV("figure", { children: [
              /* @__PURE__ */ jsxDEV(
                "img",
                {
                  src: previewCase.before,
                  alt: `${previewCase.patientName} before`,
                  width: 560,
                  height: 560
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 537,
                  columnNumber: 17
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV("figcaption", { children: "Before Procedure" }, void 0, false, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 543,
                columnNumber: 17
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 536,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("figure", { children: [
              /* @__PURE__ */ jsxDEV(
                "img",
                {
                  src: previewCase.after,
                  alt: `${previewCase.patientName} after`,
                  width: 560,
                  height: 560
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/ServicesPage.jsx",
                  lineNumber: 546,
                  columnNumber: 17
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV("figcaption", { children: "After Restoration" }, void 0, false, {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 552,
                columnNumber: 17
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 545,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 535,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "case-lightbox-footer", children: [
            /* @__PURE__ */ jsxDEV("p", { children: previewCase.summary }, void 0, false, {
              fileName: "/app/applet/src/components/ServicesPage.jsx",
              lineNumber: 557,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV(
              Link,
              {
                to: previewCase.detailLink,
                className: "case-lightbox-full-link",
                onClick: () => setPreviewCase(null),
                children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "Open Full Multi-Angle Case Study" }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 563,
                    columnNumber: 17
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/ServicesPage.jsx",
                    lineNumber: 564,
                    columnNumber: 17
                  }, void 0)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/ServicesPage.jsx",
                lineNumber: 558,
                columnNumber: 15
              },
              void 0
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServicesPage.jsx",
            lineNumber: 556,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServicesPage.jsx",
          lineNumber: 515,
          columnNumber: 11
        }, void 0)
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/ServicesPage.jsx",
        lineNumber: 508,
        columnNumber: 9
      },
      void 0
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ServicesPage.jsx",
    lineNumber: 204,
    columnNumber: 5
  }, void 0);
};
export {
  ServicesPage as default
};
