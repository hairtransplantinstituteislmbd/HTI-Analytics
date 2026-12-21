import { jsxDEV } from "react/jsx-dev-runtime";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, ExternalLink, BookOpen, Stethoscope, Microscope, Award, Compass, Users, Clock } from "lucide-react";
import { F as FELLOWSHIP_FAQS } from "../entry-server.js";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const fellowshipBanner = "/assets/FellowshipISHRS-BnMup_gH.webp";
const Fellowship = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return /* @__PURE__ */ jsxDEV("div", { className: "fellowship-page", children: [
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-hero", children: [
      /* @__PURE__ */ jsxDEV(
        "img",
        {
          src: fellowshipBanner,
          alt: "ISHRS Fellowship - Dr. Humayun",
          width: 2004,
          height: 785,
          decoding: "async",
          fetchPriority: "high",
          className: "fellowship-hero-image"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 33,
          columnNumber: 9
        },
        void 0
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "fellowship-hero-actions", children: [
        /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: "/contact",
            className: "hero-apply-button",
            onClick: () => window.scrollTo(0, 0),
            children: [
              /* @__PURE__ */ jsxDEV(GraduationCap, { size: 17, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 50,
                columnNumber: 13
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: "Apply for Fellowship" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 51,
                columnNumber: 13
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 45,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          "a",
          {
            href: "https://ishrs.org/physicians/fellowship-training-programs/",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "hero-ishrs-button",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Visit Official ISHRS" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 61,
                columnNumber: 13
              }, void 0),
              /* @__PURE__ */ jsxDEV(ExternalLink, { size: 15, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 62,
                columnNumber: 13
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 55,
            columnNumber: 11
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 43,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 31,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section humayun-fellowship-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "DR. HUMAYUN & ISHRS" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 76,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h1", { children: "ISHRS Fellowship Training in Islamabad" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 80,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Dr. Humayun combines world-class surgical training with decades of experience in hair restoration surgery. He is a Fellow of the International Society of Hair Restoration Surgery (FISHRS) and serves as an ISHRS-approved Fellowship Training Director in Islamabad, Pakistan." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 84,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Through the ISHRS Fellowship Training Program, physicians receive structured education in the medical and surgical principles of hair restoration. The program covers areas including surgical anatomy, hair-loss diagnosis, treatment planning, and modern hair-restoration techniques." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 92,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "ISHRS Fellowship Training Programs are designed to develop the knowledge and surgical skills required to provide safe, aesthetically sound hair restoration care." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 100,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV(
        "a",
        {
          href: "https://ishrs.org/physicians/fellowship-training-programs/",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "ishrs-button",
          children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Learn More About ISHRS Fellowship" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 112,
              columnNumber: 13
            }, void 0),
            /* @__PURE__ */ jsxDEV(ExternalLink, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 113,
              columnNumber: 13
            }, void 0)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 106,
          columnNumber: 11
        },
        void 0
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 74,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 72,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section light-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "ABOUT ISHRS" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 127,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "International Society of Hair Restoration Surgery" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 131,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The International Society of Hair Restoration Surgery (ISHRS) is an international professional medical society dedicated to education, training, research, and the advancement of hair restoration surgery." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 135,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The organization provides physicians with opportunities for continuing education, scientific exchange, professional development, surgical workshops, and specialized training in hair restoration." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 142,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Among its educational initiatives is the ISHRS Fellowship Training Program, which provides structured training for physicians seeking advanced education in hair restoration surgery." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 149,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "official-ishrs-wrapper", children: /* @__PURE__ */ jsxDEV(
        "a",
        {
          href: "https://ishrs.org/physicians/fellowship-training-programs/",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "ishrs-button",
          children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Visit Official ISHRS" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 163,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV(ExternalLink, { size: 15, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 164,
              columnNumber: 15
            }, void 0)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 157,
          columnNumber: 13
        },
        void 0
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 156,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 125,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 123,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "THE FELLOWSHIP PROGRAM" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 179,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "What Is an ISHRS Fellowship?" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 183,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The ISHRS Fellowship Training Program is designed to help physicians develop the medical and surgical skills required to practice safe and aesthetically sound hair restoration surgery." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 187,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The training covers important areas including surgical anatomy, the physiology and pathophysiology of hair loss, diagnosis, treatment planning, and surgical techniques." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 194,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "The program provides fellows with a structured educational experience combining clinical training, surgical education, research, and professional development." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 200,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "program-highlights", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "program-highlight", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "highlight-number", children: [
            /* @__PURE__ */ jsxDEV(BookOpen, { size: 20, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 213,
              columnNumber: 17
            }, void 0),
            "01"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 212,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { children: "Structured Training" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 218,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { children: "Formal education in the medical and surgical principles of hair restoration." }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 222,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 217,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 210,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "program-highlight", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "highlight-number", children: [
            /* @__PURE__ */ jsxDEV(Stethoscope, { size: 20, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 234,
              columnNumber: 17
            }, void 0),
            "02"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 233,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { children: "Clinical Experience" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 239,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { children: "Fellows gain supervised experience through participation in hair restoration cases and treatment planning." }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 243,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 238,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 231,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "program-highlight", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "highlight-number", children: [
            /* @__PURE__ */ jsxDEV(Microscope, { size: 20, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 255,
              columnNumber: 17
            }, void 0),
            "03"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 254,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { children: "Research & Education" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 260,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { children: "The program incorporates academic and research components related to hair loss and hair restoration." }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 264,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 259,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 252,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "program-highlight", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "highlight-number", children: [
            /* @__PURE__ */ jsxDEV(Award, { size: 20, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 276,
              columnNumber: 17
            }, void 0),
            "04"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 275,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("h3", { children: "Professional Development" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 281,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("p", { children: "Fellows develop the knowledge and skills needed for responsible hair restoration practice." }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 285,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 280,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 273,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 208,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 177,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 175,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section director-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "FELLOWSHIP TRAINING DIRECTOR" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 306,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "Training the Next Generation of Hair Restoration Surgeons" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 310,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "As an ISHRS-approved Fellowship Training Director, Dr. Humayun contributes to the education and professional development of physicians pursuing specialized training in hair restoration surgery." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 314,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Fellowship training provides physicians with the opportunity to learn through structured clinical experience, case evaluation, treatment planning, surgical education, and academic development under the guidance of an experienced program director." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 321,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "This educational role reflects the importance of continued professional learning and knowledge-sharing within the field of hair restoration surgery." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 329,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 304,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 302,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section light-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "AREAS OF TRAINING" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 346,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "Core Areas of Hair Restoration Education" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 350,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "fellowship-grid", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "fellowship-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-number", children: [
            /* @__PURE__ */ jsxDEV(Compass, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 358,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "01" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 359,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 357,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Diagnosis & Evaluation" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 362,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Understanding different patterns and causes of hair loss, patient assessment, diagnosis, and appropriate treatment planning." }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 366,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 356,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "fellowship-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-number", children: [
            /* @__PURE__ */ jsxDEV(Microscope, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 376,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "02" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 377,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 375,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Surgical Anatomy" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 380,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Developing an understanding of the relevant anatomy and biological principles involved in hair restoration surgery." }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 384,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 374,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "fellowship-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-number", children: [
            /* @__PURE__ */ jsxDEV(Stethoscope, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 393,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "03" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 394,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 392,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Hair Restoration Surgery" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 397,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Education in surgical techniques and the principles used to design and perform appropriate hair restoration procedures." }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 401,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 391,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "fellowship-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-number", children: [
            /* @__PURE__ */ jsxDEV(BookOpen, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 410,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "04" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 411,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 409,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Treatment Planning" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 414,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Learning how to develop individualized treatment plans based on patient needs and hair-loss characteristics." }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 418,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 408,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "fellowship-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-number", children: [
            /* @__PURE__ */ jsxDEV(Users, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 427,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "05" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 428,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 426,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Clinical Experience" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 431,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Fellows participate in clinical cases and treatment planning as part of their structured educational experience." }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 435,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 425,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "fellowship-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-number", children: [
            /* @__PURE__ */ jsxDEV(GraduationCap, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 444,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "06" }, void 0, false, {
              fileName: "/app/applet/src/components/Fellowship.jsx",
              lineNumber: 445,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 443,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Research & Academic Development" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 448,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Encouraging research and academic contribution to the growing body of knowledge in hair loss and hair restoration." }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 452,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 442,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 354,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 344,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 342,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "PROGRAM STRUCTURE" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 471,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "A Structured Educational Experience" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 475,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "structure-grid", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "structure-item", children: [
          /* @__PURE__ */ jsxDEV(Clock, { size: 24, className: "structure-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 482,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("strong", { children: "9–12" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 483,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Months of Fellowship Training" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 484,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 481,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "structure-item", children: [
          /* @__PURE__ */ jsxDEV(Users, { size: 24, className: "structure-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 488,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("strong", { children: "70+" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 489,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Minimum Cases per Fellow" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 490,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 487,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "structure-item", children: [
          /* @__PURE__ */ jsxDEV(Award, { size: 24, className: "structure-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 494,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("strong", { children: "01" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 495,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Dedicated Training Environment" }, void 0, false, {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 496,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 493,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 479,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "structure-note", children: "ISHRS states that approved fellowship programs are generally 9 to 12 months in duration and include a minimum caseload requirement of at least 70 cases per training fellow." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 501,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 469,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 467,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section light-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container narrow-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "PROFESSIONAL COMMITMENT" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 518,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "Education, Experience & Knowledge Sharing" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 522,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Hair restoration is a specialized field that continues to evolve through clinical experience, research, education, and advances in surgical techniques." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 526,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Professional fellowship programs create an environment where physicians can develop their skills while learning from experienced practitioners and contributing to the continued advancement of hair restoration surgery." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 532,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Dr. Humayun's role as an ISHRS Fellowship Training Director places education and professional knowledge-sharing alongside his clinical work in hair restoration." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 539,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 516,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 514,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-section fellowship-faq-section", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container narrow-container", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "section-label", children: "FREQUENTLY ASKED QUESTIONS" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 554,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "ISHRS Fellowship & Career Questions" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 555,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "fellowship-faq-list", children: FELLOWSHIP_FAQS.map((item) => /* @__PURE__ */ jsxDEV("div", { className: "fellowship-faq-item", children: [
        /* @__PURE__ */ jsxDEV("h3", { children: item.q }, void 0, false, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 559,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: item.a }, void 0, false, {
          fileName: "/app/applet/src/components/Fellowship.jsx",
          lineNumber: 560,
          columnNumber: 17
        }, void 0)
      ] }, item.q, true, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 558,
        columnNumber: 15
      }, void 0)) }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 556,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 553,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 552,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("section", { className: "fellowship-cta", children: /* @__PURE__ */ jsxDEV("div", { className: "fellowship-container", children: [
      /* @__PURE__ */ jsxDEV("span", { children: "ISHRS FELLOWSHIP TRAINING" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 575,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { children: "Advancing the Future of Hair Restoration" }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 579,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { children: "Through structured education, clinical experience, research, and professional mentorship, the ISHRS Fellowship Training Program supports the continued development of physicians in hair restoration surgery." }, void 0, false, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 583,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "cta-buttons", children: [
        /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: "/contact",
            className: "cta-apply-button",
            onClick: () => window.scrollTo(0, 0),
            children: [
              /* @__PURE__ */ jsxDEV(GraduationCap, { size: 17, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 597,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: "Apply for Fellowship" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 598,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 592,
            columnNumber: 13
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          "a",
          {
            href: "https://ishrs.org/physicians/fellowship-training-programs/",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "ishrs-button",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Visit Official ISHRS" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 607,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV(ExternalLink, { size: 15, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Fellowship.jsx",
                lineNumber: 608,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Fellowship.jsx",
            lineNumber: 601,
            columnNumber: 13
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Fellowship.jsx",
        lineNumber: 590,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 573,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/Fellowship.jsx",
      lineNumber: 571,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Fellowship.jsx",
    lineNumber: 26,
    columnNumber: 5
  }, void 0);
};
export {
  Fellowship as default
};
