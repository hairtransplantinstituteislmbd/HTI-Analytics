import { jsxDEV } from "react/jsx-dev-runtime";
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, LayoutGrid, Images, ArrowRight } from "lucide-react";
import { w as servicesData, x as getRelatedResultsForService } from "../entry-server.js";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const ServiceDetail = () => {
  const { id } = useParams();
  const service = servicesData.find((s) => s.id === id);
  const relatedResults = service ? getRelatedResultsForService(service.id) : [];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!service) {
    return /* @__PURE__ */ jsxDEV("div", { className: "service-detail-page service-not-found", children: /* @__PURE__ */ jsxDEV("div", { className: "service-container", style: { justifyContent: "center", flexDirection: "column" }, children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "Service Not Found" }, void 0, false, {
        fileName: "/app/applet/src/components/ServiceDetail.jsx",
        lineNumber: 20,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/services", className: "back-link", children: [
        /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 22,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "View All Services (FUT & FUE)" }, void 0, false, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 23,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ServiceDetail.jsx",
        lineNumber: 21,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ServiceDetail.jsx",
      lineNumber: 19,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/ServiceDetail.jsx",
      lineNumber: 18,
      columnNumber: 7
    }, void 0);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "service-detail-page", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "service-container", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "service-text", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "service-detail-kicker", children: service.category }, void 0, false, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 34,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("h1", { className: "service-title", children: service.title }, void 0, false, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 35,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "service-desc", children: service.fullDetails }, void 0, false, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 36,
          columnNumber: 11
        }, void 0),
        service.highlights && service.highlights.length > 0 && /* @__PURE__ */ jsxDEV("dl", { className: "service-detail-specs", children: service.highlights.map((item) => /* @__PURE__ */ jsxDEV("div", { className: "service-detail-spec", children: [
          /* @__PURE__ */ jsxDEV("dt", { children: item.label }, void 0, false, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 42,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("dd", { children: item.value }, void 0, false, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 43,
            columnNumber: 19
          }, void 0)
        ] }, item.label, true, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 41,
          columnNumber: 17
        }, void 0)) }, void 0, false, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 39,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "service-detail-actions", children: [
          /* @__PURE__ */ jsxDEV(Link, { to: "/services", className: "back-link", children: [
            /* @__PURE__ */ jsxDEV(LayoutGrid, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 51,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "All FUT / FUE Services" }, void 0, false, {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 52,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 50,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/", className: "back-link secondary", children: [
            /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 55,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Back to Home" }, void 0, false, {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 56,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 54,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 49,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ServiceDetail.jsx",
        lineNumber: 33,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "service-img", children: /* @__PURE__ */ jsxDEV(
        "img",
        {
          loading: "eager",
          decoding: "async",
          src: service.image,
          alt: service.title,
          width: 800,
          height: 600
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 62,
          columnNumber: 11
        },
        void 0
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/ServiceDetail.jsx",
        lineNumber: 61,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ServiceDetail.jsx",
      lineNumber: 32,
      columnNumber: 7
    }, void 0),
    relatedResults.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "service-detail-results", "aria-label": "Related patient results", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "service-detail-results-header", children: [
        /* @__PURE__ */ jsxDEV("h2", { children: [
          "Verified Before & After Results for ",
          service.shortLabel
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 76,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/gallery", className: "service-gallery-jump", children: [
          /* @__PURE__ */ jsxDEV(Images, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 78,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Full Results Gallery" }, void 0, false, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 79,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 77,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ServiceDetail.jsx",
        lineNumber: 75,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "service-detail-results-grid", children: relatedResults.map((item) => /* @__PURE__ */ jsxDEV(Link, { to: item.detailLink, className: "service-result-tile", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "service-result-pair", children: [
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: item.before,
              alt: `${item.patientName} before`,
              width: 560,
              height: 560,
              loading: "lazy",
              decoding: "async"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 87,
              columnNumber: 19
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: item.after,
              alt: `${item.patientName} after`,
              width: 560,
              height: 560,
              loading: "lazy",
              decoding: "async"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 95,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 86,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "service-result-copy", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "service-result-meta", children: [
            item.procedureTag,
            " · ",
            item.graftCount
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 105,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: [
            item.patientName,
            " — ",
            item.title
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 108,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "service-result-cta", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "See Full Case" }, void 0, false, {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 110,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/ServiceDetail.jsx",
              lineNumber: 111,
              columnNumber: 21
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ServiceDetail.jsx",
            lineNumber: 109,
            columnNumber: 19
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ServiceDetail.jsx",
          lineNumber: 104,
          columnNumber: 17
        }, void 0)
      ] }, item.id, true, {
        fileName: "/app/applet/src/components/ServiceDetail.jsx",
        lineNumber: 85,
        columnNumber: 15
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/ServiceDetail.jsx",
        lineNumber: 83,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ServiceDetail.jsx",
      lineNumber: 74,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ServiceDetail.jsx",
    lineNumber: 31,
    columnNumber: 5
  }, void 0);
};
export {
  ServiceDetail as default
};
