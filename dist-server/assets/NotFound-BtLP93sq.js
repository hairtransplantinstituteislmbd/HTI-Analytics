import { jsxDEV } from "react/jsx-dev-runtime";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
const NotFound = () => /* @__PURE__ */ jsxDEV(
  "div",
  {
    style: {
      padding: "clamp(48px, 8vw, 96px) 7%",
      textAlign: "center",
      maxWidth: "640px",
      margin: "0 auto"
    },
    children: [
      /* @__PURE__ */ jsxDEV("h1", { style: { fontFamily: "'Playfair Display', serif", color: "#0C4EA2", marginBottom: "12px" }, children: "Page not found" }, void 0, false, {
        fileName: "/app/applet/src/components/NotFound.jsx",
        lineNumber: 13,
        columnNumber: 5
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { style: { color: "#4b5563", marginBottom: "24px", lineHeight: 1.6 }, children: "The page you are looking for does not exist or has moved." }, void 0, false, {
        fileName: "/app/applet/src/components/NotFound.jsx",
        lineNumber: 16,
        columnNumber: 5
      }, void 0),
      /* @__PURE__ */ jsxDEV(
        Link,
        {
          to: "/",
          style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "12px 24px",
            minHeight: "44px",
            backgroundColor: "#0C4EA2",
            color: "#ffffff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "14px"
          },
          children: [
            /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/NotFound.jsx",
              lineNumber: 36,
              columnNumber: 7
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Go to the homepage" }, void 0, false, {
              fileName: "/app/applet/src/components/NotFound.jsx",
              lineNumber: 37,
              columnNumber: 7
            }, void 0)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/NotFound.jsx",
          lineNumber: 19,
          columnNumber: 5
        },
        void 0
      )
    ]
  },
  void 0,
  true,
  {
    fileName: "/app/applet/src/components/NotFound.jsx",
    lineNumber: 5,
    columnNumber: 3
  },
  void 0
);
export {
  NotFound as default
};
