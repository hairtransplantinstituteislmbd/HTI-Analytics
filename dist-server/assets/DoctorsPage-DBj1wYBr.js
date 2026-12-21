import { jsxDEV } from "react/jsx-dev-runtime";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, CalendarCheck, ArrowRight, PlayCircle } from "lucide-react";
import { d as doctors } from "../entry-server.js";
/* empty css                      */
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const DoctorsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return /* @__PURE__ */ jsxDEV("div", { className: "drp-page drd-page", children: /* @__PURE__ */ jsxDEV("div", { className: "drp-container", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "drd-header", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drd-header-copy", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "drd-header-meta", children: [
          /* @__PURE__ */ jsxDEV("nav", { className: "drp-breadcrumb", "aria-label": "Breadcrumb", children: [
            /* @__PURE__ */ jsxDEV(Link, { to: "/", children: "Home" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 20,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV(ChevronRight, { size: 13, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 21,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { "aria-current": "page", children: "Doctors" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 22,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 19,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "drd-dot", "aria-hidden": "true", children: "·" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 24,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "drp-eyebrow drd-inline-eyebrow", children: "Surgeon-Led Practice · Islamabad & Peshawar" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 25,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 18,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("h1", { className: "drd-title", children: "Doctors at Hair Transplant Institute" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 27,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "drd-lead", children: "Planned and performed by board-certified Plastic & Hair Restoration Surgeons—not technicians." }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 28,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorsPage.jsx",
        lineNumber: 17,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "drp-btn drp-btn-primary drd-header-cta", children: [
        /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 15, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 34,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Book Consultation" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 35,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorsPage.jsx",
        lineNumber: 33,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorsPage.jsx",
      lineNumber: 16,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "drd-grid", "aria-label": "Surgical doctors directory", children: doctors.map((doc) => {
      const fullName = doc.fullName || doc.name.trim();
      return /* @__PURE__ */ jsxDEV("article", { className: "drd-card", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "drd-card-stage", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "drp-portrait-glow", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 45,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: doc.image,
              width: 680,
              height: 1020,
              alt: `${fullName}, ${doc.title} at Hair Transplant Institute Islamabad`,
              className: "drp-portrait-img",
              decoding: "async",
              referrerPolicy: "no-referrer"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 46,
              columnNumber: 19
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 44,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "drd-card-body", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "drp-milestone-period", children: doc.title }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 58,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { className: "drd-card-name", children: fullName }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 59,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "drd-card-creds", children: doc.credentials }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 60,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "drd-card-summary", children: doc.heroSummary }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 61,
            columnNumber: 19
          }, void 0),
          doc.quickFacts?.length > 0 && /* @__PURE__ */ jsxDEV("dl", { className: "drd-facts", children: doc.quickFacts.slice(0, 2).map((fact) => /* @__PURE__ */ jsxDEV("div", { className: "drd-fact-row", children: [
            /* @__PURE__ */ jsxDEV("dt", { children: fact.label }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 67,
              columnNumber: 27
            }, void 0),
            /* @__PURE__ */ jsxDEV("dd", { children: fact.value }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 68,
              columnNumber: 27
            }, void 0)
          ] }, fact.label, true, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 66,
            columnNumber: 25
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 64,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "drd-card-actions", children: [
            /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${doc.id}`, className: "drp-btn drp-btn-primary", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "View Doctor Profile" }, void 0, false, {
                fileName: "/app/applet/src/components/DoctorsPage.jsx",
                lineNumber: 76,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/DoctorsPage.jsx",
                lineNumber: 77,
                columnNumber: 23
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 75,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${doc.id}#videos`, className: "drp-btn drp-btn-secondary", children: [
              /* @__PURE__ */ jsxDEV(PlayCircle, { size: 15, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/DoctorsPage.jsx",
                lineNumber: 80,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: "Surgeon Videos" }, void 0, false, {
                fileName: "/app/applet/src/components/DoctorsPage.jsx",
                lineNumber: 81,
                columnNumber: 23
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DoctorsPage.jsx",
              lineNumber: 79,
              columnNumber: 21
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorsPage.jsx",
            lineNumber: 74,
            columnNumber: 19
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 57,
          columnNumber: 17
        }, void 0)
      ] }, doc.id, true, {
        fileName: "/app/applet/src/components/DoctorsPage.jsx",
        lineNumber: 43,
        columnNumber: 15
      }, void 0);
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/DoctorsPage.jsx",
      lineNumber: 39,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "drd-cta-strip", "aria-label": "Schedule consultation", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h2", { children: "Surgeon-Led Assessment & Planning" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 92,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: "Meet our doctors in Islamabad or send photos for an individualized graft count, hairline design plan, and treatment recommendation." }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 93,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorsPage.jsx",
        lineNumber: 91,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "drp-btn drp-btn-primary", children: [
        /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 98,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Book Consultation" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsPage.jsx",
          lineNumber: 99,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorsPage.jsx",
        lineNumber: 97,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorsPage.jsx",
      lineNumber: 90,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/DoctorsPage.jsx",
    lineNumber: 15,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/DoctorsPage.jsx",
    lineNumber: 14,
    columnNumber: 5
  }, void 0);
};
export {
  DoctorsPage as default
};
