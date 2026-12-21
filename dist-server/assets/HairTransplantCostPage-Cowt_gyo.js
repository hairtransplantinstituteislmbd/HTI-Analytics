import { jsxDEV } from "react/jsx-dev-runtime";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
const SURGEON = "Dr. Humayun Mohmand";
const CREDENTIAL = "FRCS (Ed), FISHRS, ABHRS Diplomate";
const PHONE_DISPLAY = "051-8441444";
const PHONE_LINK = "+92518441444";
const WHATSAPP_LINK = "https://wa.me/923215000242";
const ADDRESS = "Plot No. 10, Street 25-A, F-6/2, Islamabad";
const QUICK_ANSWERS = [
  {
    q: "How much does a hair transplant cost in Pakistan?",
    a: "It depends on how many grafts you need and which technique is used. Because every scalp is different, the only reliable price is one given after a surgeon has looked at your hair. Send photos on WhatsApp for a first estimate."
  },
  {
    q: "Is it cheaper to get a hair transplant in Pakistan?",
    a: "Many patients choose Pakistan for the value, but a low price is only good if the surgeon, the team and the follow-up are good too. Compare what is included, not just the headline number."
  },
  {
    q: "What should I check before choosing a clinic?",
    a: "Who performs the procedure, how many grafts are planned for you, what the price covers, and whether you can see results from patients like you."
  }
];
const TECHNIQUES = [
  {
    name: "FUE",
    how: "Grafts are removed one at a time from the back of the scalp.",
    scar: "No linear scar",
    fit: "The most common choice for patients who want to keep short hair."
  },
  {
    name: "DHI",
    how: "Grafts are placed with a pen-style implanter.",
    scar: "No linear scar",
    fit: "Patients who want fine control over hairline direction and density."
  },
  {
    name: "FUT",
    how: "A thin strip is taken from the back of the scalp and divided into grafts.",
    scar: "Thin linear scar",
    fit: "Large sessions where many grafts are needed at once."
  }
];
const FACTORS = [
  {
    term: "Number of grafts",
    text: "The biggest factor. A larger area of hair loss needs more grafts."
  },
  {
    term: "Technique",
    text: "FUE, DHI and FUT use different amounts of surgeon and team time."
  },
  {
    term: "Who does the work",
    text: "Ask which steps the surgeon performs personally and which are done by technicians."
  },
  {
    term: "What is included",
    text: "Medication, PRP, follow-up visits and aftercare are covered by some clinics and billed separately by others."
  },
  {
    term: "Your donor hair",
    text: "The density and thickness of the donor area decide how many grafts can safely be taken."
  }
];
const GRAFT_GUIDE = [
  { stage: "Early thinning or receding hairline (Norwood 2–3)", grafts: "About 1,500 to 2,500" },
  { stage: "Clear recession plus crown thinning (Norwood 4)", grafts: "About 2,500 to 3,500" },
  { stage: "Extensive loss (Norwood 5)", grafts: "About 3,500 to 4,500" },
  { stage: "Advanced loss (Norwood 6–7)", grafts: "About 4,500 to 6,000 or more, sometimes over two sessions" }
];
const CHECKLIST = [
  "Is the price per graft or a fixed package, and what is the total for my graft count?",
  "Who removes the grafts and who implants them: the surgeon or technicians?",
  "Are medication, PRP and follow-up visits included?",
  "Can I see results from patients with a hair-loss pattern like mine?",
  "What are the surgeon’s registration and training, and can I verify them?",
  "Who do I contact if I have a concern after the procedure?"
];
const FAQS = [
  {
    q: "How much does a hair transplant cost in Pakistan?",
    a: "The cost depends mainly on how many grafts you need and which technique is used. A price given without examining your scalp is only a guess, so HTI confirms your figure after a consultation. You can start by sending photos on WhatsApp."
  },
  {
    q: "Why do prices differ so much between clinics?",
    a: "Clinics differ in who performs the procedure, how many grafts they plan, what the price includes, and how much follow-up you receive. The lowest price is not always the lowest total cost, so ask for the full total and what it covers."
  },
  {
    q: "Is a hair transplant permanent?",
    a: "Grafts taken from the back and sides of the scalp are generally resistant to the hormone behind pattern baldness, so transplanted hair usually lasts. Hair you have not transplanted can still thin over time, which is why your surgeon plans for the long term."
  },
  {
    q: "How long until I see results?",
    a: "Transplanted hair usually sheds in the first few weeks, and new growth starts at around three to four months. Most people see the final result between nine and twelve months, and some take longer."
  },
  {
    q: "What is the difference between FUE, DHI and FUT?",
    a: "FUE removes grafts individually and leaves no linear scar. DHI places grafts with a pen-style implanter. FUT removes a strip of scalp and leaves a thin linear scar, and it can provide many grafts in one session. Your surgeon will recommend the one that suits your hair and goals."
  },
  {
    q: "Is the procedure painful?",
    a: "It is done under local anaesthesia. You may feel pressure or mild discomfort during the numbing, and some soreness afterwards that usually settles within days."
  },
  {
    q: "Am I a good candidate?",
    a: "That depends on your pattern of hair loss, how stable it is, and the quality of your donor area. A surgeon needs to examine you to say. Some people do better starting with medical treatment."
  },
  {
    q: "How do I get my exact quote?",
    a: "Message us on WhatsApp with clear photos of the front, top, back and sides of your scalp, or book a consultation at the clinic in F-6/2, Islamabad."
  }
];
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a }
  }))
};
const css = `
.htc{--ink:#10233B;--navy:#0E2238;--red:#B3122E;--red-dark:#8E0E24;--paper:#F5F7F9;--line:#D5DCE3;--text:#1D2733;--muted:#55616F;
  color:var(--text);background:#fff;line-height:1.65;font-size:1.0625rem}
.htc *{box-sizing:border-box}
.htc h1,.htc h2,.htc h3{color:var(--ink);line-height:1.2;margin:0}
.htc p{margin:0 0 1rem;max-width:68ch}
.htc a{color:var(--red)}
.htc-wrap{width:100%;max-width:1040px;margin:0 auto;padding:0 1.25rem}

.htc-hero{background:var(--navy);color:#fff;padding:3.5rem 0 3rem}
@media (max-width:1000px){.htc-hero{padding:2.5rem 0 2.5rem}}
@media (max-width:1000px) and (max-height:500px){.htc-hero{padding:1.75rem 0 2rem}}
.htc-hero h1{color:#fff;font-size:clamp(1.85rem,5vw,3.1rem);max-width:20ch;letter-spacing:-0.01em}
.htc-hero p{color:#D9E2EC;font-size:clamp(1rem,2vw,1.15rem);margin-top:1rem}
.htc-hero .htc-answer{border-left:4px solid var(--red);padding-left:1rem;color:#fff}
.htc-actions{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.5rem}
.htc-btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:44px;padding:.8rem 1.35rem;border-radius:6px;font-weight:700;text-decoration:none;border:2px solid transparent;font-size:1rem;transition:background-color .2s ease,color .2s ease}
.htc a.htc-btn-primary{background:var(--red);color:#fff}
.htc a.htc-btn-primary:hover{background:var(--red-dark);color:#fff}
.htc a.htc-btn-ghost{border-color:#fff;color:#fff}
.htc a.htc-btn-ghost:hover{background:#fff;color:var(--ink)}
.htc a:focus-visible,.htc summary:focus-visible{outline:3px solid #F2A900;outline-offset:3px}
.htc-byline{margin-top:1.25rem;font-size:.95rem;color:#B9C6D4}

.htc-section{padding:3rem 0}
@media (max-width:600px){.htc-section{padding:2.25rem 0}}
.htc-section.alt{background:var(--paper)}
.htc-section h2{font-size:clamp(1.45rem,3vw,2rem);margin-bottom:1rem}
.htc-lead{color:var(--muted)}

.htc-qa{margin-top:1.5rem;border-top:1px solid var(--line)}
.htc-qa div{padding:1.25rem 0;border-bottom:1px solid var(--line)}
.htc-qa h3{font-size:1.2rem;margin-bottom:.5rem}
.htc-qa p{margin:0}

.htc-table-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:1.25rem;border:1px solid var(--line);border-radius:8px;background:#fff}
.htc table{border-collapse:collapse;width:100%;min-width:540px;font-variant-numeric:tabular-nums}
.htc th,.htc td{text-align:left;padding:.9rem 1rem;border-bottom:1px solid var(--line);vertical-align:top}
.htc th{background:var(--ink);color:#fff;font-weight:600;font-size:.95rem}
.htc tr:last-child td{border-bottom:0}
.htc td strong{color:var(--ink)}

.htc dl{margin:1.25rem 0 0;border-top:1px solid var(--line)}
.htc dt{font-weight:700;color:var(--ink);padding-top:1rem}
.htc dd{margin:.25rem 0 0;padding-bottom:1rem;border-bottom:1px solid var(--line);max-width:68ch}

.htc ul.htc-list{padding-left:1.25rem;margin:1rem 0 0;max-width:68ch}
.htc ul.htc-list li{margin-bottom:.6rem}

.htc details{border-bottom:1px solid var(--line);padding:1rem 0}
.htc details:first-of-type{border-top:1px solid var(--line)}
.htc summary{cursor:pointer;font-weight:600;color:var(--ink);list-style:none;display:flex;justify-content:space-between;align-items:center;gap:1rem;min-height:40px}
.htc summary::-webkit-details-marker{display:none}
.htc summary::after{content:"+";font-size:1.4rem;line-height:1;color:var(--red);flex:none}
.htc details[open] summary::after{content:"\\2212"}
.htc details p{margin:.75rem 0 0}

.htc-cta{background:var(--ink);color:#fff;padding:3rem 0}
.htc-cta h2{color:#fff}
.htc-cta p{color:#D9E2EC}
.htc-contact{margin-top:1.5rem;font-size:.95rem;color:#B9C6D4}
.htc-contact a{color:#fff}

@media (min-width:760px){
  .htc dl{display:grid;grid-template-columns:240px 1fr;column-gap:2rem}
  .htc dt{padding:1rem 0;border-bottom:1px solid var(--line)}
  .htc dd{margin:0;padding:1rem 0}
}
`;
function HairTransplantCostPage() {
  return /* @__PURE__ */ jsxDEV("div", { className: "htc", children: [
    /* @__PURE__ */ jsxDEV("style", { children: css }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 226,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(
      "script",
      {
        type: "application/ld+json",
        dangerouslySetInnerHTML: { __html: JSON.stringify(FAQ_SCHEMA) }
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 227,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("header", { className: "htc-hero", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "Hair transplant cost in Pakistan" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 234,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "htc-answer", children: "The cost depends mostly on how many grafts you need and which technique is used. Your exact figure is set after a surgeon examines your scalp, and you can start with a few photos on WhatsApp." }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 235,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "htc-actions", children: [
        /* @__PURE__ */ jsxDEV("a", { className: "htc-btn htc-btn-primary", href: WHATSAPP_LINK, target: "_blank", rel: "noopener noreferrer", children: [
          /* @__PURE__ */ jsxDEV(FaWhatsapp, { size: 18, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 241,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Get your quote on WhatsApp" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 242,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 240,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("a", { className: "htc-btn htc-btn-ghost", href: `tel:${PHONE_LINK}`, children: [
          /* @__PURE__ */ jsxDEV(Phone, { size: 17, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 245,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Call ",
            PHONE_DISPLAY
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 246,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 244,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 239,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "htc-byline", children: [
        SURGEON,
        ", ",
        CREDENTIAL,
        " · Hair Transplant Institute, Islamabad"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 249,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 233,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 232,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("section", { className: "htc-section", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "The short answers" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 257,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "htc-qa", children: QUICK_ANSWERS.map((item) => /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h3", { children: item.q }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 261,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("p", { children: item.a }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 262,
          columnNumber: 17
        }, this)
      ] }, item.q, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 260,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 258,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 256,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 255,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("section", { className: "htc-section alt", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "What changes the cost" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 271,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("dl", { children: FACTORS.map((f) => /* @__PURE__ */ jsxDEV("div", { style: { display: "contents" }, children: [
        /* @__PURE__ */ jsxDEV("dt", { children: f.term }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 275,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("dd", { children: f.text }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 276,
          columnNumber: 17
        }, this)
      ] }, f.term, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 274,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 272,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 270,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 269,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("section", { className: "htc-section", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "FUE, DHI or FUT: which suits you?" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 285,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "htc-lead", children: "Your surgeon will recommend a technique after examining your hair and discussing your goals." }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 286,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "htc-table-scroll", children: /* @__PURE__ */ jsxDEV("table", { children: [
        /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("th", { scope: "col", children: "Technique" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 291,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { scope: "col", children: "How it works" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 292,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { scope: "col", children: "Scar" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 293,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { scope: "col", children: "Often chosen by" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 294,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 290,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 289,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("tbody", { children: TECHNIQUES.map((t) => /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("strong", { children: t.name }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 301,
            columnNumber: 23
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 300,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("td", { children: t.how }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 303,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("td", { children: t.scar }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 304,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("td", { children: t.fit }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 305,
            columnNumber: 21
          }, this)
        ] }, t.name, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 299,
          columnNumber: 19
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 297,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 288,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 287,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 284,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 283,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("section", { className: "htc-section alt", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "How many grafts might you need?" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 316,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "htc-lead", children: "These are typical ranges by stage of hair loss. They are a rough guide, and your surgeon sets the real number." }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 317,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "htc-table-scroll", children: /* @__PURE__ */ jsxDEV("table", { children: [
        /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("th", { scope: "col", children: "Stage of hair loss" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 325,
            columnNumber: 19
          }, this),
          /* @__PURE__ */ jsxDEV("th", { scope: "col", children: "Typical grafts" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 326,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 324,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 323,
          columnNumber: 15
        }, this),
        /* @__PURE__ */ jsxDEV("tbody", { children: GRAFT_GUIDE.map((row) => /* @__PURE__ */ jsxDEV("tr", { children: [
          /* @__PURE__ */ jsxDEV("td", { children: row.stage }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 332,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("td", { children: row.grafts }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 333,
            columnNumber: 21
          }, this)
        ] }, row.stage, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 331,
          columnNumber: 19
        }, this)) }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 329,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 322,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 321,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 315,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 314,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("section", { className: "htc-section", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "Questions to ask any clinic before you book" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 344,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "htc-lead", children: "These make quotes from different clinics comparable." }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 345,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("ul", { className: "htc-list", children: CHECKLIST.map((item) => /* @__PURE__ */ jsxDEV("li", { children: item }, item, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 348,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 346,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 343,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 342,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("section", { className: "htc-section alt", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "Hair transplant cost: your questions answered" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 356,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { marginTop: "1.25rem" }, children: FAQS.map((item) => /* @__PURE__ */ jsxDEV("details", { children: [
        /* @__PURE__ */ jsxDEV("summary", { children: item.q }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 360,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("p", { children: item.a }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 361,
          columnNumber: 17
        }, this)
      ] }, item.q, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 359,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 357,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 355,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 354,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("section", { className: "htc-cta", children: /* @__PURE__ */ jsxDEV("div", { className: "htc-wrap", children: [
      /* @__PURE__ */ jsxDEV("h2", { children: "Find out what your plan would cost" }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 370,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { children: "Send clear photos of the front, top, back and sides of your scalp, and the team will reply with your next steps. You can also book a consultation at the clinic." }, void 0, false, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 371,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "htc-actions", children: [
        /* @__PURE__ */ jsxDEV("a", { className: "htc-btn htc-btn-primary", href: WHATSAPP_LINK, target: "_blank", rel: "noopener noreferrer", children: [
          /* @__PURE__ */ jsxDEV(FaWhatsapp, { size: 18, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 377,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Message us on WhatsApp" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 378,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 376,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("a", { className: "htc-btn htc-btn-ghost", href: `tel:${PHONE_LINK}`, children: [
          /* @__PURE__ */ jsxDEV(Phone, { size: 17, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 381,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            "Call ",
            PHONE_DISPLAY
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
            lineNumber: 382,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 380,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 375,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "htc-contact", children: [
        ADDRESS,
        " · ",
        /* @__PURE__ */ jsxDEV("a", { href: "https://hti.com.pk/", children: "hti.com.pk" }, void 0, false, {
          fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
          lineNumber: 386,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
        lineNumber: 385,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 369,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
      lineNumber: 368,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/HairTransplantCostPage.jsx",
    lineNumber: 225,
    columnNumber: 5
  }, this);
}
export {
  HairTransplantCostPage as default
};
