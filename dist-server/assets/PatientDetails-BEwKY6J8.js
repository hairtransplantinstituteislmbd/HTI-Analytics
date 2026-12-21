import { jsxDEV } from "react/jsx-dev-runtime";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { B as patientDetailsData } from "../entry-server.js";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const ImageCard = ({ image, index, onClick }) => {
  return /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: "gallery-card",
      onClick: () => onClick(index),
      "aria-label": `View ${image.title} (${image.label})`,
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "card-tag", children: image.title }, void 0, false, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 23,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "single-image-container", children: [
          /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: image.src,
              alt: `${image.title} - ${image.label}`,
              width: 680,
              height: 680,
              loading: index < 4 ? "eager" : "lazy",
              decoding: "async"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 29,
              columnNumber: 9
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "image-label", children: image.label }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 38,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "zoom-badge", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(ZoomIn, { size: 15 }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 43,
            columnNumber: 11
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 42,
            columnNumber: 9
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 27,
          columnNumber: 7
        }, void 0)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/PatientDetails.jsx",
      lineNumber: 16,
      columnNumber: 5
    },
    void 0
  );
};
const PatientDetails = () => {
  const { patientId } = useParams();
  const patient = patientDetailsData[patientId];
  const [selectedIndex, setSelectedIndex] = useState(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [patientId]);
  const images = patient ? patient.images : [];
  useEffect(() => {
    if (selectedIndex === null || images.length === 0) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex(
          (current) => current === null ? 0 : (current + 1) % images.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (current) => current === null ? 0 : (current - 1 + images.length) % images.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, images.length]);
  if (!patient) {
    return /* @__PURE__ */ jsxDEV("div", { className: "patient-details-page pd-not-found", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "Patient Not Found" }, void 0, false, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 100,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/", className: "back-btn", children: [
        /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 103,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Back to Home" }, void 0, false, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 104,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 102,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PatientDetails.jsx",
      lineNumber: 98,
      columnNumber: 7
    }, void 0);
  }
  const openImage = (index) => {
    setSelectedIndex(index);
  };
  const closePopup = () => {
    setSelectedIndex(null);
  };
  const nextImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return 0;
      return (current + 1) % images.length;
    });
  };
  const previousImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return 0;
      return (current - 1 + images.length) % images.length;
    });
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "patient-details-page", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "pd-header", children: [
      /* @__PURE__ */ jsxDEV(
        Link,
        {
          to: "/gallery",
          className: "back-btn",
          children: [
            /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 149,
              columnNumber: 11
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "All Results Gallery" }, void 0, false, {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 150,
              columnNumber: 11
            }, void 0)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 145,
          columnNumber: 9
        },
        void 0
      ),
      patient.procedure && /* @__PURE__ */ jsxDEV("p", { className: "pd-procedure-tag", style: { marginTop: "16px", marginBottom: 0, fontSize: "12.5px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0C4EA2" }, children: patient.procedure }, void 0, false, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 154,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { className: "pd-main-heading", children: patient.title }, void 0, false, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 159,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "pd-sub-heading", children: patient.description }, void 0, false, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 164,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("dl", { className: "pd-meta-grid", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "pd-meta-card", children: [
          /* @__PURE__ */ jsxDEV("dt", { children: "Procedure" }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 170,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("dd", { children: patient.procedureLink ? /* @__PURE__ */ jsxDEV(Link, { to: patient.procedureLink, children: patient.procedure }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 173,
            columnNumber: 17
          }, void 0) : patient.procedure || "Surgeon-Led Hair Restoration" }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 171,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 169,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "pd-meta-card", children: [
          /* @__PURE__ */ jsxDEV("dt", { children: "Graft Volume" }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 180,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("dd", { children: patient.graftCount || "Individualized Graft Plan" }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 181,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 179,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "pd-meta-card", children: [
          /* @__PURE__ */ jsxDEV("dt", { children: "Target Zone" }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 184,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("dd", { children: patient.targetZone || "Hairline & Scalp Density" }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 185,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 183,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "pd-meta-card", children: [
          /* @__PURE__ */ jsxDEV("dt", { children: "Surgical Team" }, void 0, false, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 188,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("dd", { children: [
            /* @__PURE__ */ jsxDEV(Link, { to: "/doctor/m-humayun-mohmand", children: "Dr. M. Humayun Mohmand" }, void 0, false, {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 190,
              columnNumber: 15
            }, void 0),
            " · ",
            /* @__PURE__ */ jsxDEV(Link, { to: "/doctor/dr-shahrukh", children: "Dr. Shahrukh Mohmand" }, void 0, false, {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 192,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/PatientDetails.jsx",
            lineNumber: 189,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 187,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 168,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PatientDetails.jsx",
      lineNumber: 143,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "gallery-grid pd-gallery-grid", children: images.map((image, index) => /* @__PURE__ */ jsxDEV(
      ImageCard,
      {
        image,
        index,
        onClick: openImage
      },
      index,
      false,
      {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 208,
        columnNumber: 11
      },
      void 0
    )) }, void 0, false, {
      fileName: "/app/applet/src/components/PatientDetails.jsx",
      lineNumber: 204,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "pd-clinical-summary", "aria-label": "Clinical case overview", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "Clinical Case Summary & Surgical Standards" }, void 0, false, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 224,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: [
        patient.clinicalNotes || patient.description,
        " Every restoration procedure at Hair Transplant Institute Islamabad (Sector F-6/2) is planned and led directly by board-certified plastic and hair restoration surgeons rather than delegated to technicians."
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 225,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "pd-summary-links", children: [
        /* @__PURE__ */ jsxDEV(Link, { to: patient.procedureLink || "/services", className: "pd-summary-link primary", children: [
          "Explore ",
          patient.procedure || "Procedure Details"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 229,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/doctors", className: "pd-summary-link secondary", children: "Meet Our Surgeons" }, void 0, false, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 232,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "pd-summary-link secondary", children: "Book Assessment" }, void 0, false, {
          fileName: "/app/applet/src/components/PatientDetails.jsx",
          lineNumber: 235,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 228,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/PatientDetails.jsx",
      lineNumber: 223,
      columnNumber: 7
    }, void 0),
    selectedIndex !== null && /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "image-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": images[selectedIndex].title,
        onClick: closePopup,
        children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "lightbox-close",
              onClick: closePopup,
              "aria-label": "Close image preview",
              children: /* @__PURE__ */ jsxDEV(X, { size: 24, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/PatientDetails.jsx",
                lineNumber: 264,
                columnNumber: 13
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 258,
              columnNumber: 11
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "lightbox-prev",
              onClick: (e) => {
                e.stopPropagation();
                previousImage();
              },
              "aria-label": "Previous image",
              children: /* @__PURE__ */ jsxDEV(ChevronLeft, { size: 26, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/PatientDetails.jsx",
                lineNumber: 279,
                columnNumber: 13
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 270,
              columnNumber: 11
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: "lightbox-content",
              onClick: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsxDEV(
                  "img",
                  {
                    src: images[selectedIndex].src,
                    alt: images[selectedIndex].title
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/PatientDetails.jsx",
                    lineNumber: 290,
                    columnNumber: 13
                  },
                  void 0
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "lightbox-info", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: images[selectedIndex].label }, void 0, false, {
                    fileName: "/app/applet/src/components/PatientDetails.jsx",
                    lineNumber: 297,
                    columnNumber: 15
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    selectedIndex + 1,
                    " / ",
                    images.length
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/PatientDetails.jsx",
                    lineNumber: 301,
                    columnNumber: 15
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/PatientDetails.jsx",
                  lineNumber: 295,
                  columnNumber: 13
                }, void 0)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 285,
              columnNumber: 11
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "lightbox-next",
              onClick: (e) => {
                e.stopPropagation();
                nextImage();
              },
              "aria-label": "Next image",
              children: /* @__PURE__ */ jsxDEV(ChevronRight, { size: 26, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/PatientDetails.jsx",
                lineNumber: 321,
                columnNumber: 13
              }, void 0)
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/PatientDetails.jsx",
              lineNumber: 312,
              columnNumber: 11
            },
            void 0
          )
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/PatientDetails.jsx",
        lineNumber: 248,
        columnNumber: 9
      },
      void 0
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/PatientDetails.jsx",
    lineNumber: 137,
    columnNumber: 5
  }, void 0);
};
export {
  PatientDetails as default
};
