import { jsxDEV } from "react/jsx-dev-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import { d as doctors, w as servicesData } from "../entry-server.js";
import { Phone, MapPin, Compass, ChevronRight, UserCheck, Stethoscope, LayoutGrid } from "lucide-react";
import "node:buffer";
import "node:stream";
import "react-dom/server";
import "react-icons/fa";
const Menutop1 = "/assets/Menutop1-DvLfGnQR.webp";
const Menutop2 = "/assets/Menutop2-DPXLStcn.webp";
const Menutop3 = "/assets/Menutop3-Da2aR6Tu.webp";
const img1 = Menutop1;
const img2 = Menutop2;
const img3 = Menutop3;
const MenuOverlay = ({ isOpen, onClose, onServiceJump }) => {
  const [showServicesOnly, setShowServicesOnly] = useState(false);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setShowServicesOnly(false);
    }
  }
  if (!isOpen) return null;
  return /* @__PURE__ */ jsxDEV("div", { className: "menu-overlay", role: "dialog", "aria-modal": "true", "aria-label": "Site navigation menu", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "menu-scroll-wrapper", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "menu-mobile-quick-bar", children: [
        /* @__PURE__ */ jsxDEV("a", { href: "tel:+92518441444", className: "quick-action-tile", children: [
          /* @__PURE__ */ jsxDEV(Phone, { size: 17, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 43,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Call Clinic" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 44,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MenuOverlay.jsx",
          lineNumber: 42,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "a",
          {
            href: "https://wa.me/923215000242",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "quick-action-tile whatsapp",
            children: [
              /* @__PURE__ */ jsxDEV(
                "img",
                {
                  src: "/assets/whatsapp-icon-sm.webp",
                  alt: "",
                  width: 20,
                  height: 20,
                  className: "quick-wa-icon",
                  "aria-hidden": "true"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/MenuOverlay.jsx",
                  lineNumber: 52,
                  columnNumber: 13
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV("span", { children: "WhatsApp" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 60,
                columnNumber: 13
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 46,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(Link, { to: "/location", onClick: onClose, className: "quick-action-tile", children: [
          /* @__PURE__ */ jsxDEV(MapPin, { size: 17, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 63,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Directions" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 64,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MenuOverlay.jsx",
          lineNumber: 62,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MenuOverlay.jsx",
        lineNumber: 41,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: `menu-content ${showServicesOnly ? "services-only" : ""}`, children: [
        !showServicesOnly && /* @__PURE__ */ jsxDEV("div", { className: "menu-column main-navigation-column", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "menu-image-container", children: /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 640, height: 426, src: img3, alt: "Main Navigation" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 73,
            columnNumber: 17
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 72,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { className: "menu-header", children: [
            /* @__PURE__ */ jsxDEV(Compass, { size: 19, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 77,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Main Navigation" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 78,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 76,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "menu-list", children: [
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Home" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 84,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 85,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 83,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 82,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/doctors", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Doctors" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 90,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 91,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 89,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 88,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/services", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Services (FUT & FUE)" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 96,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 97,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 95,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 94,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/fellowship", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Fellowship" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 102,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 103,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 101,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 100,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/gallery", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Gallery" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 108,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 109,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 107,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 106,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/videos", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Videos" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 114,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 115,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 113,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 112,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/blog", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Blog" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 120,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 121,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 119,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 118,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/location", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Location" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 126,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 127,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 125,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 124,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/contact", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Contact" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 132,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 133,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 131,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 130,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/hair-transplant-cost-pakistan", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Hair Transplant Cost" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 138,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 139,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 137,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 136,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(
              "a",
              {
                href: "https://wa.me/923215000242",
                target: "_blank",
                rel: "noopener noreferrer",
                children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "WhatsApp" }, void 0, false, {
                    fileName: "/app/applet/src/components/MenuOverlay.jsx",
                    lineNumber: 148,
                    columnNumber: 21
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/MenuOverlay.jsx",
                    lineNumber: 149,
                    columnNumber: 21
                  }, void 0)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 143,
                columnNumber: 19
              },
              void 0
            ) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 142,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 81,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MenuOverlay.jsx",
          lineNumber: 71,
          columnNumber: 13
        }, void 0),
        !showServicesOnly && /* @__PURE__ */ jsxDEV("div", { className: "menu-column", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "menu-image-container", children: /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 640, height: 426, src: img1, alt: "About Us" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 160,
            columnNumber: 17
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 159,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { className: "menu-header", children: [
            /* @__PURE__ */ jsxDEV(UserCheck, { size: 19, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 164,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "About Us" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 165,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 163,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "menu-list", children: [
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/doctors", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "All Doctors" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 171,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 172,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 170,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 169,
              columnNumber: 17
            }, void 0),
            doctors.map((doc) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${doc.id}`, onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: doc.name }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 178,
                columnNumber: 23
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 179,
                columnNumber: 23
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 177,
              columnNumber: 21
            }, void 0) }, doc.id, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 176,
              columnNumber: 19
            }, void 0)),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/location", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "HTI Office Location" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 186,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 187,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 185,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 184,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/about-us", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "About Our Institute" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 192,
                columnNumber: 21
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 193,
                columnNumber: 21
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 191,
              columnNumber: 19
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 190,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 168,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MenuOverlay.jsx",
          lineNumber: 158,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "menu-column", children: [
          !showServicesOnly && /* @__PURE__ */ jsxDEV("div", { className: "menu-image-container", children: /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 640, height: 426, src: img2, alt: "Hair Restoration" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 204,
            columnNumber: 17
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 203,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { className: "menu-header", children: [
            /* @__PURE__ */ jsxDEV(Stethoscope, { size: 19, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 209,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Hair Restoration" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 210,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 208,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("ul", { className: "menu-list", children: [
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(Link, { to: "/services", onClick: onClose, children: [
              /* @__PURE__ */ jsxDEV("span", { children: "All Services (FUT & FUE Hub)" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 216,
                columnNumber: 19
              }, void 0),
              /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 217,
                columnNumber: 19
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 215,
              columnNumber: 17
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 214,
              columnNumber: 15
            }, void 0),
            servicesData.map((service) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(
              Link,
              {
                to: `/services#${service.id}`,
                onClick: onServiceJump || onClose,
                children: [
                  /* @__PURE__ */ jsxDEV("span", { children: service.title }, void 0, false, {
                    fileName: "/app/applet/src/components/MenuOverlay.jsx",
                    lineNumber: 226,
                    columnNumber: 21
                  }, void 0),
                  /* @__PURE__ */ jsxDEV(ChevronRight, { size: 16, className: "menu-chevron", "aria-hidden": "true" }, void 0, false, {
                    fileName: "/app/applet/src/components/MenuOverlay.jsx",
                    lineNumber: 227,
                    columnNumber: 21
                  }, void 0)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/MenuOverlay.jsx",
                lineNumber: 222,
                columnNumber: 19
              },
              void 0
            ) }, service.id, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 221,
              columnNumber: 17
            }, void 0))
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 213,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/MenuOverlay.jsx",
          lineNumber: 201,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/MenuOverlay.jsx",
        lineNumber: 68,
        columnNumber: 9
      }, void 0),
      !showServicesOnly && /* @__PURE__ */ jsxDEV("div", { className: "menu-footer", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "view-all-services",
          onClick: () => setShowServicesOnly(true),
          children: [
            /* @__PURE__ */ jsxDEV(LayoutGrid, { size: 18, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 243,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "VIEW ALL SERVICES" }, void 0, false, {
              fileName: "/app/applet/src/components/MenuOverlay.jsx",
              lineNumber: 244,
              columnNumber: 15
            }, void 0)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/MenuOverlay.jsx",
          lineNumber: 238,
          columnNumber: 13
        },
        void 0
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/MenuOverlay.jsx",
        lineNumber: 237,
        columnNumber: 11
      }, void 0),
      showServicesOnly && /* @__PURE__ */ jsxDEV("div", { className: "menu-footer", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "view-all-services",
          onClick: () => setShowServicesOnly(false),
          children: /* @__PURE__ */ jsxDEV("span", { children: "BACK TO FULL MENU" }, void 0, false, {
            fileName: "/app/applet/src/components/MenuOverlay.jsx",
            lineNumber: 256,
            columnNumber: 15
          }, void 0)
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/MenuOverlay.jsx",
          lineNumber: 251,
          columnNumber: 13
        },
        void 0
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/MenuOverlay.jsx",
        lineNumber: 250,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "menu-bottom-decoration" }, void 0, false, {
        fileName: "/app/applet/src/components/MenuOverlay.jsx",
        lineNumber: 261,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/MenuOverlay.jsx",
      lineNumber: 39,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "menu-bottom-fade" }, void 0, false, {
      fileName: "/app/applet/src/components/MenuOverlay.jsx",
      lineNumber: 264,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/MenuOverlay.jsx",
    lineNumber: 38,
    columnNumber: 5
  }, void 0);
};
export {
  MenuOverlay as default
};
