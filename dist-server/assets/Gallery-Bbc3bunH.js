import { jsxDEV } from "react/jsx-dev-runtime";
import { useState, useRef, useEffect } from "react";
import { useLocation, useSearchParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Z as ZaeemAfter, i as img1, M as MasabAfter, a as MasabBefore, S as SaadAfter, b as SaadBefore, N as NaveedAfter, c as NaveedBefore, n as newpat1aft, e as newpat1bef, f as newpat3aft, g as newpat3bef, C as ChWajahatBefore, h as ChWajahatAfter, R as RashidAfter, j as RashidBefore, k as SufianNaeemAfter, l as SufianNaeemBefore, m as ZainulAbdinAfter, o as ZainulAbdinBefore, p as newpat4bef, q as newpat4aft, r as newpat6aft, s as newpat6bef, t as newpat7aft, u as newpat7bef, v as ZaeemBefore } from "../entry-server.js";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const newpat2aft = "/assets/newpat2aft-C9s8htDZ.webp";
const newpat2bef = "/assets/newpat2bef-CleavIqc.webp";
const newpat5aft = "/assets/newpat5aft-wpdo5tDb.webp";
const newpat5bef = "/assets/newpat5bef-CrjE78E5.webp";
const galleryData = {
  "hair-loss": {
    images: [
      {
        id: 1,
        before: img1,
        after: ZaeemAfter
      },
      {
        id: 2,
        before: MasabBefore,
        after: MasabAfter
      },
      {
        id: 3,
        before: SaadBefore,
        after: SaadAfter
      },
      {
        id: 4,
        before: NaveedBefore,
        after: NaveedAfter
      },
      {
        id: 5,
        before: newpat1bef,
        after: newpat1aft
      },
      {
        id: 6,
        before: newpat2bef,
        after: newpat2aft
      },
      {
        id: 7,
        before: newpat3bef,
        after: newpat3aft
      }
    ]
  },
  "hairline-lowering": {
    images: [
      {
        id: 1,
        before: ChWajahatAfter,
        after: ChWajahatBefore
      },
      {
        id: 2,
        before: RashidBefore,
        after: RashidAfter
      },
      {
        id: 3,
        before: SufianNaeemBefore,
        after: SufianNaeemAfter
      },
      {
        id: 4,
        before: ZainulAbdinBefore,
        after: ZainulAbdinAfter
      },
      {
        id: 5,
        before: newpat4aft,
        after: newpat4bef
      },
      {
        id: 6,
        before: newpat5bef,
        after: newpat5aft
      },
      {
        id: 7,
        before: newpat6bef,
        after: newpat6aft
      },
      {
        id: 8,
        before: newpat7bef,
        after: newpat7aft
      }
    ]
  }
};
const ComparisonSlider = ({ item, detailLink }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.type.includes("touch") ? e.touches[0]?.clientX : e.clientX;
    if (x === void 0) return;
    const offsetX = x - rect.left;
    const percentage = Math.max(
      0,
      Math.min(100, offsetX / rect.width * 100)
    );
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setSliderPos(percentage);
    });
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "gallery-card", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "card-tag", children: item.type }, void 0, false, {
      fileName: "/app/applet/src/components/Gallery.jsx",
      lineNumber: 63,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "slider-container",
        ref: containerRef,
        onMouseMove: handleMove,
        onTouchStart: handleMove,
        onTouchMove: handleMove,
        onClick: handleMove,
        children: [
          /* @__PURE__ */ jsxDEV("div", { className: "img-wrapper after", children: [
            /* @__PURE__ */ jsxDEV(
              "img",
              {
                src: item.after,
                alt: "After hair transplant",
                width: 560,
                height: 560,
                loading: "lazy",
                decoding: "async"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/Gallery.jsx",
                lineNumber: 79,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "img-label after", children: "AFTER" }, void 0, false, {
              fileName: "/app/applet/src/components/Gallery.jsx",
              lineNumber: 88,
              columnNumber: 11
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Gallery.jsx",
            lineNumber: 77,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "img-wrapper before",
              style: {
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
              },
              children: [
                /* @__PURE__ */ jsxDEV(
                  "img",
                  {
                    src: item.before,
                    alt: "Before hair transplant",
                    width: 560,
                    height: 560,
                    loading: "lazy",
                    decoding: "async"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/Gallery.jsx",
                    lineNumber: 102,
                    columnNumber: 11
                  },
                  void 0
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "img-label before", children: "BEFORE" }, void 0, false, {
                  fileName: "/app/applet/src/components/Gallery.jsx",
                  lineNumber: 111,
                  columnNumber: 11
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/Gallery.jsx",
              lineNumber: 95,
              columnNumber: 9
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "slider-bar",
              style: {
                left: `${sliderPos}%`
              },
              children: /* @__PURE__ */ jsxDEV("div", { className: "slider-button", children: [
                /* @__PURE__ */ jsxDEV(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    width: "18",
                    height: "18",
                    stroke: "currentColor",
                    strokeWidth: "4",
                    fill: "none",
                    children: /* @__PURE__ */ jsxDEV("path", { d: "M15 18l-6-6 6-6" }, void 0, false, {
                      fileName: "/app/applet/src/components/Gallery.jsx",
                      lineNumber: 135,
                      columnNumber: 15
                    }, void 0)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/Gallery.jsx",
                    lineNumber: 127,
                    columnNumber: 13
                  },
                  void 0
                ),
                /* @__PURE__ */ jsxDEV(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    width: "18",
                    height: "18",
                    stroke: "currentColor",
                    strokeWidth: "4",
                    fill: "none",
                    children: /* @__PURE__ */ jsxDEV("path", { d: "M9 18l6-6-6-6" }, void 0, false, {
                      fileName: "/app/applet/src/components/Gallery.jsx",
                      lineNumber: 146,
                      columnNumber: 15
                    }, void 0)
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/Gallery.jsx",
                    lineNumber: 138,
                    columnNumber: 13
                  },
                  void 0
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/Gallery.jsx",
                lineNumber: 125,
                columnNumber: 11
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/Gallery.jsx",
              lineNumber: 118,
              columnNumber: 9
            },
            void 0
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/Gallery.jsx",
        lineNumber: 68,
        columnNumber: 7
      },
      void 0
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "card-meta", children: [
      /* @__PURE__ */ jsxDEV("h4", { children: "H.T.I Clinical Result" }, void 0, false, {
        fileName: "/app/applet/src/components/Gallery.jsx",
        lineNumber: 158,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV(
        Link,
        {
          to: detailLink,
          className: "see-more-link",
          "aria-label": `View ${item.type} hair transplant case details (${item.id})`,
          children: [
            /* @__PURE__ */ jsxDEV("span", { children: "View Case" }, void 0, false, {
              fileName: "/app/applet/src/components/Gallery.jsx",
              lineNumber: 167,
              columnNumber: 11
            }, void 0),
            /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Gallery.jsx",
              lineNumber: 168,
              columnNumber: 11
            }, void 0)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/Gallery.jsx",
          lineNumber: 162,
          columnNumber: 9
        },
        void 0
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Gallery.jsx",
      lineNumber: 156,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Gallery.jsx",
    lineNumber: 61,
    columnNumber: 5
  }, void 0);
};
const GALLERY_FILTERS = [
  { id: "all", label: "All Results" },
  { id: "fue", label: "FUE" },
  { id: "fut", label: "FUT" },
  { id: "combo", label: "Combo (FUE + FUT)" }
];
const Gallery = () => {
  const { hash } = useLocation();
  const [searchParams] = useSearchParams();
  const hashFilter = hash ? hash.replace("#", "").toLowerCase() : "";
  const rawProc = (hashFilter || searchParams.get("procedure") || "all").toLowerCase();
  const initialFilter = ["all", "fue", "fut", "combo"].includes(rawProc) ? rawProc : "all";
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };
  const firstSixPatients = [
    {
      id: "zaeem",
      before: ZaeemBefore,
      after: ZaeemAfter,
      type: "FUE",
      detailLink: "/patient-details/zaeem-ahmed"
    },
    {
      id: "masab",
      before: MasabBefore,
      after: MasabAfter,
      type: "FUE",
      detailLink: "/patient-details/masab-anwar"
    },
    {
      id: "saad",
      before: SaadBefore,
      after: SaadAfter,
      type: "Combo(FUE+FUT)",
      detailLink: "/patient-details/muhammad-saad"
    },
    {
      id: "naveed",
      before: NaveedBefore,
      after: NaveedAfter,
      type: "Combo(FUE+FUT)",
      detailLink: "/patient-details/patient-4"
    },
    {
      id: "wajahat",
      before: ChWajahatBefore,
      after: ChWajahatAfter,
      type: "FUT",
      detailLink: "/patient-details/wajahat-ch"
    },
    {
      id: "rashid",
      before: RashidBefore,
      after: RashidAfter,
      type: "FUE",
      detailLink: "/patient-details/rashid-janjua"
    }
  ];
  const remainingGalleryImages = [
    {
      ...galleryData["hair-loss"].images[4],
      id: "newpat-1",
      type: "FUE",
      detailLink: "/patient-details/newpat-1"
    },
    {
      ...galleryData["hair-loss"].images[6],
      id: "newpat-3",
      type: "FUE",
      detailLink: "/patient-details/newpat-3"
    },
    {
      ...galleryData["hairline-lowering"].images[2],
      id: "sufian-naeem",
      type: "Combo(FUE+FUT)",
      detailLink: "/patient-details/sufian-naeem"
    },
    {
      ...galleryData["hairline-lowering"].images[3],
      id: "zain-ul-abdin",
      type: "FUE",
      detailLink: "/patient-details/zain-ul-abdin"
    },
    {
      ...galleryData["hairline-lowering"].images[4],
      id: "newpat-4",
      type: "FUE",
      detailLink: "/patient-details/newpat-4"
    },
    {
      ...galleryData["hairline-lowering"].images[6],
      id: "newpat-6",
      type: "FUE",
      detailLink: "/patient-details/newpat-6"
    },
    {
      ...galleryData["hairline-lowering"].images[7],
      id: "abdullah",
      type: "FUT",
      detailLink: "/patient-details/abdullah"
    }
  ];
  const allGalleryImages = [
    ...firstSixPatients,
    ...remainingGalleryImages
  ];
  const filteredGalleryImages = allGalleryImages.filter((item) => {
    if (activeFilter === "all") return true;
    const typeLower = (item.type || "").toLowerCase();
    if (activeFilter === "combo") return typeLower.includes("combo");
    if (activeFilter === "fut") return typeLower === "fut";
    if (activeFilter === "fue") return typeLower === "fue";
    return true;
  });
  return /* @__PURE__ */ jsxDEV("section", { className: "gallery-section", children: /* @__PURE__ */ jsxDEV("div", { className: "gallery-container", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "gallery-intro", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "Transformation Gallery" }, void 0, false, {
        fileName: "/app/applet/src/components/Gallery.jsx",
        lineNumber: 324,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "gold-divider center" }, void 0, false, {
        fileName: "/app/applet/src/components/Gallery.jsx",
        lineNumber: 325,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "gallery-filter-bar", role: "tablist", "aria-label": "Filter results by procedure", children: GALLERY_FILTERS.map((f) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": activeFilter === f.id,
          className: `gallery-filter-btn ${activeFilter === f.id ? "active" : ""}`,
          onClick: () => handleFilterChange(f.id),
          children: f.label
        },
        f.id,
        false,
        {
          fileName: "/app/applet/src/components/Gallery.jsx",
          lineNumber: 329,
          columnNumber: 15
        },
        void 0
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/Gallery.jsx",
        lineNumber: 327,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Gallery.jsx",
      lineNumber: 323,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "gallery-grid", children: filteredGalleryImages.map((item, index) => /* @__PURE__ */ jsxDEV(
      ComparisonSlider,
      {
        item,
        detailLink: item.detailLink
      },
      item.id || `gallery-${index}`,
      false,
      {
        fileName: "/app/applet/src/components/Gallery.jsx",
        lineNumber: 347,
        columnNumber: 13
      },
      void 0
    )) }, void 0, false, {
      fileName: "/app/applet/src/components/Gallery.jsx",
      lineNumber: 343,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Gallery.jsx",
    lineNumber: 321,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/Gallery.jsx",
    lineNumber: 319,
    columnNumber: 5
  }, void 0);
};
export {
  Gallery as default
};
