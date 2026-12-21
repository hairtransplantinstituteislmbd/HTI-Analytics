import { jsxDEV } from "react/jsx-dev-runtime";
import { useMemo, useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, ArrowRight, CalendarCheck, Stethoscope, Award, ShieldCheck, BookOpen, Search, ExternalLink, Video, Play } from "lucide-react";
import { d as doctors, clinicVideos, getYoutubeEmbedUrl, getYoutubeThumbnail } from "../entry-server.js";
/* empty css                      */
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const DoctorDetail = () => {
  const { id } = useParams();
  return /* @__PURE__ */ jsxDEV(DoctorDetailView, { id }, id || "default", false, {
    fileName: "/app/applet/src/components/DoctorDetail.jsx",
    lineNumber: 27,
    columnNumber: 10
  }, void 0);
};
const DoctorDetailView = ({ id }) => {
  const { hash } = useLocation();
  const doc = doctors.find((d) => d.id === id);
  const surgeonVideos = useMemo(
    () => clinicVideos.filter((v) => v.doctorId === id),
    [id]
  );
  const [activeSection, setActiveSection] = useState("overview");
  const [archiveTab, setArchiveTab] = useState("publications");
  const [archiveQuery, setArchiveQuery] = useState("");
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(
    () => clinicVideos.find((v) => v.doctorId === id)?.youtubeId || ""
  );
  const [autoplayVideo, setAutoplayVideo] = useState(false);
  useEffect(() => {
    const cleanHash = hash ? hash.replace("#", "") : "";
    if (cleanHash) {
      const target = document.getElementById(cleanHash);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [id, hash]);
  const hasLeadership = Boolean(doc?.honorsAndLeadership);
  const hasAcademic = Boolean(doc?.academicArchive);
  const hasVideos = surgeonVideos.length > 0;
  const sectionIndex = useMemo(() => {
    if (!doc) return [];
    const list = [
      { id: "overview", num: "01", label: "01. Journey & Vision" },
      { id: "credentials", num: "02", label: "02. Degrees & Licenses" }
    ];
    let nextNum = 3;
    if (hasLeadership) {
      list.push({
        id: "leadership",
        num: String(nextNum).padStart(2, "0"),
        label: `${String(nextNum).padStart(2, "0")}. Honors & Leadership`
      });
      nextNum += 1;
    }
    if (hasAcademic) {
      list.push({
        id: "publications",
        num: String(nextNum).padStart(2, "0"),
        label: `${String(nextNum).padStart(2, "0")}. Books & Research`
      });
      nextNum += 1;
    }
    list.push({
      id: "specialties",
      num: String(nextNum).padStart(2, "0"),
      label: `${String(nextNum).padStart(2, "0")}. Specialties`
    });
    nextNum += 1;
    list.push({
      id: "results",
      num: String(nextNum).padStart(2, "0"),
      label: `${String(nextNum).padStart(2, "0")}. Patient Case`
    });
    if (hasVideos) {
      nextNum += 1;
      list.push({
        id: "videos",
        num: String(nextNum).padStart(2, "0"),
        label: `${String(nextNum).padStart(2, "0")}. Surgeon Videos`
      });
    }
    return list;
  }, [doc, hasLeadership, hasAcademic, hasVideos]);
  const sectionNum = (sectionId) => {
    const found = sectionIndex.find((item) => item.id === sectionId);
    return found ? found.num : "01";
  };
  const handleJump = (sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      const yOffset = -88;
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };
  const filteredArchiveItems = useMemo(() => {
    if (!doc?.academicArchive) return [];
    const raw = archiveTab === "publications" ? doc.academicArchive.publications || [] : archiveTab === "presentations" ? doc.academicArchive.presentations || [] : doc.academicArchive.cmeCourses || [];
    const q = archiveQuery.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter(
      (item) => Object.values(item).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [doc, archiveTab, archiveQuery]);
  if (!doc) {
    return /* @__PURE__ */ jsxDEV("div", { className: "drp-page drp-not-found", children: /* @__PURE__ */ jsxDEV("div", { className: "drp-container", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "Surgeon Profile Not Found" }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 145,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The requested doctor profile could not be located." }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 146,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/", className: "drp-btn drp-btn-primary", children: [
        /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 148,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Back to Home" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 149,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 147,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 144,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 143,
      columnNumber: 7
    }, void 0);
  }
  const otherDoctor = doctors.find((d) => d.id !== doc.id);
  const displayFullName = doc.fullName || doc.name.trim();
  const visibleArchiveItems = archiveQuery.trim() || showAllArchive ? filteredArchiveItems : filteredArchiveItems.slice(0, 8);
  return /* @__PURE__ */ jsxDEV("div", { className: "drp-page", children: /* @__PURE__ */ jsxDEV("div", { className: "drp-container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "drp-topbar", children: [
      /* @__PURE__ */ jsxDEV("nav", { className: "drp-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ jsxDEV(Link, { to: "/", children: "Home" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 169,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 170,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/doctors", children: "Doctors" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 171,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 172,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-current": "page", children: displayFullName }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 173,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 168,
        columnNumber: 11
      }, void 0),
      otherDoctor && /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${otherDoctor.id}`, className: "drp-switch-link", children: [
        /* @__PURE__ */ jsxDEV("span", { children: [
          "View ",
          otherDoctor.fullName || otherDoctor.name
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 178,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 179,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 177,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 167,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "drp-hero", "aria-label": "Surgeon overview", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-hero-copy", children: [
        /* @__PURE__ */ jsxDEV("p", { className: "drp-eyebrow", children: "Meet the Surgeon" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 187,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("h1", { className: "drp-title", children: displayFullName }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 188,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "drp-meta-line", children: [
          /* @__PURE__ */ jsxDEV("span", { children: doc.title }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 190,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: "·" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 191,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: doc.credentials }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 192,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 189,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "drp-experience-line", children: doc.experienceLine }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 194,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "drp-hero-summary", children: doc.heroSummary }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 196,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "drp-hero-actions", children: [
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "drp-btn drp-btn-primary", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 200,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Book Consultation" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 201,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 199,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "drp-btn drp-btn-secondary",
              onClick: () => handleJump("results"),
              children: [
                /* @__PURE__ */ jsxDEV("span", { children: "View Patient Case" }, void 0, false, {
                  fileName: "/app/applet/src/components/DoctorDetail.jsx",
                  lineNumber: 208,
                  columnNumber: 17
                }, void 0),
                /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/DoctorDetail.jsx",
                  lineNumber: 209,
                  columnNumber: 17
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 203,
              columnNumber: 15
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 198,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 186,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "drp-portrait-stage", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "drp-portrait-glow", "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 215,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "img",
          {
            src: doc.image,
            width: 680,
            height: 1020,
            alt: `${displayFullName}, ${doc.title} at Hair Transplant Institute Islamabad`,
            className: "drp-portrait-img",
            decoding: "async",
            fetchPriority: "high",
            referrerPolicy: "no-referrer"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 216,
            columnNumber: 13
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 214,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 185,
      columnNumber: 9
    }, void 0),
    doc.quickFacts?.length > 0 && /* @__PURE__ */ jsxDEV("section", { className: "drp-facts-strip", "aria-label": "Key surgeon highlights", children: doc.quickFacts.map((fact) => /* @__PURE__ */ jsxDEV("div", { className: "drp-fact-item", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "drp-fact-label", children: fact.label }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 234,
        columnNumber: 17
      }, void 0),
      /* @__PURE__ */ jsxDEV("strong", { className: "drp-fact-value", children: fact.value }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 235,
        columnNumber: 17
      }, void 0)
    ] }, fact.label, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 233,
      columnNumber: 15
    }, void 0)) }, void 0, false, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 231,
      columnNumber: 11
    }, void 0),
    /* @__PURE__ */ jsxDEV("nav", { className: "drp-section-index", "aria-label": "Profile sections", children: sectionIndex.map((item) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `drp-index-tab ${activeSection === item.id ? "active" : ""}`,
        onClick: () => handleJump(item.id),
        children: item.label
      },
      item.id,
      false,
      {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 244,
        columnNumber: 13
      },
      void 0
    )) }, void 0, false, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 242,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { id: "overview", className: "drp-section drp-split-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-prose-col", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "drp-section-head", children: [
          /* @__PURE__ */ jsxDEV(Stethoscope, { size: 18, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 259,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { children: [
            sectionNum("overview"),
            ". Surgical Journey & Clinical Philosophy"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 260,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 258,
          columnNumber: 13
        }, void 0),
        (doc.journeyParagraphs || [doc.journey]).map((para, idx) => /* @__PURE__ */ jsxDEV("p", { className: "drp-body-text", children: para }, idx, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 263,
          columnNumber: 15
        }, void 0)),
        doc.missionVision && /* @__PURE__ */ jsxDEV("div", { className: "drp-vision-block", children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "drp-subheading", children: doc.missionVision.heading }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 270,
            columnNumber: 17
          }, void 0),
          doc.missionVision.paragraphs.map((para, idx) => /* @__PURE__ */ jsxDEV("p", { className: "drp-body-text", children: para }, idx, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 272,
            columnNumber: 19
          }, void 0))
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 269,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 257,
        columnNumber: 11
      }, void 0),
      doc.milestones?.length > 0 && /* @__PURE__ */ jsxDEV("aside", { className: "drp-milestones-panel", "aria-label": "Career milestones", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "drp-panel-title", children: "Career Milestones" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 282,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("ol", { className: "drp-milestone-list", children: doc.milestones.map((m) => /* @__PURE__ */ jsxDEV("li", { className: "drp-milestone-item", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "drp-milestone-period", children: m.period }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 286,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV("h4", { children: m.title }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 287,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: m.detail }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 288,
            columnNumber: 21
          }, void 0)
        ] }, m.title, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 285,
          columnNumber: 19
        }, void 0)) }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 283,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 281,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 256,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { id: "credentials", className: "drp-section drp-split-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-prose-col", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "drp-section-head", children: [
          /* @__PURE__ */ jsxDEV(Award, { size: 18, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 300,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { children: [
            sectionNum("credentials"),
            ". Qualifications & Medical Licenses"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 301,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 299,
          columnNumber: 13
        }, void 0),
        (doc.educationParagraphs || [doc.education]).map((para, idx) => /* @__PURE__ */ jsxDEV("p", { className: "drp-body-text", children: para }, idx, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 305,
          columnNumber: 15
        }, void 0)),
        doc.qualifications?.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "drp-ledger-wrap", children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "drp-subheading", children: "Academic Degrees & Board Certifications" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 312,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "drp-ledger", role: "table", "aria-label": "Academic qualifications", children: doc.qualifications.map((q) => /* @__PURE__ */ jsxDEV("div", { className: "drp-ledger-row", role: "row", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "drp-ledger-year", role: "cell", children: q.year }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 316,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "drp-ledger-main", role: "cell", children: [
              /* @__PURE__ */ jsxDEV("strong", { children: q.degree }, void 0, false, {
                fileName: "/app/applet/src/components/DoctorDetail.jsx",
                lineNumber: 318,
                columnNumber: 25
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: q.institution }, void 0, false, {
                fileName: "/app/applet/src/components/DoctorDetail.jsx",
                lineNumber: 319,
                columnNumber: 25
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 317,
              columnNumber: 23
            }, void 0)
          ] }, `${q.year}-${q.degree}`, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 315,
            columnNumber: 21
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 313,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 311,
          columnNumber: 15
        }, void 0),
        doc.registrations?.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "drp-ledger-wrap", children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "drp-subheading", children: "Medical Council Registrations" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 329,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "drp-licenses-grid", children: doc.registrations.map((reg) => /* @__PURE__ */ jsxDEV("div", { className: "drp-license-item", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "drp-fact-label", children: reg.status }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 333,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV("strong", { className: "drp-license-num", children: reg.license }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 334,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { className: "drp-license-body", children: reg.body }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 335,
              columnNumber: 23
            }, void 0)
          ] }, reg.license, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 332,
            columnNumber: 21
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 330,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 328,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 298,
        columnNumber: 11
      }, void 0),
      doc.affiliations?.length > 0 && /* @__PURE__ */ jsxDEV("aside", { className: "drp-affiliations-panel", "aria-label": "Professional memberships", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "drp-panel-title", children: "Board & Society Memberships" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 345,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("ul", { className: "drp-affiliations-list", children: doc.affiliations.map((item) => /* @__PURE__ */ jsxDEV("li", { children: item }, item, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 348,
          columnNumber: 19
        }, void 0)) }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 346,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 344,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 297,
      columnNumber: 9
    }, void 0),
    hasLeadership && /* @__PURE__ */ jsxDEV("section", { id: "leadership", className: "drp-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-section-head", children: [
        /* @__PURE__ */ jsxDEV(ShieldCheck, { size: 18, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 359,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("h2", { children: [
          sectionNum("leadership"),
          ". International Awards, Patent & Leadership"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 360,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 358,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "drp-leadership-grid", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "drp-panel-box", children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "drp-panel-title", children: "Awards & Patented Innovation" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 365,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "drp-record-list", children: doc.honorsAndLeadership.awardsAndPatent.map((item) => /* @__PURE__ */ jsxDEV("li", { className: "drp-record-item", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "drp-milestone-period", children: item.date }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 369,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV("h4", { children: item.title }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 370,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { children: item.detail }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 371,
              columnNumber: 23
            }, void 0)
          ] }, item.title, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 368,
            columnNumber: 21
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 366,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 364,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "drp-panel-box", children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "drp-panel-title", children: "Society Leadership & Advisory Boards" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 378,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "drp-record-list", children: doc.honorsAndLeadership.leadershipAndBoards.map((board) => /* @__PURE__ */ jsxDEV("li", { className: "drp-record-item", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "drp-milestone-period", children: board.period }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 382,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV("h4", { children: board.role }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 383,
              columnNumber: 23
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { children: board.org }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 384,
              columnNumber: 23
            }, void 0)
          ] }, `${board.period}-${board.role}`, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 381,
            columnNumber: 21
          }, void 0)) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 379,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 377,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 363,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 357,
      columnNumber: 11
    }, void 0),
    hasAcademic && /* @__PURE__ */ jsxDEV("section", { id: "publications", className: "drp-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-section-head", children: [
        /* @__PURE__ */ jsxDEV(BookOpen, { size: 18, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 397,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("h2", { children: [
          sectionNum("publications"),
          ". Textbook Chapters, Publications & Global Faculty"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 398,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 396,
        columnNumber: 13
      }, void 0),
      doc.academicArchive.books?.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "drp-books-grid", children: doc.academicArchive.books.map((book) => /* @__PURE__ */ jsxDEV("article", { className: "drp-book-card", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "drp-milestone-period", children: [
          "Textbook Chapter · ",
          book.year
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 408,
          columnNumber: 21
        }, void 0),
        /* @__PURE__ */ jsxDEV("h3", { children: book.chapterTitle }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 411,
          columnNumber: 21
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "drp-book-title", children: book.bookTitle }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 412,
          columnNumber: 21
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "drp-book-meta", children: [
          book.authors,
          " · ",
          book.publisher
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 413,
          columnNumber: 21
        }, void 0)
      ] }, book.chapterTitle, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 407,
        columnNumber: 19
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 405,
        columnNumber: 15
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "drp-archive-controls", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "drp-archive-tabs", role: "tablist", "aria-label": "Academic archive categories", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": archiveTab === "publications",
              className: `drp-archive-tab ${archiveTab === "publications" ? "active" : ""}`,
              onClick: () => {
                setArchiveTab("publications");
                setShowAllArchive(false);
              },
              children: [
                "Journal Papers (",
                doc.academicArchive.publications.length,
                ")"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 424,
              columnNumber: 17
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": archiveTab === "presentations",
              className: `drp-archive-tab ${archiveTab === "presentations" ? "active" : ""}`,
              onClick: () => {
                setArchiveTab("presentations");
                setShowAllArchive(false);
              },
              children: [
                "Scientific Presentations (",
                doc.academicArchive.presentations.length,
                ")"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 436,
              columnNumber: 17
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": archiveTab === "cme",
              className: `drp-archive-tab ${archiveTab === "cme" ? "active" : ""}`,
              onClick: () => {
                setArchiveTab("cme");
                setShowAllArchive(false);
              },
              children: [
                "CME & Courses (",
                doc.academicArchive.cmeCourses.length,
                ")"
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 448,
              columnNumber: 17
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 423,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("label", { className: "drp-archive-search", children: [
          /* @__PURE__ */ jsxDEV(Search, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 463,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "search",
              value: archiveQuery,
              onChange: (e) => setArchiveQuery(e.target.value),
              placeholder: "Filter by keyword, journal, or city...",
              "aria-label": "Filter academic records"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 464,
              columnNumber: 17
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 462,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 422,
        columnNumber: 13
      }, void 0),
      visibleArchiveItems.length === 0 ? /* @__PURE__ */ jsxDEV("p", { className: "drp-archive-empty", children: [
        "No matching records found for “",
        archiveQuery,
        "”."
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 475,
        columnNumber: 15
      }, void 0) : /* @__PURE__ */ jsxDEV("ol", { className: "drp-archive-list", children: visibleArchiveItems.map((entry, idx) => /* @__PURE__ */ jsxDEV("li", { className: "drp-archive-row", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "drp-archive-date", children: entry.year || entry.date }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 482,
          columnNumber: 21
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "drp-archive-body", children: [
          /* @__PURE__ */ jsxDEV("h4", { children: entry.title }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 486,
            columnNumber: 23
          }, void 0),
          entry.authors && /* @__PURE__ */ jsxDEV("p", { className: "drp-archive-meta", children: [
            entry.authors,
            " · ",
            /* @__PURE__ */ jsxDEV("em", { children: entry.journal }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 489,
              columnNumber: 45
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 488,
            columnNumber: 25
          }, void 0),
          entry.venue && /* @__PURE__ */ jsxDEV("p", { className: "drp-archive-meta", children: entry.venue }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 492,
            columnNumber: 39
          }, void 0),
          entry.location && /* @__PURE__ */ jsxDEV("p", { className: "drp-archive-meta", children: entry.location }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 493,
            columnNumber: 42
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 485,
          columnNumber: 21
        }, void 0)
      ] }, `${archiveTab}-${idx}`, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 481,
        columnNumber: 19
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 479,
        columnNumber: 15
      }, void 0),
      !archiveQuery.trim() && filteredArchiveItems.length > 8 && /* @__PURE__ */ jsxDEV("div", { className: "drp-archive-footer", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "drp-btn drp-btn-secondary",
          onClick: () => setShowAllArchive((prev) => !prev),
          children: /* @__PURE__ */ jsxDEV("span", { children: showAllArchive ? "Show Top 8 Entries" : `View All ${filteredArchiveItems.length} Entries` }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 507,
            columnNumber: 19
          }, void 0)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 502,
          columnNumber: 17
        },
        void 0
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 501,
        columnNumber: 15
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 395,
      columnNumber: 11
    }, void 0),
    doc.specialties?.length > 0 && /* @__PURE__ */ jsxDEV("section", { id: "specialties", className: "drp-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-section-head", children: /* @__PURE__ */ jsxDEV("h2", { children: [
        sectionNum("specialties"),
        ". Core Procedures & Clinical Focus"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 522,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 521,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "drp-specialties-grid", children: doc.specialties.map((spec, idx) => /* @__PURE__ */ jsxDEV(Link, { to: spec.to, className: "drp-specialty-card", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "drp-spec-num", children: String(idx + 1).padStart(2, "0") }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 527,
          columnNumber: 19
        }, void 0),
        /* @__PURE__ */ jsxDEV("h3", { children: spec.title }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 530,
          columnNumber: 19
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: spec.detail }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 531,
          columnNumber: 19
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { className: "drp-spec-link", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Explore procedure" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 533,
            columnNumber: 21
          }, void 0),
          /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 534,
            columnNumber: 21
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 532,
          columnNumber: 19
        }, void 0)
      ] }, spec.title, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 526,
        columnNumber: 17
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 524,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 520,
      columnNumber: 11
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { id: "results", className: "drp-section drp-case-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-case-header", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("p", { className: "drp-eyebrow", children: [
            sectionNum("results"),
            ". Documented Outcome"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 546,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { className: "drp-case-title", children: [
            "Patient Success Story — ",
            doc.casePatientName || "Verified Case"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 547,
            columnNumber: 15
          }, void 0),
          doc.caseGrafts && /* @__PURE__ */ jsxDEV("p", { className: "drp-meta-line", children: doc.caseGrafts }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 551,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "drp-case-desc", children: doc.caseStudy }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 553,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 545,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "drp-case-actions", children: [
          doc.caseId && /* @__PURE__ */ jsxDEV(
            Link,
            {
              to: `/patient-details/${doc.caseId}`,
              className: "drp-btn drp-btn-secondary",
              children: [
                /* @__PURE__ */ jsxDEV("span", { children: "Full Case Photos" }, void 0, false, {
                  fileName: "/app/applet/src/components/DoctorDetail.jsx",
                  lineNumber: 562,
                  columnNumber: 19
                }, void 0),
                /* @__PURE__ */ jsxDEV(ExternalLink, { size: 14, "aria-hidden": "true" }, void 0, false, {
                  fileName: "/app/applet/src/components/DoctorDetail.jsx",
                  lineNumber: 563,
                  columnNumber: 19
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 558,
              columnNumber: 17
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(Link, { to: "/gallery", className: "drp-btn drp-btn-secondary", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "All Gallery Results" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 567,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 568,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 566,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 556,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 544,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "drp-ba-grid", children: [
        /* @__PURE__ */ jsxDEV("figure", { className: "drp-ba-card", children: [
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              loading: "lazy",
              decoding: "async",
              src: doc.beforeImage,
              width: 600,
              height: 600,
              alt: `${doc.casePatientName || "Patient"} before hair transplant with ${displayFullName}`,
              referrerPolicy: "no-referrer"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 575,
              columnNumber: 15
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("figcaption", { className: "drp-ba-caption", children: "Before Procedure" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 584,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 574,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("figure", { className: "drp-ba-card", children: [
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              loading: "lazy",
              decoding: "async",
              src: doc.afterImage,
              width: 600,
              height: 600,
              alt: `${doc.casePatientName || "Patient"} after hair transplant with ${displayFullName}`,
              referrerPolicy: "no-referrer"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 588,
              columnNumber: 15
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("figcaption", { className: "drp-ba-caption", children: "After Restoration" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 597,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 587,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 573,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 543,
      columnNumber: 9
    }, void 0),
    hasVideos && /* @__PURE__ */ jsxDEV("section", { id: "videos", className: "drp-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-case-header", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "drp-section-head", children: [
            /* @__PURE__ */ jsxDEV(Video, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 608,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV("h2", { children: [
              sectionNum("videos"),
              ". Surgeon Video Briefings"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 609,
              columnNumber: 19
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 607,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "drp-case-desc", children: [
            "Watch ",
            displayFullName,
            "’s consultations, surgical techniques, and patient explanations with full sound."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 611,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 606,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "drp-case-actions", children: /* @__PURE__ */ jsxDEV(Link, { to: "/videos", className: "drp-btn drp-btn-secondary", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "All Clinic Videos" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 618,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(ArrowRight, { size: 14, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 619,
            columnNumber: 19
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 617,
          columnNumber: 17
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 616,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 605,
        columnNumber: 13
      }, void 0),
      (() => {
        const currentVideo = surgeonVideos.find((v) => v.youtubeId === activeVideoId) || surgeonVideos[0];
        const embedSrc = getYoutubeEmbedUrl(
          currentVideo.youtubeId,
          autoplayVideo
        );
        return /* @__PURE__ */ jsxDEV("div", { className: "drp-videos-layout", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "drp-video-stage", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "drp-video-frame-wrap", children: /* @__PURE__ */ jsxDEV(
              "iframe",
              {
                src: embedSrc,
                title: currentVideo.title,
                allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                allowFullScreen: true,
                className: "drp-video-iframe"
              },
              embedSrc,
              false,
              {
                fileName: "/app/applet/src/components/DoctorDetail.jsx",
                lineNumber: 637,
                columnNumber: 23
              },
              void 0
            ) }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 636,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("h3", { className: "drp-video-current-title", children: currentVideo.title }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 646,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { className: "drp-video-current-desc", children: currentVideo.desc }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorDetail.jsx",
              lineNumber: 647,
              columnNumber: 21
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 635,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "drp-video-playlist", "aria-label": "Select surgeon video", children: surgeonVideos.map((vid) => {
            const active = vid.youtubeId === currentVideo.youtubeId;
            return /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                className: `drp-video-item ${active ? "active" : ""}`,
                onClick: () => {
                  setActiveVideoId(vid.youtubeId);
                  setAutoplayVideo(true);
                },
                "aria-pressed": active,
                children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "drp-video-thumb", children: [
                    /* @__PURE__ */ jsxDEV(
                      "img",
                      {
                        src: getYoutubeThumbnail(vid.youtubeId),
                        alt: "",
                        width: 480,
                        height: 360,
                        loading: "lazy",
                        decoding: "async",
                        referrerPolicy: "no-referrer"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/DoctorDetail.jsx",
                        lineNumber: 665,
                        columnNumber: 29
                      },
                      void 0
                    ),
                    /* @__PURE__ */ jsxDEV("span", { className: "drp-video-play-badge", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(Play, { size: 13, fill: "currentColor" }, void 0, false, {
                      fileName: "/app/applet/src/components/DoctorDetail.jsx",
                      lineNumber: 675,
                      columnNumber: 31
                    }, void 0) }, void 0, false, {
                      fileName: "/app/applet/src/components/DoctorDetail.jsx",
                      lineNumber: 674,
                      columnNumber: 29
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/DoctorDetail.jsx",
                    lineNumber: 664,
                    columnNumber: 27
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "drp-video-item-text", children: [
                    /* @__PURE__ */ jsxDEV("strong", { children: vid.title }, void 0, false, {
                      fileName: "/app/applet/src/components/DoctorDetail.jsx",
                      lineNumber: 679,
                      columnNumber: 29
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { children: active ? "Now Playing · Sound On" : "Play Video" }, void 0, false, {
                      fileName: "/app/applet/src/components/DoctorDetail.jsx",
                      lineNumber: 680,
                      columnNumber: 29
                    }, void 0)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/DoctorDetail.jsx",
                    lineNumber: 678,
                    columnNumber: 27
                  }, void 0)
                ]
              },
              vid.youtubeId,
              true,
              {
                fileName: "/app/applet/src/components/DoctorDetail.jsx",
                lineNumber: 654,
                columnNumber: 25
              },
              void 0
            );
          }) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorDetail.jsx",
            lineNumber: 650,
            columnNumber: 19
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 634,
          columnNumber: 17
        }, void 0);
      })()
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 604,
      columnNumber: 11
    }, void 0),
    otherDoctor && /* @__PURE__ */ jsxDEV("section", { className: "drp-team-strip", "aria-label": "Next surgeon profile", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "drp-team-thumb", children: /* @__PURE__ */ jsxDEV(
        "img",
        {
          src: otherDoctor.image,
          alt: `${otherDoctor.fullName || otherDoctor.name}, ${otherDoctor.title}`,
          width: 680,
          height: 1020,
          loading: "lazy",
          decoding: "async",
          referrerPolicy: "no-referrer"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 696,
          columnNumber: 15
        },
        void 0
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 695,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "drp-team-info", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "drp-fact-label", children: "Also at HTI Surgical Team" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 707,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("h3", { children: otherDoctor.fullName || otherDoctor.name }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 708,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          otherDoctor.title,
          " · ",
          otherDoctor.credentials
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 709,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 706,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${otherDoctor.id}`, className: "drp-btn drp-btn-primary", children: [
        /* @__PURE__ */ jsxDEV("span", { children: "View Profile" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 714,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(ArrowRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorDetail.jsx",
          lineNumber: 715,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorDetail.jsx",
        lineNumber: 713,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/DoctorDetail.jsx",
      lineNumber: 694,
      columnNumber: 11
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/DoctorDetail.jsx",
    lineNumber: 165,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/DoctorDetail.jsx",
    lineNumber: 164,
    columnNumber: 5
  }, void 0);
};
export {
  DoctorDetail as default
};
