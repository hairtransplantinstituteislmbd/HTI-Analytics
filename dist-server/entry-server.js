import { jsxDEV, Fragment } from "react/jsx-dev-runtime";
import { createContext, useState, useEffect, useContext, Component, useRef, useCallback, lazy, Suspense, StrictMode } from "react";
import { Buffer } from "node:buffer";
import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { useLocation, Link, useNavigate, Routes, Route, Navigate, StaticRouter } from "react-router-dom";
import { ChevronDown, ChevronRight, ArrowUpRight, X, Menu, ShieldCheck, UserCog, Sun, Moon, Sparkles, ArrowLeft, CalendarCheck, PhoneCall, Stethoscope, Award, CheckCircle2, ArrowRight, Images, Users, Globe, MapPin, Phone, Smartphone, Mail, Clock, Info, Send, Home as Home$1, PlayCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
const logo = "/assets/newnavbarlogo-DnaHdkTT.webp";
const ThemeContext = createContext({
  theme: "light",
  setTheme: () => {
  }
});
const VALID_THEMES = ["light", "dark", "champagne"];
const STORAGE_KEY = "hti_view_theme";
const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && VALID_THEMES.includes(saved)) {
          return saved;
        }
      } catch {
      }
    }
    return "light";
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
    }
  }, [theme]);
  const setTheme = (nextTheme) => {
    const normalized = nextTheme === "ice" ? "light" : nextTheme;
    if (VALID_THEMES.includes(normalized)) {
      setThemeState(normalized);
    }
  };
  return /* @__PURE__ */ jsxDEV(ThemeContext.Provider, { value: { theme, setTheme }, children }, void 0, false, {
    fileName: "/app/applet/src/components/ThemeContext.jsx",
    lineNumber: 48,
    columnNumber: 5
  }, void 0);
};
const useTheme = () => useContext(ThemeContext);
const GATE_HASH_PREFIX = "HTI_GATE_V1:";
const USER_HASH_PREFIX = "HTI_USER_V1:";
const PBKDF2_ITERATIONS = 1e5;
function getSubtleCrypto() {
  if (typeof window === "undefined" || !window.crypto?.subtle) {
    throw new Error("Secure browser cryptography is unavailable.");
  }
  return window.crypto;
}
function bytesToBase64(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}
function base64ToBytes(b64) {
  const binary = window.atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}
async function sha256Hex(input) {
  const cryptoObj = getSubtleCrypto();
  const data = new TextEncoder().encode(String(input || ""));
  const digest = await cryptoObj.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function hashGatePasscode(passcode) {
  return sha256Hex(`${GATE_HASH_PREFIX}${String(passcode || "").trim()}`);
}
async function hashAdminUsername(username) {
  const cleaned = String(username || "").trim().toLowerCase();
  if (!cleaned) return "";
  return sha256Hex(`${USER_HASH_PREFIX}${cleaned}`);
}
async function deriveAesKey(passcode, saltBytes, usages) {
  const cryptoObj = getSubtleCrypto();
  const baseKey = await cryptoObj.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(passcode || "").trim()),
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );
  return cryptoObj.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256"
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    usages
  );
}
async function encryptTextWithPasscode(plainText, passcode) {
  const cryptoObj = getSubtleCrypto();
  const saltBytes = cryptoObj.getRandomValues(new Uint8Array(16));
  const ivBytes = cryptoObj.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passcode, saltBytes, ["encrypt"]);
  const encoded = new TextEncoder().encode(String(plainText || ""));
  const cipherBuffer = await cryptoObj.subtle.encrypt(
    { name: "AES-GCM", iv: ivBytes },
    key,
    encoded
  );
  return {
    encEmail: bytesToBase64(new Uint8Array(cipherBuffer)),
    encIv: bytesToBase64(ivBytes),
    encSalt: bytesToBase64(saltBytes)
  };
}
async function decryptTextWithPasscode(encEmail, encIv, encSalt, passcode) {
  if (!encEmail || !encIv || !encSalt || !passcode) return "";
  const cryptoObj = getSubtleCrypto();
  const saltBytes = base64ToBytes(encSalt);
  const ivBytes = base64ToBytes(encIv);
  const cipherBytes = base64ToBytes(encEmail);
  const key = await deriveAesKey(passcode, saltBytes, ["decrypt"]);
  const plainBuffer = await cryptoObj.subtle.decrypt(
    { name: "AES-GCM", iv: ivBytes },
    key,
    cipherBytes
  );
  return new TextDecoder().decode(plainBuffer);
}
const INITIAL_GATE_DIGEST = "f303dc7e3f6adc5723ef14c42f410a4d5a0553ed46997117f799982abccd99ae";
const IDLE_TIMEOUT_MS = 2 * 60 * 1e3;
const AuthContext = createContext({
  user: null,
  authReady: false,
  isAdmin: false,
  gateRequired: true,
  gateCustomConfigured: false,
  gateUnlocked: false,
  gateConfiguredReady: false,
  hasActiveGatePasscode: false,
  authError: "",
  authNotice: "",
  needsConsoleSetup: false,
  verifyGatePasscode: async () => false,
  loginWithCredentials: async () => false,
  setupInitialPassword: async () => false,
  sendQuietPasswordReset: async () => false,
  sendStudioPasswordVerificationToGmail: async () => false,
  changeAdminPasswordDirect: async () => false,
  saveSecurityGateConfig: async () => false,
  resendVerificationEmail: async () => false,
  refreshEmailVerifiedStatus: async () => false,
  logout: async () => {
  },
  clearAuthMessages: () => {
  }
});
const useAuth = () => useContext(AuthContext);
class FirebaseErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "Unexpected error in blog service."
    };
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxDEV("div", { className: "admin-error-box", role: "alert", children: [
        /* @__PURE__ */ jsxDEV("h2", { children: "Something went wrong" }, void 0, false, {
          fileName: "/app/applet/src/components/AuthContext.jsx",
          lineNumber: 61,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { children: "Please reload the page or verify your connection and permissions." }, void 0, false, {
          fileName: "/app/applet/src/components/AuthContext.jsx",
          lineNumber: 62,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "admin-btn primary",
            onClick: () => this.setState({ hasError: false, message: "" }),
            children: "Try Again"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AuthContext.jsx",
            lineNumber: 63,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AuthContext.jsx",
        lineNumber: 60,
        columnNumber: 9
      }, this);
    }
    return this.props.children;
  }
}
function hasAdminHint() {
  try {
    return window.localStorage.getItem("hti_admin_hint") === "1";
  } catch {
    return false;
  }
}
function setAdminHint(active) {
  try {
    if (active) window.localStorage.setItem("hti_admin_hint", "1");
    else window.localStorage.removeItem("hti_admin_hint");
  } catch {
  }
}
function mapAuthError(err) {
  const code = err?.code || "";
  if (code === "auth/operation-not-allowed") {
    return {
      needsSetup: true,
      message: "Email/Password sign-in is turned off in Firebase Console. Enable it below, then sign in."
    };
  }
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found" || code === "auth/invalid-email") {
    return {
      needsSetup: false,
      message: "Invalid credentials. Please check and try again."
    };
  }
  if (code === "auth/email-already-in-use") {
    return {
      needsSetup: false,
      message: "Account already exists. Sign in with your password or reset via Gmail."
    };
  }
  if (code === "auth/weak-password") {
    return {
      needsSetup: false,
      message: "Password must be at least 8 characters."
    };
  }
  if (code === "auth/requires-recent-login") {
    return {
      needsSetup: false,
      message: "For security, please sign out and sign in again before changing your password."
    };
  }
  if (code === "auth/too-many-requests") {
    return {
      needsSetup: false,
      message: "Too many attempts. Please wait a few minutes and try again."
    };
  }
  return {
    needsSetup: false,
    message: "Authentication failed. Please try again."
  };
}
async function probeServerAdminAccess() {
  const [{ db }, { collection, getDocs, limit, query, where }] = await Promise.all([
    import("./assets/firebaseClient-DXWaF1wB.js"),
    import("firebase/firestore")
  ]);
  await getDocs(query(collection(db, "blog_posts"), where("status", "==", "draft"), limit(1)));
  return true;
}
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.location.pathname.startsWith("/admin") && !hasAdminHint();
  });
  const [isAdmin, setIsAdmin] = useState(false);
  const [gateCustomConfigured, setGateCustomConfigured] = useState(false);
  const [gateConfiguredReady, setGateConfiguredReady] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.location.pathname.startsWith("/admin");
  });
  const [activeGate, setActiveGate] = useState(null);
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const [needsConsoleSetup, setNeedsConsoleSetup] = useState(false);
  const lastActivityAtRef = useRef(0);
  const lockingIdleRef = useRef(false);
  const clearAuthMessages = useCallback(() => {
    setAuthError("");
    setAuthNotice("");
    setNeedsConsoleSetup(false);
  }, []);
  const evaluateAdminStatus = useCallback(async (currentUser) => {
    if (!currentUser || !currentUser.emailVerified) {
      setIsAdmin(false);
      setAdminHint(false);
      return false;
    }
    try {
      await probeServerAdminAccess();
      setIsAdmin(true);
      setAdminHint(true);
      return true;
    } catch {
      setIsAdmin(false);
      setAdminHint(false);
      return false;
    }
  }, []);
  const fetchGateStatus = useCallback(async () => {
    try {
      const [{ db }, { doc, getDoc }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/firestore")
      ]);
      const snap = await getDoc(doc(db, "admin_gate_status", "current"));
      const configured = snap.exists() && snap.data()?.configured === true;
      setGateCustomConfigured(configured);
    } catch {
      setGateCustomConfigured(false);
    } finally {
      setGateConfiguredReady(true);
    }
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return void 0;
    const isAdminRoute = window.location.pathname.startsWith("/admin");
    if (!isAdminRoute && !hasAdminHint()) {
      return void 0;
    }
    let active = true;
    let unsubscribe = null;
    (async () => {
      try {
        const [
          { auth, db, testConnection },
          { browserSessionPersistence, onAuthStateChanged, setPersistence },
          { doc, getDoc }
        ] = await Promise.all([
          import("./assets/firebaseClient-DXWaF1wB.js"),
          import("firebase/auth"),
          import("firebase/firestore")
        ]);
        if (!active) return;
        testConnection();
        await setPersistence(auth, browserSessionPersistence).catch(() => {
        });
        if (isAdminRoute) {
          getDoc(doc(db, "admin_gate_status", "current")).then((snap) => {
            if (!active) return;
            setGateCustomConfigured(snap.exists() && snap.data()?.configured === true);
            setGateConfiguredReady(true);
          }).catch(() => {
            if (!active) return;
            setGateCustomConfigured(false);
            setGateConfiguredReady(true);
          });
        }
        unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
          if (!active) return;
          setUser(currentUser);
          await evaluateAdminStatus(currentUser);
          if (active) setAuthReady(true);
        });
      } catch {
        if (active) {
          setGateConfiguredReady(true);
          setAuthReady(true);
        }
      }
    })();
    return () => {
      active = false;
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, [evaluateAdminStatus]);
  useEffect(() => {
    if (typeof window === "undefined") return void 0;
    if (!user && !activeGate) return void 0;
    lastActivityAtRef.current = Date.now();
    lockingIdleRef.current = false;
    const recordActivity = () => {
      lastActivityAtRef.current = Date.now();
    };
    const enforceIdleTimeout = async () => {
      if (lockingIdleRef.current) return;
      if (Date.now() - lastActivityAtRef.current < IDLE_TIMEOUT_MS) return;
      lockingIdleRef.current = true;
      setActiveGate(null);
      setIsAdmin(false);
      setAdminHint(false);
      if (user) {
        try {
          const [{ auth }, { signOut }] = await Promise.all([
            import("./assets/firebaseClient-DXWaF1wB.js"),
            import("firebase/auth")
          ]);
          await signOut(auth);
        } catch {
        }
        setUser(null);
        fetchGateStatus();
      }
      setAuthError("");
      setAuthNotice("Session locked after 2 minutes of inactivity. Enter your PIN to continue.");
      lockingIdleRef.current = false;
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        enforceIdleTimeout();
      }
    };
    const activityEvents = ["pointerdown", "keydown", "mousemove", "scroll", "touchstart", "input"];
    activityEvents.forEach((evt) => {
      window.addEventListener(evt, recordActivity, { passive: true });
    });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    const intervalId = window.setInterval(enforceIdleTimeout, 4e3);
    return () => {
      activityEvents.forEach((evt) => {
        window.removeEventListener(evt, recordActivity);
      });
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.clearInterval(intervalId);
    };
  }, [user, activeGate, fetchGateStatus]);
  const verifyGatePasscode = async (rawPasscode) => {
    clearAuthMessages();
    const cleaned = String(rawPasscode || "").trim();
    if (!cleaned) {
      setAuthError("Enter PIN or password.");
      return false;
    }
    try {
      const [{ db }, { doc, getDoc }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/firestore")
      ]);
      const passHash = await hashGatePasscode(cleaned);
      const snap = await getDoc(doc(db, "admin_gate", passHash));
      if (snap.exists()) {
        const data = snap.data() || {};
        let decryptedEmail = "";
        if (data.encEmail && data.encIv && data.encSalt) {
          try {
            decryptedEmail = await decryptTextWithPasscode(
              data.encEmail,
              data.encIv,
              data.encSalt,
              cleaned
            );
          } catch {
            decryptedEmail = "";
          }
        }
        setActiveGate({
          passHash,
          passcode: cleaned,
          usernameHash: data.usernameHash || "",
          decryptedEmail
        });
        return true;
      }
      if (!gateCustomConfigured && passHash === INITIAL_GATE_DIGEST) {
        setActiveGate({
          passHash,
          passcode: cleaned,
          usernameHash: "",
          decryptedEmail: ""
        });
        return true;
      }
      setAuthError("Incorrect PIN / password.");
      return false;
    } catch {
      setAuthError("Unable to verify. Please try again.");
      return false;
    }
  };
  const resolveIdentifierToEmail = async (identifier) => {
    const raw = String(identifier || "").trim();
    if (raw.includes("@")) {
      return raw.toLowerCase();
    }
    if (raw && activeGate?.usernameHash && activeGate?.decryptedEmail) {
      const enteredHash = await hashAdminUsername(raw);
      if (enteredHash && enteredHash === activeGate.usernameHash) {
        return activeGate.decryptedEmail;
      }
    }
    if (!raw && activeGate?.decryptedEmail) {
      return activeGate.decryptedEmail;
    }
    return "";
  };
  const loginWithCredentials = async (identifier, password) => {
    clearAuthMessages();
    const email = await resolveIdentifierToEmail(identifier);
    if (!email || !password) {
      setAuthError("Invalid username/email or password.");
      return false;
    }
    try {
      const [{ auth }, { browserSessionPersistence, sendEmailVerification, setPersistence, signInWithEmailAndPassword }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/auth")
      ]);
      await setPersistence(auth, browserSessionPersistence);
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setUser(cred.user);
      if (!cred.user.emailVerified) {
        setIsAdmin(false);
        await sendEmailVerification(cred.user);
        setAuthNotice("A verification link was sent to your Gmail inbox.");
        return true;
      }
      const ok = await evaluateAdminStatus(cred.user);
      if (!ok) {
        setAuthError("Access denied for this account.");
        return false;
      }
      return true;
    } catch (err) {
      const mapped = mapAuthError(err);
      setAuthError(mapped.message);
      setNeedsConsoleSetup(mapped.needsSetup);
      return false;
    }
  };
  const setupInitialPassword = async (email, password) => {
    clearAuthMessages();
    const cleanedEmail = String(email || "").trim().toLowerCase();
    if (!cleanedEmail || !cleanedEmail.includes("@")) {
      setAuthError("Enter a valid admin email address.");
      return false;
    }
    if (!password || password.length < 8) {
      setAuthError("Password must be at least 8 characters.");
      return false;
    }
    try {
      const [{ auth }, { browserSessionPersistence, createUserWithEmailAndPassword, sendEmailVerification, setPersistence }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/auth")
      ]);
      await setPersistence(auth, browserSessionPersistence);
      const cred = await createUserWithEmailAndPassword(auth, cleanedEmail, password);
      setUser(cred.user);
      setIsAdmin(false);
      await sendEmailVerification(cred.user);
      setAuthNotice(
        "Account created. Check your Gmail inbox to verify your email address, then press Continue."
      );
      return true;
    } catch (err) {
      const mapped = mapAuthError(err);
      setAuthError(mapped.message);
      setNeedsConsoleSetup(mapped.needsSetup);
      return false;
    }
  };
  const sendQuietPasswordReset = async (identifier) => {
    clearAuthMessages();
    const email = await resolveIdentifierToEmail(identifier);
    if (!email) {
      setAuthError("Enter your registered username or email.");
      return false;
    }
    try {
      const [{ auth }, { sendPasswordResetEmail }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/auth")
      ]);
      await sendPasswordResetEmail(auth, email, {
        url: `${window.location.origin}/admin/blog`
      });
      setAuthNotice(
        "If this account exists, a password verification link has been sent to the registered Gmail inbox."
      );
      return true;
    } catch (err) {
      const code = err?.code || "";
      if (code === "auth/operation-not-allowed" || code === "auth/too-many-requests") {
        const mapped = mapAuthError(err);
        setAuthError(mapped.message);
        setNeedsConsoleSetup(mapped.needsSetup);
        return false;
      }
      setAuthNotice(
        "If this account exists, a password verification link has been sent to the registered Gmail inbox."
      );
      return true;
    }
  };
  const sendStudioPasswordVerificationToGmail = async () => {
    clearAuthMessages();
    try {
      const [{ auth }, { sendPasswordResetEmail }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/auth")
      ]);
      if (!auth.currentUser?.email) return false;
      await sendPasswordResetEmail(auth, auth.currentUser.email, {
        url: `${window.location.origin}/admin/blog`
      });
      setAuthNotice(
        "Password verification link sent to your registered Gmail inbox. Open Gmail to confirm and set your new password."
      );
      return true;
    } catch (err) {
      const mapped = mapAuthError(err);
      setAuthError(mapped.message);
      return false;
    }
  };
  const changeAdminPasswordDirect = async (currentPassword, newPassword) => {
    clearAuthMessages();
    if (!currentPassword || !newPassword || newPassword.length < 8) {
      setAuthError("Enter your current password and a new password (min 8 characters).");
      return false;
    }
    try {
      const [{ auth }, { EmailAuthProvider, reauthenticateWithCredential, updatePassword }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/auth")
      ]);
      if (!auth.currentUser?.email) return false;
      const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);
      setAuthNotice("Admin password updated successfully.");
      return true;
    } catch (err) {
      const mapped = mapAuthError(err);
      setAuthError(mapped.message);
      return false;
    }
  };
  const saveSecurityGateConfig = async ({ newPasscode, newUsername, previousPasscode = "" }) => {
    clearAuthMessages();
    const cleanedPass = String(newPasscode || "").trim();
    const cleanedUser = String(newUsername || "").trim();
    if (cleanedPass.length < 6) {
      setAuthError("Access passcode must be at least 6 characters.");
      return false;
    }
    try {
      const [{ auth, db }, { deleteDoc, doc, serverTimestamp, setDoc }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/firestore")
      ]);
      if (!auth.currentUser?.email || !isAdmin) {
        setAuthError("Admin session required.");
        return false;
      }
      const newPassHash = await hashGatePasscode(cleanedPass);
      const usernameHash = cleanedUser ? await hashAdminUsername(cleanedUser) : "";
      const { encEmail, encIv, encSalt } = await encryptTextWithPasscode(
        auth.currentUser.email.toLowerCase(),
        cleanedPass
      );
      await setDoc(doc(db, "admin_gate", newPassHash), {
        passHash: newPassHash,
        usernameHash,
        encEmail,
        encIv,
        encSalt,
        updatedBy: auth.currentUser.uid,
        updatedAt: serverTimestamp()
      });
      await setDoc(doc(db, "admin_gate_status", "current"), {
        configured: true,
        updatedBy: auth.currentUser.uid,
        updatedAt: serverTimestamp()
      });
      const oldHashToDelete = activeGate?.passHash || (previousPasscode.trim() ? await hashGatePasscode(previousPasscode) : "");
      if (oldHashToDelete && oldHashToDelete !== newPassHash) {
        await deleteDoc(doc(db, "admin_gate", oldHashToDelete)).catch(() => {
        });
      }
      setActiveGate({
        passHash: newPassHash,
        passcode: cleanedPass,
        usernameHash,
        decryptedEmail: auth.currentUser.email.toLowerCase()
      });
      setGateCustomConfigured(true);
      setAuthNotice(
        "Security gate and username updated successfully."
      );
      return true;
    } catch {
      setAuthError("Could not save security gate settings. Please try again.");
      return false;
    }
  };
  const resendVerificationEmail = async () => {
    clearAuthMessages();
    try {
      const [{ auth }, { sendEmailVerification }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/auth")
      ]);
      if (!auth.currentUser) return false;
      await sendEmailVerification(auth.currentUser);
      setAuthNotice("Verification email sent to your Gmail inbox.");
      return true;
    } catch (err) {
      const mapped = mapAuthError(err);
      setAuthError(mapped.message);
      return false;
    }
  };
  const refreshEmailVerifiedStatus = async () => {
    clearAuthMessages();
    try {
      const { auth } = await import("./assets/firebaseClient-DXWaF1wB.js");
      if (!auth.currentUser) return false;
      await auth.currentUser.reload();
      const updated = auth.currentUser;
      setUser(updated);
      if (updated.emailVerified) {
        await updated.getIdToken(true);
        const ok = await evaluateAdminStatus(updated);
        if (!ok) {
          setAuthError("Access denied for this account.");
          return false;
        }
        return true;
      }
      setAuthError("Email is not verified yet. Check your Gmail inbox and click the link first.");
      return false;
    } catch (err) {
      const mapped = mapAuthError(err);
      setAuthError(mapped.message);
      return false;
    }
  };
  const logout = async () => {
    clearAuthMessages();
    try {
      const [{ auth }, { signOut }] = await Promise.all([
        import("./assets/firebaseClient-DXWaF1wB.js"),
        import("firebase/auth")
      ]);
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
      setActiveGate(null);
      setAdminHint(false);
      await fetchGateStatus();
    } catch {
      setAuthError("Failed to sign out.");
    }
  };
  const gateRequired = true;
  const gateUnlocked = Boolean(activeGate);
  const hasActiveGatePasscode = Boolean(activeGate?.passHash);
  return /* @__PURE__ */ jsxDEV(
    AuthContext.Provider,
    {
      value: {
        user,
        authReady: authReady && gateConfiguredReady,
        isAdmin,
        gateRequired,
        gateCustomConfigured,
        gateUnlocked,
        gateConfiguredReady,
        hasActiveGatePasscode,
        authError,
        authNotice,
        needsConsoleSetup,
        verifyGatePasscode,
        loginWithCredentials,
        setupInitialPassword,
        sendQuietPasswordReset,
        sendStudioPasswordVerificationToGmail,
        changeAdminPasswordDirect,
        saveSecurityGateConfig,
        resendVerificationEmail,
        refreshEmailVerifiedStatus,
        logout,
        clearAuthMessages
      },
      children
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/AuthContext.jsx",
      lineNumber: 705,
      columnNumber: 5
    },
    void 0
  );
};
const LinearStripExcision = "/assets/Linear%20Strip%20Excersion-Dfh3qmDl.webp";
const FUE = "/assets/FUE-BmjvGPmE.webp";
const Hybird = "/assets/Hybird-Dt9Psgmq.webp";
const PRPPRF = "/assets/PRP%20PRF-Du0pDlPq.webp";
const CorrectiveHairTransplant = "/assets/Corrective%20Hair%20Transplant-D4gId1Pf.webp";
const LongHairFUE = "/assets/Long%20Hair%20FUE-CNsh_XvR.webp";
const LongHairFUTFUE = "/assets/Long%20Hair%20FUT%20FUE-BoqDIB-C.webp";
const EyebrowBeardMoustache = "/assets/Eyebrow%20Beard%20Moustache%20Transplants-CGDj9606.webp";
const Exosomes = "/assets/Exosomes-DYJ3XxZw.webp";
const HairDerivedStemCells = "/assets/Hair%20Derived%20Stem%20Cells-D33W18FC.webp";
const RegeneraActiva = "/assets/Regenera%20Activa-vRfbwqrx.webp";
const HairDensityImg = "/assets/Hair%20Density-P1Xr0z1Z.webp";
const RegenerativeTreatmentsImg = "/assets/Regenerative%20Treatments-CLRD31cF.webp";
const RepairTransplantImg = "/assets/Repair%20of%20Older%20Hair%20Transplant-CZFukKuB.webp";
const ZaeemBefore = "/assets/1-ycPqmqgt.webp";
const ZaeemAfter = "/assets/2-By1tDx6f.webp";
const MasabBefore = "/assets/Masab%20Anwar%20FUE%20Before--KEnZuN_.webp";
const MasabAfter = "/assets/Masab%20Anwar%20FUE%20After-Du0q21Xe.webp";
const RashidBefore = "/assets/Rashid%20Janjua%20FUE%20Before-d2aL_m2F.webp";
const RashidAfter = "/assets/Rashid%20Janjua%20FUE%20After-DOvng9kZ.webp";
const ZainulAbdinBefore = "/assets/Zain%20ul%20Abdin%20FUE%20Before-DUEqlbaD.webp";
const ZainulAbdinAfter = "/assets/Zain%20ul%20Abdin%20FUE%20After-GSqewGBA.webp";
const SaadBefore = "/assets/Muhammad%20Saad%20Before-BTpARwks.webp";
const SaadAfter = "/assets/Muhammad%20Saad%20After-CDcznntZ.webp";
const NaveedBefore = "/assets/Naveed%20Malik%20Before-BjjgeSFy.webp";
const NaveedAfter = "/assets/Naveed%20Malik%20After-CNEISex7.webp";
const SufianNaeemBefore = "/assets/Sufian%20Naeem%20FUT%20Before-Gobdmw5Q.webp";
const SufianNaeemAfter = "/assets/Sufian%20Naeem%20FUT%20After-afWrJt12.webp";
const ChWajahatBefore$1 = "/assets/Ch%20Wajahat%20FUE%20After-D8Qie_Ia.webp";
const ChWajahatAfter$1 = "/assets/Ch%20Wajahat%20FUE%20Before-Bx_6cygZ.webp";
const ZeeshanBefore = "/assets/Zeeshan_Irfan_Before-COcFF3tK.webp";
const ZeeshanAfter = "/assets/Zeeshan_Irfan_After-CcOia9d3.webp";
const AyazBefore = "/assets/Ayaz%20Laghari%20FUTFUE%20Before-CdV_vVQF.webp";
const AyazAfter = "/assets/Ayaz%20Laghari%20FUTFUE%20After-CpyZvD72.webp";
const newpat7bef = "/assets/newpat7bef-BfyTFiZv.webp";
const newpat7aft = "/assets/newpat7aft-Ig5kN9qi.webp";
const newpat1bef = "/assets/newpat1bef-Bpl8uVGK.webp";
const newpat1aft = "/assets/newpat1aft-CWsOGDtP.webp";
const newpat4aft = "/assets/newpat4aft-BTBuBJm6.webp";
const newpat4bef = "/assets/newpat4bef-CXDdoy3P.webp";
const RanaBefore = "/assets/RanaNaveedBefore-BWHa9tLR.webp";
const RanaAfter = "/assets/RanaNaveedAfter-BoorQnfz.webp";
const newpat3bef = "/assets/newpat3bef-SgLEGVOS.webp";
const newpat3aft = "/assets/newpat3aft-CXMYbXLN.webp";
const newpat6bef$1 = "/assets/newpat6bef-D4k20Qyq.webp";
const newpat6aft$1 = "/assets/newpat6aft-C_yk-HY6.webp";
const CLINICAL_RESULTS_CASES = [
  // ================= FUE (Exact Gallery Tag: FUE) =================
  {
    id: "zaeem-ahmed",
    patientName: "Zaeem Ahmed",
    title: "Frontal, Temporal & Crown FUE Restoration",
    procedureTag: "FUE",
    graftCount: "2,798 Grafts",
    summary: "2,798-graft FUE restoration designed to rebuild a natural frontal hairline and add uniform crown coverage.",
    before: ZaeemBefore,
    after: ZaeemAfter,
    detailLink: "/patient-details/zaeem-ahmed",
    serviceIds: ["follicular-unit-extraction"]
  },
  {
    id: "masab-anwar",
    patientName: "Masab Anwar",
    title: "Full Scalp Front FUE Restoration",
    procedureTag: "FUE",
    graftCount: "3,188 Grafts",
    summary: "3,188 grafts placed in a single FUE session covering frontal third, midscalp, and crown density.",
    before: MasabBefore,
    after: MasabAfter,
    detailLink: "/patient-details/masab-anwar",
    serviceIds: ["follicular-unit-extraction"]
  },
  {
    id: "rashid-janjua",
    patientName: "Rashid Janjua",
    title: "Frontal & Midscalp FUE Density",
    procedureTag: "FUE",
    graftCount: "3,055 Grafts",
    summary: "3,055-graft FUE procedure tailored for frontal definition and strong midscalp density.",
    before: RashidBefore,
    after: RashidAfter,
    detailLink: "/patient-details/rashid-janjua",
    serviceIds: ["follicular-unit-extraction"]
  },
  {
    id: "zain-ul-abdin",
    patientName: "Zain ul Abdin",
    title: "Natural Hairline Lowering & Density (FUE)",
    procedureTag: "FUE",
    graftCount: "FUE Session",
    summary: "Targeted FUE hairline restoration achieving natural framing and feather-soft frontal transition.",
    before: ZainulAbdinBefore,
    after: ZainulAbdinAfter,
    detailLink: "/patient-details/zain-ul-abdin",
    serviceIds: ["follicular-unit-extraction"]
  },
  {
    id: "zubair",
    patientName: "Zubair",
    title: "Crown & Frontal Density FUE Case",
    procedureTag: "FUE",
    graftCount: "FUE Case",
    summary: "High-survival FUE implantation for balanced frontal hairline and vertex thickening.",
    before: newpat1bef,
    after: newpat1aft,
    detailLink: "/patient-details/newpat-1",
    serviceIds: ["follicular-unit-extraction"]
  },
  {
    id: "newpat-3",
    patientName: "Tariq Mehmood",
    title: "Frontal & Midscalp FUE Density Case",
    procedureTag: "FUE",
    graftCount: "Single-Session FUE",
    summary: "Single-session FUE hair restoration demonstrating natural frontal hairline reconstruction and midscalp coverage.",
    before: newpat3bef,
    after: newpat3aft,
    detailLink: "/patient-details/newpat-3",
    serviceIds: ["follicular-unit-extraction"]
  },
  {
    id: "shahid",
    patientName: "Shahid",
    title: "Comprehensive Hairline & Top Coverage (FUE)",
    procedureTag: "FUE",
    graftCount: "FUE Case",
    summary: "Precision FUE transplantation restoring scalp coverage with natural directional angles.",
    before: newpat4aft,
    after: newpat4bef,
    detailLink: "/patient-details/newpat-4",
    serviceIds: ["follicular-unit-extraction"]
  },
  {
    id: "newpat-6",
    patientName: "Kamran Siddiqui",
    title: "Hairline & Vertex FUE Transformation",
    procedureTag: "FUE",
    graftCount: "Targeted FUE Session",
    summary: "Minimally invasive FUE graft implantation focused on natural feathering along the frontal hairline.",
    before: newpat6bef$1,
    after: newpat6aft$1,
    detailLink: "/patient-details/newpat-6",
    serviceIds: ["follicular-unit-extraction"]
  },
  // ================= FUT (Exact Gallery Tag: FUT) =================
  {
    id: "wajahat-ch",
    patientName: "Ch. Wajahat",
    title: "Tempro-Frontal Restoration",
    procedureTag: "FUT",
    graftCount: "3,571 Grafts",
    summary: "3,571-graft surgical restoration refining the frontotemporal angle and lowering a high hairline.",
    before: ChWajahatBefore$1,
    after: ChWajahatAfter$1,
    detailLink: "/patient-details/wajahat-ch",
    serviceIds: ["linear-strip-excision-fut"]
  },
  {
    id: "abdullah",
    patientName: "Abdullah",
    title: "FUT Full-Zone Density Restoration",
    procedureTag: "FUT",
    graftCount: "FUT Case",
    summary: "Linear Strip (FUT) harvesting with trichophytic closure and multi-angle hairline design.",
    before: newpat7bef,
    after: newpat7aft,
    detailLink: "/patient-details/abdullah",
    serviceIds: ["linear-strip-excision-fut"]
  },
  {
    id: "zeeshan-irfan-fut",
    patientName: "Zeeshan Irfan",
    title: "Linear Strip Excision (FUT) Transformation",
    procedureTag: "FUT",
    graftCount: "High-Yield FUT",
    summary: "High-density Linear Strip (FUT) hair restoration yielding maximal follicular survival across thin zones.",
    before: ZeeshanBefore,
    after: ZeeshanAfter,
    detailLink: "/patient-details/zeeshan-irfan-fut",
    serviceIds: ["linear-strip-excision-fut"]
  },
  // ================= HYBRID / COMBO (Exact Gallery Tag: Combo(FUE+FUT)) =================
  {
    id: "muhammad-saad",
    patientName: "Dr. M. Saad",
    title: "Hybrid FUT + FUE Giga-Session",
    procedureTag: "Hybrid (FUT + FUE)",
    graftCount: "4,507 Grafts",
    summary: "4,507-graft hybrid restoration combining FUT (3,264) and FUE (1,243) for full scalp coverage.",
    before: SaadBefore,
    after: SaadAfter,
    detailLink: "/patient-details/muhammad-saad",
    serviceIds: ["hybrid-combo-fut-fue"]
  },
  {
    id: "naveed-malik",
    patientName: "Naveed Malik",
    title: "FUT + FUE (Hybrid) Hair Transplant",
    procedureTag: "Hybrid (FUT + FUE)",
    graftCount: "2,000+ Grafts",
    summary: "Strategic follicular transplantation creating strong temporal balance and dense frontal framing.",
    before: NaveedBefore,
    after: NaveedAfter,
    detailLink: "/patient-details/patient-4",
    serviceIds: ["hybrid-combo-fut-fue"]
  },
  {
    id: "sufian-naeem",
    patientName: "Sufian Naeem",
    title: "FUT + FUE Combined Density Case",
    procedureTag: "Hybrid (FUT + FUE)",
    graftCount: "Combo Session",
    summary: "Microscopic FUT + FUE transplantation restoring frontal hairline and crown fullness.",
    before: SufianNaeemBefore,
    after: SufianNaeemAfter,
    detailLink: "/patient-details/sufian-naeem",
    serviceIds: ["hybrid-combo-fut-fue"]
  },
  {
    id: "ayaz-laghari",
    patientName: "Ayaz Laghari",
    title: "Hybrid FUT + FUE Donor Optimization",
    procedureTag: "Hybrid (FUT + FUE)",
    graftCount: "FUT + FUE Combo",
    summary: "Combined FUT and FUE surgical plan delivering dense frontal framing and crown coverage.",
    before: AyazBefore,
    after: AyazAfter,
    detailLink: "/patient-details/ayaz-laghari",
    serviceIds: ["hybrid-combo-fut-fue"]
  },
  // ================= UNVERIFIED IN GALLERY (Kept unlinked for Services) =================
  {
    id: "rana-naveed",
    patientName: "Ex Cricketer Rana Naveed",
    title: "Complete Hairline & Scalp Support Case",
    procedureTag: "FUE + Regenerative",
    graftCount: "Full Case",
    summary: "Surgical follicular restoration supported with regenerative growth-factor protocols for density.",
    before: RanaBefore,
    after: RanaAfter,
    detailLink: "/patient-details/rana-naveed",
    serviceIds: []
  }
];
const servicesData = [
  // ================= SURGICAL FUT / FUE CORE =================
  {
    id: "linear-strip-excision-fut",
    shortLabel: "FUT",
    category: "FUT & FUE Core",
    title: "Linear Strip Excision (FUT)",
    searchTags: ["fut", "futa", "linear strip", "strip", "follicular unit transplantation", "high grafts"],
    description: "A surgical hair transplant technique that uses a donor strip to provide a high number of follicular grafts.",
    fullDetails: "Linear Strip Excision, commonly known as FUT (Follicular Unit Transplantation), is a surgical hair restoration technique in which a thin strip of scalp is carefully removed from the donor area, usually from the back or sides of the head. The strip is then microscopically divided into individual follicular units, which are carefully transplanted into areas affected by hair loss while preserving surrounding donor density.",
    image: LinearStripExcision,
    galleryImages: [LinearStripExcision, LongHairFUTFUE],
    highlights: [
      { label: "Harvesting Method", value: "Microscopic donor strip dissection" },
      { label: "Graft Yield", value: "Maximum single-session graft volume" },
      { label: "Ideal For", value: "Advanced baldness & high-density coverage" }
    ]
  },
  {
    id: "follicular-unit-extraction",
    shortLabel: "FUE",
    category: "FUT & FUE Core",
    title: "Follicular Unit Extraction (FUE)",
    searchTags: ["fue", "follicular unit extraction", "scarless", "micro punch", "hair transplant"],
    description: "A minimally invasive technique that extracts individual follicles for natural-looking hair restoration.",
    fullDetails: "Follicular Unit Extraction (FUE) is an advanced hair transplant technique in which individual follicular units are extracted directly from the donor area using specialized micro-punch instruments. The harvested follicles are then prepared under stereomicroscopes and implanted into areas experiencing thinning or baldness with rapid healing and no linear scar.",
    image: FUE,
    galleryImages: [FUE, HairDensityImg],
    highlights: [
      { label: "Harvesting Method", value: "Individual micro-punch extraction" },
      { label: "Donor Healing", value: "No linear scar, short recovery window" },
      { label: "Ideal For", value: "Short hairstyles & natural hairline framing" }
    ]
  },
  {
    id: "hybrid-combo-fut-fue",
    shortLabel: "Hybrid (FUT + FUE)",
    category: "FUT & FUE Core",
    title: "Hybrid / Combo (FUT + FUE)",
    searchTags: ["hybrid", "combo", "fut + fue", "futa fue", "giga session", "4000 grafts", "full scalp"],
    description: "Combines FUT and FUE techniques to maximize graft availability and improve hair coverage.",
    fullDetails: "The Hybrid or Combo technique combines Follicular Unit Transplantation (FUT) with Follicular Unit Extraction (FUE) in a coordinated surgical plan. By using both harvesting methods in tandem, the safe donor zone is utilized efficiently to achieve 4,000+ grafts in a single stage without over-thinning the donor scalp.",
    image: Hybird,
    galleryImages: [Hybird, LongHairFUTFUE],
    highlights: [
      { label: "Harvesting Method", value: "Combined FUT strip + FUE micro-punch" },
      { label: "Graft Yield", value: "4,000+ grafts for extensive coverage" },
      { label: "Ideal For", value: "Norwood V–VII full scalp restoration" }
    ]
  },
  // ================= SPECIALIZED TRANSPLANTS =================
  {
    id: "body-hair-fue",
    shortLabel: "Body Hair FUE",
    category: "Specialized Transplants",
    title: "Body Hair FUE",
    searchTags: ["body hair", "bht", "fue", "beard donor", "chest hair"],
    description: "A specialized FUE technique using suitable body hair as a donor source when appropriate.",
    fullDetails: "Body Hair FUE involves extracting suitable hair follicles from extra-scalp areas such as the beard or chest when traditional scalp donor supply is limited. Follicular units are carefully matched for caliber and growth cycle and blended with scalp grafts for cohesive coverage.",
    image: LongHairFUE,
    galleryImages: [LongHairFUE, FUE],
    highlights: [
      { label: "Donor Source", value: "Beard or chest follicles (FUE)" },
      { label: "Use Case", value: "Depleted scalp donor augmentation" },
      { label: "Ideal For", value: "Crown filling & repair density boost" }
    ]
  },
  {
    id: "long-hair-fue",
    shortLabel: "Long Hair FUE",
    category: "Specialized Transplants",
    title: "Long Hair FUE",
    searchTags: ["long hair", "unshaven", "fue", "no shave"],
    description: "An advanced FUE technique that preserves longer hair during the transplant procedure.",
    fullDetails: "Long Hair FUE is an advanced variation of Follicular Unit Extraction in which grafts are harvested and transplanted while retaining visible hair length. This provides immediate preview of curl, angle, and hairline architecture while keeping downtime discreet.",
    image: LongHairFUE,
    galleryImages: [LongHairFUE, HairDensityImg],
    highlights: [
      { label: "Shaving Needed", value: "Minimal / unshaven discreet option" },
      { label: "Visual Preview", value: "Immediate hairline direction assessment" },
      { label: "Ideal For", value: "Professionals & public-facing patients" }
    ]
  },
  {
    id: "corrective-hair-transplant",
    shortLabel: "Corrective Transplant",
    category: "Specialized Transplants",
    title: "Corrective Hair Transplant",
    searchTags: ["corrective", "repair", "revision", "pluggy", "scar repair", "old transplant"],
    description: "Specialized hair restoration designed to improve unsatisfactory results from previous procedures.",
    fullDetails: "Corrective Hair Transplant procedures are designed for patients who have undergone previous hair restoration surgery elsewhere and seek natural refinement. Treatment may involve camouflaging pluggy hairlines, redistributing misplaced grafts, softening scars, and rebuilding harmonious density.",
    image: CorrectiveHairTransplant,
    galleryImages: [CorrectiveHairTransplant, RepairTransplantImg],
    highlights: [
      { label: "Scope", value: "Hairline redesign & scar camouflage" },
      { label: "Technique", value: "Custom FUE, FUT, or graft excision" },
      { label: "Ideal For", value: "Fixing unnatural or low-density prior surgeries" }
    ]
  },
  {
    id: "eyebrow-beard-moustache-transplants",
    shortLabel: "Eyebrow & Beard",
    category: "Specialized Transplants",
    title: "Eyebrow, Beard, Moustache Transplants",
    searchTags: ["eyebrow", "beard", "moustache", "facial hair", "fue"],
    description: "Specialized follicular transplantation to restore or enhance eyebrows, beards, and moustaches.",
    fullDetails: "Eyebrow, Beard, and Moustache Transplants implant carefully selected single-hair and fine-caliber follicular units at ultra-acute exit angles to restore patchy or absent facial hair with natural symmetry and permanent growth.",
    image: EyebrowBeardMoustache,
    galleryImages: [EyebrowBeardMoustache, FUE],
    highlights: [
      { label: "Graft Selection", value: "Single-hair & fine-caliber units" },
      { label: "Design Precision", value: "Acute facial exit angle control" },
      { label: "Ideal For", value: "Patchy beard, moustache, or sparse brows" }
    ]
  },
  // ================= REGENERATIVE TREATMENTS =================
  {
    id: "prp-prf",
    shortLabel: "PRP / PRF",
    category: "Regenerative Treatments",
    title: "PRP / PRF",
    searchTags: ["prp", "prf", "platelet", "non surgical", "hair fall", "regenerative"],
    description: "Regenerative treatments using components of the patient's own blood to support healthier hair growth.",
    fullDetails: "PRP (Platelet-Rich Plasma) and PRF (Platelet-Rich Fibrin) concentrate growth factors from the patient's own blood to nourish weakened follicles, reduce shedding, and accelerate post-transplant graft recovery.",
    image: PRPPRF,
    galleryImages: [PRPPRF, RegenerativeTreatmentsImg],
    highlights: [
      { label: "Origin", value: "100% autologous platelet growth factors" },
      { label: "Downtime", value: "Walk-in, walk-out 45-minute session" },
      { label: "Ideal For", value: "Early thinning & post-FUT/FUE support" }
    ]
  },
  {
    id: "exosomes",
    shortLabel: "Exosomes",
    category: "Regenerative Treatments",
    title: "Exosomes",
    searchTags: ["exosomes", "regenerative", "non surgical", "growth factor", "follicle"],
    description: "An emerging regenerative treatment being explored to support scalp health and hair follicle function.",
    fullDetails: "Exosome therapy introduces concentrated extracellular signaling vesicles designed to calm scalp micro-inflammation and encourage dormant hair follicles back toward the active anagen growth phase.",
    image: Exosomes,
    galleryImages: [Exosomes, RegenerativeTreatmentsImg],
    highlights: [
      { label: "Mechanism", value: "Cellular growth-signaling vesicles" },
      { label: "Procedure Type", value: "Minimally invasive scalp infusion" },
      { label: "Ideal For", value: "Diffuse thinning & density reinforcement" }
    ]
  },
  {
    id: "hair-derived-stem-cells",
    shortLabel: "Stem Cells",
    category: "Regenerative Treatments",
    title: "Hair Derived Stem Cells",
    searchTags: ["stem cells", "follicle stem", "regenerative", "hair growth"],
    description: "An advanced regenerative approach focused on supporting hair follicle activity and scalp regeneration.",
    fullDetails: "Hair-derived stem cell protocols isolate progenitor cells and signaling factors from healthy occipital scalp tissue to stimulate miniaturizing follicles and thicken existing hair shafts.",
    image: HairDerivedStemCells,
    galleryImages: [HairDerivedStemCells, RegenerativeTreatmentsImg],
    highlights: [
      { label: "Origin", value: "Occipital follicle progenitor suspension" },
      { label: "Action", value: "Supports scalp matrix & follicle vitality" },
      { label: "Ideal For", value: "Miniaturization reversal & adjunct care" }
    ]
  },
  {
    id: "regenera-activa",
    shortLabel: "Regenera Activa",
    category: "Regenerative Treatments",
    title: "Regenera Activa",
    searchTags: ["regenera", "activa", "micrografts", "amt", "regenerative"],
    description: "A regenerative hair treatment using autologous tissue-derived micrografts to support thinning hair.",
    fullDetails: "Regenera Activa utilizes autologous micro-grafting technology, processing tiny scalp punch samples from the hormone-resistant donor zone into a regenerative suspension applied across thinning scalp zones.",
    image: RegeneraActiva,
    galleryImages: [RegeneraActiva, HairDensityImg],
    highlights: [
      { label: "Protocol", value: "Single-session autologous micrografting" },
      { label: "Safety Profile", value: "Uses patient’s own donor tissue only" },
      { label: "Ideal For", value: "Male & female pattern thinning" }
    ]
  }
];
function getRelatedResultsForService(serviceId) {
  return CLINICAL_RESULTS_CASES.filter((item) => item.serviceIds.includes(serviceId));
}
const MenuOverlay = lazy(() => import("./assets/MenuOverlay-DJ6H-8vC.js"));
const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/doctors", label: "Doctors" },
  { to: "/services", label: "Services", hasDropdown: true },
  { to: "/fellowship", label: "Fellowship" },
  { to: "/gallery", label: "Gallery" },
  { to: "/videos", label: "Videos" },
  { to: "/blog", label: "Blog" },
  { to: "/location", label: "Location" },
  { to: "/contact", label: "Contact" }
];
const THEME_OPTIONS = [
  { id: "light", label: "Light theme", Icon: Sun },
  { id: "dark", label: "Aesthetic dark theme", Icon: Moon },
  { id: "champagne", label: "Warm silk theme", Icon: Sparkles }
];
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();
  const { theme, setTheme } = useTheme();
  const { isAdmin } = useAuth();
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const isAdminRoute = normalizedPath.startsWith("/admin");
  const toggleMenu = () => {
    setServicesDropdownOpen(false);
    setIsMenuOpen((prev) => !prev);
  };
  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setServicesDropdownOpen(false);
  };
  const handleServiceDropClick = () => {
    setIsMenuOpen(false);
    setServicesDropdownOpen(false);
  };
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesDropdownOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);
  const isNavActive = (itemTo) => {
    if (itemTo === "/") return normalizedPath === "/";
    if (itemTo === "/doctors") {
      return normalizedPath === "/doctors" || normalizedPath.startsWith("/doctor/");
    }
    if (itemTo === "/services") {
      return normalizedPath === "/services" || normalizedPath.startsWith("/service/");
    }
    if (itemTo === "/gallery") {
      return normalizedPath === "/gallery" || normalizedPath.startsWith("/patient-details");
    }
    if (itemTo === "/blog") {
      return normalizedPath === "/blog" || normalizedPath.startsWith("/blog/");
    }
    return normalizedPath === itemTo;
  };
  const renderThemeChips = () => /* @__PURE__ */ jsxDEV("div", { className: "header-theme-switcher", role: "group", "aria-label": "Select color theme", children: THEME_OPTIONS.map(({ id, label, Icon }) => {
    const active = theme === id;
    return /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `theme-chip-btn theme-${id} ${active ? "active" : ""}`,
        onClick: () => setTheme(id),
        "aria-label": label,
        "aria-pressed": active,
        title: label,
        children: /* @__PURE__ */ jsxDEV(Icon, { size: 14, strokeWidth: 2.15, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/Navbar.jsx",
          lineNumber: 118,
          columnNumber: 13
        }, void 0)
      },
      id,
      false,
      {
        fileName: "/app/applet/src/components/Navbar.jsx",
        lineNumber: 109,
        columnNumber: 11
      },
      void 0
    );
  }) }, void 0, false, {
    fileName: "/app/applet/src/components/Navbar.jsx",
    lineNumber: 105,
    columnNumber: 5
  }, void 0);
  const coreSurgicalServices = servicesData.slice(0, 3);
  const additionalServices = servicesData.slice(3);
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("header", { className: `navbar ${scrolled ? "scrolled" : ""}`, children: [
      /* @__PURE__ */ jsxDEV(
        Link,
        {
          to: "/",
          className: "logo-container",
          onClick: handleLinkClick,
          children: /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: logo,
              alt: "HTI Logo",
              width: 223,
              height: 62,
              className: "nav-logo-img"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/Navbar.jsx",
              lineNumber: 137,
              columnNumber: 11
            },
            void 0
          )
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/Navbar.jsx",
          lineNumber: 132,
          columnNumber: 9
        },
        void 0
      ),
      /* @__PURE__ */ jsxDEV("nav", { className: "nav-pill-tray", "aria-label": "Primary navigation", children: /* @__PURE__ */ jsxDEV("ul", { className: "nav-links", children: NAV_ITEMS.map((item) => {
        const active = isNavActive(item.to);
        if (item.hasDropdown) {
          return /* @__PURE__ */ jsxDEV(
            "li",
            {
              ref: dropdownRef,
              className: `nav-services-dropdown-wrap ${servicesDropdownOpen ? "open" : ""}`,
              onMouseEnter: () => setServicesDropdownOpen(true),
              onMouseLeave: () => setServicesDropdownOpen(false),
              children: [
                /* @__PURE__ */ jsxDEV("div", { className: `nav-services-trigger-group ${active ? "active" : ""}`, children: [
                  /* @__PURE__ */ jsxDEV(
                    Link,
                    {
                      to: "/services",
                      onClick: handleLinkClick,
                      className: `nav-pill-link ${active ? "active" : ""}`,
                      "aria-current": active ? "page" : void 0,
                      children: item.label
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/Navbar.jsx",
                      lineNumber: 162,
                      columnNumber: 23
                    },
                    void 0
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      type: "button",
                      className: "nav-dropdown-caret-btn",
                      "aria-expanded": servicesDropdownOpen,
                      "aria-label": "Select FUT, FUE, or hair restoration service",
                      onClick: () => setServicesDropdownOpen((prev) => !prev),
                      children: /* @__PURE__ */ jsxDEV(ChevronDown, { size: 14, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
                        fileName: "/app/applet/src/components/Navbar.jsx",
                        lineNumber: 177,
                        columnNumber: 25
                      }, void 0)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/Navbar.jsx",
                      lineNumber: 170,
                      columnNumber: 23
                    },
                    void 0
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/Navbar.jsx",
                  lineNumber: 161,
                  columnNumber: 21
                }, void 0),
                servicesDropdownOpen && /* @__PURE__ */ jsxDEV("div", { className: "nav-services-dropdown", role: "menu", "aria-label": "Hair restoration services", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "nav-dropdown-header-row", children: /* @__PURE__ */ jsxDEV(
                    Link,
                    {
                      to: "/services",
                      onClick: handleLinkClick,
                      className: "nav-dropdown-hub-link",
                      role: "menuitem",
                      children: [
                        /* @__PURE__ */ jsxDEV("span", { children: "All FUT / FUE Services & Search" }, void 0, false, {
                          fileName: "/app/applet/src/components/Navbar.jsx",
                          lineNumber: 190,
                          columnNumber: 29
                        }, void 0),
                        /* @__PURE__ */ jsxDEV(ChevronRight, { size: 15, "aria-hidden": "true" }, void 0, false, {
                          fileName: "/app/applet/src/components/Navbar.jsx",
                          lineNumber: 191,
                          columnNumber: 29
                        }, void 0)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/Navbar.jsx",
                      lineNumber: 184,
                      columnNumber: 27
                    },
                    void 0
                  ) }, void 0, false, {
                    fileName: "/app/applet/src/components/Navbar.jsx",
                    lineNumber: 183,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "nav-dropdown-section-label", children: "FUT & FUE Core" }, void 0, false, {
                    fileName: "/app/applet/src/components/Navbar.jsx",
                    lineNumber: 195,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("ul", { className: "nav-dropdown-list primary", children: coreSurgicalServices.map((s) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(
                    Link,
                    {
                      to: `/services#${s.id}`,
                      onClick: handleServiceDropClick,
                      className: "nav-dropdown-item",
                      role: "menuitem",
                      children: [
                        /* @__PURE__ */ jsxDEV("span", { className: "nav-drop-code", children: s.shortLabel }, void 0, false, {
                          fileName: "/app/applet/src/components/Navbar.jsx",
                          lineNumber: 205,
                          columnNumber: 33
                        }, void 0),
                        /* @__PURE__ */ jsxDEV("span", { className: "nav-drop-title", children: s.title }, void 0, false, {
                          fileName: "/app/applet/src/components/Navbar.jsx",
                          lineNumber: 206,
                          columnNumber: 33
                        }, void 0)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/Navbar.jsx",
                      lineNumber: 199,
                      columnNumber: 31
                    },
                    void 0
                  ) }, s.id, false, {
                    fileName: "/app/applet/src/components/Navbar.jsx",
                    lineNumber: 198,
                    columnNumber: 29
                  }, void 0)) }, void 0, false, {
                    fileName: "/app/applet/src/components/Navbar.jsx",
                    lineNumber: 196,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("div", { className: "nav-dropdown-section-label", children: "Specialized & Regenerative" }, void 0, false, {
                    fileName: "/app/applet/src/components/Navbar.jsx",
                    lineNumber: 212,
                    columnNumber: 25
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("ul", { className: "nav-dropdown-list secondary", children: additionalServices.map((s) => /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(
                    Link,
                    {
                      to: `/services#${s.id}`,
                      onClick: handleServiceDropClick,
                      className: "nav-dropdown-item compact",
                      role: "menuitem",
                      children: /* @__PURE__ */ jsxDEV("span", { children: s.title }, void 0, false, {
                        fileName: "/app/applet/src/components/Navbar.jsx",
                        lineNumber: 222,
                        columnNumber: 33
                      }, void 0)
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/Navbar.jsx",
                      lineNumber: 216,
                      columnNumber: 31
                    },
                    void 0
                  ) }, s.id, false, {
                    fileName: "/app/applet/src/components/Navbar.jsx",
                    lineNumber: 215,
                    columnNumber: 29
                  }, void 0)) }, void 0, false, {
                    fileName: "/app/applet/src/components/Navbar.jsx",
                    lineNumber: 213,
                    columnNumber: 25
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/Navbar.jsx",
                  lineNumber: 182,
                  columnNumber: 23
                }, void 0)
              ]
            },
            item.to,
            true,
            {
              fileName: "/app/applet/src/components/Navbar.jsx",
              lineNumber: 154,
              columnNumber: 19
            },
            void 0
          );
        }
        return /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: item.to,
            onClick: handleLinkClick,
            className: `nav-pill-link ${active ? "active" : ""}`,
            "aria-current": active ? "page" : void 0,
            children: item.label
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/Navbar.jsx",
            lineNumber: 235,
            columnNumber: 19
          },
          void 0
        ) }, item.to, false, {
          fileName: "/app/applet/src/components/Navbar.jsx",
          lineNumber: 234,
          columnNumber: 17
        }, void 0);
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/Navbar.jsx",
        lineNumber: 148,
        columnNumber: 11
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/Navbar.jsx",
        lineNumber: 147,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "nav-right-actions", children: [
        renderThemeChips(),
        /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: "/contact",
            onClick: () => {
              if (typeof window !== "undefined" && typeof window.gtag === "function") {
                window.gtag("event", "get_consultation_click", {
                  link_location: "navbar",
                  destination_path: "/contact",
                  source_page: normalizedPath
                });
              }
              handleLinkClick();
            },
            className: "lets-talk-btn",
            "aria-label": "Open consultation request form",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Get Consultation" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 268,
                columnNumber: 13
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowUpRight, { size: 15, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 269,
                columnNumber: 13
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Navbar.jsx",
            lineNumber: 253,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: `menu-btn ${isMenuOpen ? "active" : ""}`,
            onClick: toggleMenu,
            "aria-expanded": isMenuOpen,
            "aria-label": "Toggle navigation menu",
            children: [
              isMenuOpen ? /* @__PURE__ */ jsxDEV(X, { size: 17, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 280,
                columnNumber: 15
              }, void 0) : /* @__PURE__ */ jsxDEV(Menu, { size: 17, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 282,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { children: isMenuOpen ? "CLOSE" : "MENU" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 284,
                columnNumber: 13
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Navbar.jsx",
            lineNumber: 272,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: "/admin/blog",
            onClick: handleLinkClick,
            className: `nav-admin-btn ${isAdmin ? "signed-in" : ""} ${isAdminRoute ? "active" : ""}`,
            "aria-label": isAdmin ? "Open Blog Admin Studio" : "Admin Login",
            title: isAdmin ? "Admin Blog Studio" : "Admin Login",
            children: [
              isAdmin ? /* @__PURE__ */ jsxDEV(ShieldCheck, { size: 16, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 295,
                columnNumber: 15
              }, void 0) : /* @__PURE__ */ jsxDEV(UserCog, { size: 16, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 297,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { className: "nav-admin-label", children: isAdmin ? "Admin" : "Login" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 299,
                columnNumber: 13
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Navbar.jsx",
            lineNumber: 287,
            columnNumber: 11
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Navbar.jsx",
        lineNumber: 250,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "mobile-nav-actions", children: [
        renderThemeChips(),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: `mobile-menu-btn ${isMenuOpen ? "active" : ""}`,
            onClick: toggleMenu,
            "aria-expanded": isMenuOpen,
            "aria-label": "Toggle menu",
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: isMenuOpen ? "CLOSE" : "MENU" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 314,
                columnNumber: 13
              }, void 0),
              isMenuOpen ? /* @__PURE__ */ jsxDEV(X, { size: 17, strokeWidth: 2.3, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 316,
                columnNumber: 15
              }, void 0) : /* @__PURE__ */ jsxDEV(Menu, { size: 17, strokeWidth: 2.3, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.jsx",
                lineNumber: 318,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Navbar.jsx",
            lineNumber: 307,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: "/admin/blog",
            onClick: handleLinkClick,
            className: `mobile-admin-btn ${isAdmin ? "signed-in" : ""} ${isAdminRoute ? "active" : ""}`,
            "aria-label": isAdmin ? "Open Blog Admin Studio" : "Admin Login",
            title: isAdmin ? "Admin Blog Studio" : "Admin Login",
            children: isAdmin ? /* @__PURE__ */ jsxDEV(ShieldCheck, { size: 15, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.jsx",
              lineNumber: 330,
              columnNumber: 15
            }, void 0) : /* @__PURE__ */ jsxDEV(UserCog, { size: 15, strokeWidth: 2.2, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.jsx",
              lineNumber: 332,
              columnNumber: 15
            }, void 0)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/Navbar.jsx",
            lineNumber: 322,
            columnNumber: 11
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Navbar.jsx",
        lineNumber: 304,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Navbar.jsx",
      lineNumber: 130,
      columnNumber: 7
    }, void 0),
    isMenuOpen && /* @__PURE__ */ jsxDEV(Suspense, { fallback: null, children: /* @__PURE__ */ jsxDEV(
      MenuOverlay,
      {
        isOpen: isMenuOpen,
        onClose: handleLinkClick,
        onServiceJump: handleServiceDropClick
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/Navbar.jsx",
        lineNumber: 340,
        columnNumber: 11
      },
      void 0
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/Navbar.jsx",
      lineNumber: 339,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Navbar.jsx",
    lineNumber: 129,
    columnNumber: 5
  }, void 0);
};
const PageBackBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const normalized = pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  if (normalized === "/") {
    return null;
  }
  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };
  return /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: `page-back-btn ${scrolled ? "scrolled" : ""}`,
      onClick: handleBack,
      "aria-label": "Go back",
      title: "Go back",
      children: [
        /* @__PURE__ */ jsxDEV(ArrowLeft, { size: 12, strokeWidth: 2.4, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/PageBackBar.jsx",
          lineNumber: 41,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Back" }, void 0, false, {
          fileName: "/app/applet/src/components/PageBackBar.jsx",
          lineNumber: 42,
          columnNumber: 7
        }, void 0)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/PageBackBar.jsx",
      lineNumber: 34,
      columnNumber: 5
    },
    void 0
  );
};
const HeroDr480 = "/assets/Hero-DrHumayun-480-BiimcyrG.webp";
const HeroDr800 = "/assets/Hero-DrHumayun-800-DhC-tHTt.webp";
const HeroBg = "/assets/Hero-Pic-960-DfVmNgre.webp";
const Hero = () => {
  return /* @__PURE__ */ jsxDEV(
    "section",
    {
      className: "hero-section",
      style: {
        backgroundImage: `linear-gradient(to right, rgba(22, 24, 29, 0.96) 0%, rgba(24, 26, 31, 0.82) 52%, rgba(24, 26, 31, 0.42) 100%), url(${HeroBg})`
      },
      children: [
        /* @__PURE__ */ jsxDEV("link", { rel: "preload", as: "image", href: HeroBg }, void 0, false, {
          fileName: "/app/applet/src/components/Hero.jsx",
          lineNumber: 17,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "hero-containers", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "hero-container-card hero-writing-container", children: /* @__PURE__ */ jsxDEV("div", { className: "hero-text", children: [
            /* @__PURE__ */ jsxDEV("h4", { children: "HAIR TRANSPLANT INSTITUTE ISLAMABAD" }, void 0, false, {
              fileName: "/app/applet/src/components/Hero.jsx",
              lineNumber: 22,
              columnNumber: 13
            }, void 0),
            /* @__PURE__ */ jsxDEV("h1", { children: [
              "A World Leader in",
              /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
                fileName: "/app/applet/src/components/Hero.jsx",
                lineNumber: 25,
                columnNumber: 15
              }, void 0),
              "Hair Restoration"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Hero.jsx",
              lineNumber: 23,
              columnNumber: 13
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "features-row", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "feature", children: /* @__PURE__ */ jsxDEV("span", { children: [
                "Transplants by ",
                /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
                  fileName: "/app/applet/src/components/Hero.jsx",
                  lineNumber: 32,
                  columnNumber: 34
                }, void 0),
                "Surgeons - Not Techs"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/Hero.jsx",
                lineNumber: 31,
                columnNumber: 17
              }, void 0) }, void 0, false, {
                fileName: "/app/applet/src/components/Hero.jsx",
                lineNumber: 30,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "feature border-left", children: /* @__PURE__ */ jsxDEV("span", { children: [
                "25+ Years ",
                /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
                  fileName: "/app/applet/src/components/Hero.jsx",
                  lineNumber: 38,
                  columnNumber: 29
                }, void 0),
                "Of Experience"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/Hero.jsx",
                lineNumber: 37,
                columnNumber: 17
              }, void 0) }, void 0, false, {
                fileName: "/app/applet/src/components/Hero.jsx",
                lineNumber: 36,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "feature border-left", children: /* @__PURE__ */ jsxDEV("span", { children: [
                "Board-Certified ",
                /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
                  fileName: "/app/applet/src/components/Hero.jsx",
                  lineNumber: 44,
                  columnNumber: 35
                }, void 0),
                "Plastic Surgeons"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/Hero.jsx",
                lineNumber: 43,
                columnNumber: 17
              }, void 0) }, void 0, false, {
                fileName: "/app/applet/src/components/Hero.jsx",
                lineNumber: 42,
                columnNumber: 15
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Hero.jsx",
              lineNumber: 29,
              columnNumber: 13
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "hero-buttons", children: [
              /* @__PURE__ */ jsxDEV(
                Link,
                {
                  to: "/contact",
                  className: "btn-teal btn-call",
                  onClick: () => window.scrollTo(0, 0),
                  children: [
                    /* @__PURE__ */ jsxDEV(
                      "svg",
                      {
                        xmlns: "http://www.w3.org/2000/svg",
                        width: "22",
                        height: "22",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ jsxDEV("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }, void 0, false, {
                          fileName: "/app/applet/src/components/Hero.jsx",
                          lineNumber: 68,
                          columnNumber: 19
                        }, void 0)
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/Hero.jsx",
                        lineNumber: 56,
                        columnNumber: 17
                      },
                      void 0
                    ),
                    /* @__PURE__ */ jsxDEV("span", { children: "CALL HERE" }, void 0, false, {
                      fileName: "/app/applet/src/components/Hero.jsx",
                      lineNumber: 70,
                      columnNumber: 17
                    }, void 0)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/Hero.jsx",
                  lineNumber: 51,
                  columnNumber: 15
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV(
                "a",
                {
                  href: "https://ishrs.org/physicians/fellowship-training-programs/",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "hero-ishrs-sticker",
                  "aria-label": "Verify Dr. Humayun on the official ISHRS Fellowship Training Programs website",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "hero-ishrs-emblem", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(
                      "img",
                      {
                        src: "/assets/ishrs-emblem-sm.webp",
                        alt: "",
                        width: 44,
                        height: 44,
                        loading: "eager",
                        decoding: "async"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/Hero.jsx",
                        lineNumber: 81,
                        columnNumber: 19
                      },
                      void 0
                    ) }, void 0, false, {
                      fileName: "/app/applet/src/components/Hero.jsx",
                      lineNumber: 80,
                      columnNumber: 17
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { className: "hero-ishrs-text", children: [
                      "As one of only ",
                      /* @__PURE__ */ jsxDEV("strong", { children: "11 surgeons worldwide" }, void 0, false, {
                        fileName: "/app/applet/src/components/Hero.jsx",
                        lineNumber: 91,
                        columnNumber: 34
                      }, void 0),
                      " selected by the International Society of Hair Restoration Surgery (",
                      /* @__PURE__ */ jsxDEV("strong", { children: "ISHRS" }, void 0, false, {
                        fileName: "/app/applet/src/components/Hero.jsx",
                        lineNumber: 91,
                        columnNumber: 140
                      }, void 0),
                      ") as a fellowship supervisor and mentor"
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/Hero.jsx",
                      lineNumber: 90,
                      columnNumber: 17
                    }, void 0),
                    /* @__PURE__ */ jsxDEV("span", { className: "hero-ishrs-verify-btn", children: [
                      /* @__PURE__ */ jsxDEV("span", { children: "Verify" }, void 0, false, {
                        fileName: "/app/applet/src/components/Hero.jsx",
                        lineNumber: 94,
                        columnNumber: 19
                      }, void 0),
                      /* @__PURE__ */ jsxDEV(
                        "svg",
                        {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "11",
                          height: "11",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2.6",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          children: [
                            /* @__PURE__ */ jsxDEV("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }, void 0, false, {
                              fileName: "/app/applet/src/components/Hero.jsx",
                              lineNumber: 107,
                              columnNumber: 21
                            }, void 0),
                            /* @__PURE__ */ jsxDEV("polyline", { points: "15 3 21 3 21 9" }, void 0, false, {
                              fileName: "/app/applet/src/components/Hero.jsx",
                              lineNumber: 108,
                              columnNumber: 21
                            }, void 0),
                            /* @__PURE__ */ jsxDEV("line", { x1: "10", y1: "14", x2: "21", y2: "3" }, void 0, false, {
                              fileName: "/app/applet/src/components/Hero.jsx",
                              lineNumber: 109,
                              columnNumber: 21
                            }, void 0)
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "/app/applet/src/components/Hero.jsx",
                          lineNumber: 95,
                          columnNumber: 19
                        },
                        void 0
                      )
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/Hero.jsx",
                      lineNumber: 93,
                      columnNumber: 17
                    }, void 0)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/Hero.jsx",
                  lineNumber: 73,
                  columnNumber: 15
                },
                void 0
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Hero.jsx",
              lineNumber: 50,
              columnNumber: 13
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Hero.jsx",
            lineNumber: 21,
            columnNumber: 11
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/Hero.jsx",
            lineNumber: 20,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "hero-container-card hero-photo-container", children: /* @__PURE__ */ jsxDEV("div", { className: "hero-image", children: /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: HeroDr800,
              srcSet: `${HeroDr480} 480w, ${HeroDr800} 800w`,
              sizes: "(max-width: 600px) 320px, 480px",
              width: 480,
              height: 720,
              alt: "Dr. Humayun - Hair Restoration Expert",
              loading: "eager",
              decoding: "async",
              fetchPriority: "high"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/Hero.jsx",
              lineNumber: 120,
              columnNumber: 13
            },
            void 0
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/Hero.jsx",
            lineNumber: 119,
            columnNumber: 11
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/Hero.jsx",
            lineNumber: 118,
            columnNumber: 9
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Hero.jsx",
          lineNumber: 18,
          columnNumber: 7
        }, void 0)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/Hero.jsx",
      lineNumber: 11,
      columnNumber: 5
    },
    void 0
  );
};
const logo1 = "/assets/Awardlogo1-DpKarSZv.webp";
const logo2 = "data:image/webp;base64,UklGRrQMAABXRUJQVlA4IKgMAADwMgCdASqrAIwAPmEskkYkIqGhKlQKgIAMCWIA1MZGP08newf4rfkT39y+SP1Ifnr2AP1n8531ReYr9lf3G9670e/7T1AP7z1L3oS+Xb7O/lmXix+N6T325LvOK+or7H1zft/ezwAvV390/LngugBfm/9R/2v21fJJMmyAOB2oB/mz0Oc+r1D+0fwIfrb1ofRhOEh58dKlHf2hjbIee/3iKVKznteBb9njK9IiX4OlfBe/+s/6dTz3UWyWTod//rs2uH0dQVVkjjHTSwI74q6vl24I5AyAxnwy6Xxc4X0Pkpo/7IU5RASPfgqPXfTaroF3kLsXk1lgkWiNn8spBIwL/UTA06+3psTr3NegnC25XhjqiC6MldG+6w52lHZbYWbM9BNckFdAa8SRMwceZf4sX+rUCTKm29vNJHakv6rtqkkXjcoFOXW8KS6+5V4OhoIvqhJpvT7LxIh70IwLFksbVrWlfpy8KiGTWvkO0PR4Aj/Cu1UW3M9WmNqC1Q+N8XahP2i2NgnabTkdeQf1NeoB6mThQ5XcncwggQ/qlyCPAAD+/PQAFEM63CxdLqA9IGvrjuqNlgAB2Xwm6mJPFiHS0xivM4r7brHUnEe+gR22O/Ide5yABMBLVE7V64rgSv6TlB5YqWGBs4U7XD7+NnBwB0bUaEO5TBpX3SsqzcMWpcXxb3YnTZVBT9kb5hlEHB4oHAb5CwQEMaa6pDWkbGztWYUuMQCIMaetfu2KyFLrYEPH6SV+t/P5GsVnfq2Gv5b81WquRf6jsWIHv3entXD5/Utds01VnMwjhu2kQ0ucd79nWzPCbf5g6tdPFA+MPBZs6d4ESlp2SdPsk5ZzTI7HMgl3Yq5niw+cR+rzROSoGUIANHVgXzzy6kO1ptsdkWmIadQgECutI3l5zS+8YZzuQhd81vcgEumw8cKccPhVYduhRt1mciDMUiGfyVM7PqyMmASuqbYMz8xU//bYzyksTrZIFaR/dCvqXqhQLPSBbR3XtAmYkIGGEntdTTukG3+CJ4zrh8SwClIRJm0TmWv4RRv5yad2vpxWYD3J5EdBgtyDCfXpvGN22zmw8DKTLdig+HHnqxCIhsssPAixKesG74SpqLiRcj4bJFrucqc64GdM5v85tyzp8sWDQMjmn2FcSSUUAOahhzJvodxFBa3rqckf98HVbxbFC1NBzow9AD7fZSmadb2YzPkUVE9EdUF4XgdlqRnaZRACeLmYOp2HdCDOKhGb3lhYggnpSllFpsZp0DMh2Iobl+DZpk0sbjJy5n0zAz8ywf/LnT7KsmvALgeKDKRG+FJ/te2LNPif9NRIUEMNI8y6+Hh5BsDBJEVYoj3XFd79pklYbVhv4ET64/AgFjH5fEpmsNVf8k+Hhy/HnqTa3bnC5HV5J6iVnUy7nVd25MB9vx8J3k2KnUqju9nP1o3ujW7dnscXmaHGm2oyxmmHAQnFPpot57J0XxZFCKPXl+q5sv8Xp3FFopN3HY/wpGDxI2DQlpoBz72j5zR7mM70DX+TbS5BtSMUai4XYllgisl5G+5t4trmhQTKj7GUTNfllDrMiBkgU7Nh0jtw9j+dsevnz1x2UitaDyUnDTJIj4wzOumyM/3nohA7bbAjd7wp9WSPLFb+QvVml2UwX1U9qIe+JTg8xRX8jwPTOWJsZTESaGm1lo96To7VLAX4jE2TVI5hQ210klmx4ZOBR2zw+gYlsIn1OCBrEOP2UI2NEisjw0xGVfS3m0xmwDDkyW2Q+cfvypkCATDutA0UmTUJubdzBdvX0Bz0RsXCdwEcgO9XNv0Cjq2js/05MdkKHZTFfvQ14Sah+fFrXU2eAOxOJikVoazBfgv0AIGiJvoPDvzh6t0zZxuEIyc7ZzAuXpoigucrhowcLUfFTfl9idIDG2bCr2Ddiuoz5X3WCZZsqznsfBlQcoPzysw3zJum5FLuNLzFXQ3zZ3+kpOE5Tf1XwLPuFaMPWugKuGisDL4yZPgUAe9pC0WSEplxBVYut9+iepq/P0mEc5n/iyI/zvAXTGym8NpstOG8AG1fj+/9oCtMslPkH+bpCHliLLr/yA0Dr6nRxuCMxLOGHydodHP5H3aZ8tEQFg8jaKtbSVquYZb21cwK1b2OOb7yK97LxFrRAmP/8HNZ9jyR3y5KvBmvlgevNUlz/2zzfY6MCvMsTIt0xO2W9cCR4hwfHZ8JNAfDPG46j56RD0RxF8ioQb0OmM95CTf9jI8iY/PBeF80VkLOjzmy9pOd+5rAtyTMZ1Pxxit66pT0MqvRBq8+gxmdAh0aZ5GKBffTgK+uDN0/GclNT2L53xH2CzeQ9jhGyc1SgQysYhyjpYGWQwLCQZgBco0mntnJWy2KMZwBTBVGEI2YF5db9ur0cGQ8RcAXB3hNs5A9n4TY9Whmvxu72PuHP+DVQWuLeQk+gPTEEqDKDUd4SegEUEjmwEm7zhKZXomoC458PWICx2+/F+n3LKM2q44BkNbflxPTVQ6wwYviPK6Jvnc+2Rx1LTKoh6n7D+f9TB8CPGbrKxzpQwS+ufdUjxCWmflTRnAEnNO03LZx/P4/9scWV+beA5tlK6WFCorJu5bd7S6vhSiRf/it5sxLZhKhqxQ3zd6Oi1gYjSJt/unc4kQvCd0KihhnlPmT2mb9+VwsiQM9/j+pJdvxXXat37aAhDE8DNiRYdC+Q6Is6DiozVQxoZK2/mPPtWf40Iko3AXB9klYC1M3fVuOH2kSLKwSPagYDb47OP/A+c5Q+2f+FDdMK5XK/CW2fga2Nj4+3d5u0baxgzHc/po2TnzEo5wActAMncZjW9JlFDZhI9wGqQEPMXgdtxxHk8PNiIAA0koWn3p+4wtEcFl1tigEsX4vNPf/SkciOB0+Bb97Jv4Kxa07h0IW2dhdGWEEmzMR0Qboo+OZJVieVYLMwL0jUuFW3UfndDai3dNTVs1ttD7JT8cDy9fvYwOgv/1R0l1TZlsMFzUtXx7ob3z6UpS6LC20uBKYDH400kaq2DU8aQ7DdfayTcfhZ6C4m13nZba59kHjZr5lhbsoBmD+p+r6m1ggS61aaxb2Y+5eKwg0c2tVLaIdaCUiA/A36l5Jw4cCNiDj126dLbKTQAGcB0yT+RfoFPFpgSXcYGTw6wxteexBBhfE3lSKmY9EnnYIspHC/tiNiJuc0m+6P/go6aTMW1HGcBglE8GAlZ42AiE6LSehtrtQp1E8HUrtxDHe8k+5pW6ElWIrOuROnxrR6bCl+a3btEnrgKjeWzN7LDng7uv8/hUov5ogLypvvaERhDbCpnQV/+ubFItW5k0At9jinlcO6EAAtNfkn4yQJerTkov6pvNBQ1kBnLWZePF1ponkcdBNcanZqrzUq5QsyqRl6Pf6s8tC3R5QAwL5JRvE/4Ft2PypHTKYdO/uqbrgwKlt1CRYCWSdSVypCS3BncrhrV77uu17WRwEX8NENvajfafqBm3RZhQFhbXr2dJNYc4pX4KMelVkije/8V44HDDmCH/GrUu34P6kKmmnr+F+Vfl5paBMPQHp0u4/34EPXqC1q/XbCPZqUvhWmEVa24D1LLjFBWZyp26GoVgPMu5SU09HtX6QIaGAAw2y7/g7pQthvk2ZD4oWRfEARnJkxwVw61idi03QpAkYPIZZ2sp7t8nn5aCNSPpFIn3CRnz97A2OSxP26/5RgCEgW15YfhFY5akTceuqu4IbdGR9ldPxSbU5iK3NcarwvhJ0fjNJrKDm3GqKMAsKnBdrSmB04D1kcx7mCFjswiKF4xPTfl6upfA3jAIHPemu257HeL4ylMyMan4B4NXl2OMMYveHDyMvhZr3oshXaWhBulcRWWBGPaZlajN1/K5gzNanIz4+ioTYZMsCZzThxJcj4UfXr6ZplDBrGHNgnR3tIP1Q1faE91ZCNdomFSqGGjnAEN6OP7gMucyJFa1ZaOCSE7OxXNCJNk+EziX+za+vzMzW/CtJKPlLfaJdnKUgpSpLn1pszESG/IGoEWMURlKJXfwqnjgwEwcMONH0Isrhz/cLrdTH+aUOr4NbG7H/wh1vUeC+J9qHmvD5bwi7a8p8jZsnaKtim6ArcPwYY9EwIuC7h7VFKBhfpIBQlbVfkp0ctopRkyI/ILG2e/G69QDULyOTOWwYn+My96BXyejXfZfGmhERCzGJos4mD9NLSgPTiq/XoG2xhie+zh0OvmsNApuQZdrnbymmLftuAIJpNCIGWUOPf6kTpNO/1EkGIgAAzXh9QC995mPwyruzhXq2CAZTeARXm5IGeToE/+ilbY0vzuvMGFHUATbH4j1uB3pkIAV72AAAAAA=";
const logo3 = "data:image/webp;base64,UklGRqoMAABXRUJQVlA4IJ4MAAAQNgCdASrEAIwAPmEwk0ckIyGhJDM7IIAMCU3fj33iOOdX78P5r1ffzPkg67+qPKV5J/4f9w9sf+S9SfmB/a71jvMB+z3q+f7v1Qfsl7BP8v/u//17Bj9u/Yn8tP9xfh1/un+3/dD2odVsZP/p/EXye+bcW7yVdO+Y/8o+8H6fzA73+AF7K3bMAX1f78T/K9CvzL+9f8b1R/0z/les3gIfdvUH/m398/WP2J/+/zJfVf7QfAV+vvWg9ED9qirrzGUo6R9I+kfR1rLWrjg+copWZsoQIllFDuUU1DM7iGsd/gPytr3lTbI/NOEEHtqi1/J+DiGe8kCgW8XJCpd/g48SRDu3shWKdCnm5eAUr7BClKQ0/5erAKNQgOTdHamaJMQbCYTtXwwDwV8g9DIiVcl1/NMcAjtVdyFw+3OYTPZGSKy+sVJmrHtu3/SxeoN0HVgyPtzSpuQ/AhezJpbxQmwUF/fcPHm0Ayp6LlX9MehcTlSLJKKdUN6SihhUA5fjQRvS+5X+F15HqVJzEQRZXUDsxUlUzplR2slM+NEcPz6JRboreRqpcuWG+A11yZuYN6Eq+o2hUWECHgAA/vz0A4PyOIANKfjyHy6MNflRi5IQ/Ti0cAFgOFZMcwayt1TrrI+F2YKWbh67TiyMquT5Ro6aHLUMgfew53J2kwPh/vca+M1WNoztJb3PdtF1cCxOX9DWM42epw6J+37zzGQ/EZXm8WqqfKnQ+X9Gp7929gGJ8xcez1MvKdnmCd71kvttpKZXcBnti7XMuC8cwrgmCH3T7h+raX81ab2ZE6kxBZ9127yH2j58U7oVSp4ySByTodY8Dk+Oek+XB2IdiXv5mzeuafyy6Z30CHnUdtG/R4mjm6KSp8WiTvnHv8XCpwt9TH7FEqhcdJDeqqkqQ06YAwyq/RPVqUJl7EiVg6aQquDJD/Ft8biNzVFiMdg8DuCBXMW5mGs9LhkhDvA+2eGIgQqBtW0Vn9H9yJVAIw7giruNCFCHYa7g/S0FTX3goUCBGh7y9bQmUO5M6jhEBIbuJum1DzSHzmHk/co4mx2rxTcMHlmqYqs1xuiY/xtPF3ugVn6IOwtDLENtpqO9TCwX91viRZa/Hxojvk7GzM0lGwjvAZi9PhRHxR6xpqQPtWIx3KpWPeeGIx/1W6PY+0viECI1/yfQZJD2/TqqMInf5ecGqwQ+d7yA1p6pBbArJpsbC+2cQZLis0lZPwcSUIvofELTSpDsrzjS6MgdTKbBqwNzcDXCWe/L+LECeSP8xFINgmSf/noEs6ZejErXPdKNgI9IxtlCpnLT+EQptO9T/31+kb7+l0OFkBA/to76/+F/ussT4+4UoGHxgZp9d+cSO/ku/EEFDTFlQGDpvEDfLUS0L4uGpIlAvdEVMhAHWi4UTv851w/CM4OwfYKgmAqGn7MJzTYyGVz1i7b74HBCquJ34T1UYFrp0yJiwuIaVDepGKkzbeaJjxTe5v/lqTj59xkLPYRK7Zh72Loq2/d0PhrJkHyKBXNQy/btK/erHVEGYnmCNcqTxjcgRacjAjtE9wqPfkF0k6Ea0dB9pcU3h9LjCGa06Tx3wxtrJ+9AjSfHlN+en5bkegE36+08OdWmgkugydi4j7fLIvCXOha0jRdnTxjrMF3U8aw+KI5ssnYDpIrYNJNZQstdSUI6+MsSFJiU3ai5wDeEDMyLwAUTfcGhb8ksFjlakQ6Bt5o+RjCB9+GphH4e3KqfhR6foVTNjgI3bYjQP3WKfvLNLVOIJaFs0+m+qkKUY20TC3E0qUM4GpqUXvsMXplA66gA7g0D/YKrcM3NuY1NeiIeReWy7I1vbKLq7spCWqo5XXRNnujljuqtHMw8OZ2iKnUSzHBVXHdXQDOYdSxlLiZUtw63mMA55Pnc2x8+nRLh1s4Y+mMEptfiGggjd2Tt7H532yRhuZ1jwKuHRDB8eaVa+n0wqA5rY1kmSHACuA1+YMPlQ4hlKVSKB3vIjkb034gvWG6GRdTOlpAJHBwOw1/LUUdrh2B3bfmTqwXb6xZt6LB9pgvuidVawwJRGvb7CKggIfmwpUhMPG+JJ+LaQi38DVgYP1rf0s2753VRxLNagPgbCpVUVl7+Ew+O811l31v7fmlLID1clgFd2XQstOitXd1wFt6OyqtEB9DlNYmH8Xvt1fhtQRAAbGvY/uOXGNgX7E0qrXerwq8kGPI7jHEZYNoiSm4yOzr5mdfL5Zlv52lsOhXJsWL87vEWGpye3YZ3mEknSbe/NyCTCi3AEIkLIuuIxNEo9W6cFw2EUPS2U7IHTc0IHeUInCZxvpRXH+DKv7DoxlY4lp7DMeTp9Q3Faf1ZXinXWh4A4Rx4RggOo2jHw2JF506lDrM4tQb6g9iXN04mzcUURvbN2k7Y9LIf3r/gGQyf/R97MCthadBMseC5csi39f7N7+04GDHCStZGa6Dihu0JcChsFqnUPac4pxc55+2/xp7UfsJ0t9pzarnIwovku9AZyaDmcA45LQcy3vsajsrVP+3+gf+4skuicUL39cacT9aCn/910NIL0ru10i+Hw+ET8Pyf6NPgb7a+66YwYYLoVMOo/X4dvuHo6h0uov2DfBsCQVJUSRcVuEnApPCkFN5PGAldNXhHwNo70aPFaupfw0KtK6J82XkmkOu0KJtI5cHh61Zb3AbCace/ChdAvhc6bmRi+pehUtpSPUMx9gbEPo0PJvBLe1E+JVH46oessl76cFXl10R/uDqCiweIjtC9/ZtgwpYT1rU3+a/emQSMQW0qt30RdcXYPxaixReFm7qS518FKpvBOWpCjxBE6K/f0vIwIpjGOTL1DnOKmom0uJxXbUjY95FgxEPFQac7OEjQKC9uuN9ydsVAFEvBQbv9cc9Bx6Sro9nES/nhuLHESBd0/gTFvYpOltOzwaDrEFl30S2d8E4Z5nh5K3BNAQ6/139Q6yxtldIluLixu0GHaqYevTo5w+UaOi0Mb80i4gpdBddV6mKvpBIWuA1DSNt7mD5vnoazQpJgkzqvHC3oF4lnccvdypy2BfYMP8jDdvNEIzvkRsW6rNdXD8cHPfhpuAVtrk+26SHEJpoBD1WQ3VcwHOuHo9b8QCgEARHDX1NZ7Y/3AJkc9S6VN5r7mNOSMKTa8qidiYE8or0jwYXQqJAklD9D/PrDZF4NZBRDip6QV3ilHa0W2kOn/uFEsIE8hO0Ffw9NGKgHf/isAkheFXcVzlJju0mqbTWBk3K/50AiP5vPZbnshBzDKTgkfJA4KlMSsAeQTgVzTS0twFQ6vKveEfZzVly4+GDkc43kNSXGhvZPa97LrVMeoZD6FKws4NWXEhHY96b03D8/TQxwEHKRDCcHnMUOs/j3jch9lD4IXLJ3mflulB5jJwS8OF38vL7zPlG7jVnQKetuyuJz7D/Z0E2rNTUopqKbehvIUHEuYDYAa2RiPVk23URQOlDpSQUWk6L/0tL3tF+cI5VpwCgw9eyCcWY9+zc5hK8VtU4K00FbnQWD2/wtdRtt3RxV6KXBto0ICyGTsh80ZeZvSM7oooTgtT2laXMQN42wqQDopB7y3tiyk8LxJmG79/8DnZL/YHzRjKBnYt4fGWqQH/eWzA+9S6lJsEQ5q2YqtSxBYtJDEAeoPYg07kh0HxuUpBHmOq1j5T3RkpaVKzfDf8UGJyW1Fax4P0RyVLbhFC+/oI1kM8ZvkNAY9CEm89XI4OSEYe5155HjTvr75pZYIlcBkI9chxA4JS6q2zWl6S3o2D2lUgXGQg9y5RFyRV6p3Bg14ZIs9VD1iHAKyftloP9Qfl/x50+4cGFwrZJP/o6ijyb4aqImDI83nJGwwyYC84wkf2RcHUAAjhdAFSxfjoSMyz/m7+25LDX1R7ZC2bXQsMcJxXMsV536il9gRC2YL+uDyvgkku3Nf3Ila47prER1kqugN5X7eSXFq30PYyf/kUYkIzIzeCZ3AG03KvAOjj+Fc8ORHfF08unAxHQjcq8WwOqzR6ynNHKPBa5FuP7LMPrU5MO3Cc/UcW3MJDQBtbCpIcC+nPEbXePLiodQgEGJyTfK9yR/MFg/gWF+yu+ROKX65hqtoUh+MV7B20R9aTGJr4AdC0JCVcXblv8OzrLq9hRB9tzrbFaoV3jXjI06ZeJzOiul2iX/9op/7TP4tHQsBv8vsthU1z3veX//72RAETGVV1Rs0Tsxtx15+uZnh2QsprMgE9wRp3aJYfcSwJVJf2lrTzkzVVyStRoIjF148KRzcVU2qfbeWuBVZy4Xav2ULSlnQxAAERV5yJCYFloHVZITJD8AAAAAAA==";
const logo4 = "/assets/Awardlogo4-Bd0t8dzk.webp";
const logo5 = "/assets/Awardlogo5-D-p7X2zv.webp";
const logo6 = "data:image/webp;base64,UklGRrYLAABXRUJQVlA4IKoLAACQOQCdASr8AIwAPmEqkkckIiGhJlUqAIAMCWNu/HvvHl+/27W5fLclPxLE+escm/6D7mfaA9m33Ae4B+oH+j6nHmA/kX9v/3f+H7JvoAf2v/AdZF6DP7b+lz+23wafs7+zfwIfsF/3Nak6X9rn+M8JfGN7B9muR1035gfyP75flvK/+9eA/xn1AvxX+cf3/5gONXAB+U/0v/feE7/TehHiAfyb+s/6bymfCn8j+gD7Bf5d/Pf9Z/g/yS+P3/r/z/nW+m//F/k/gH/ln9f/6vYF9FT9fP/+UOxuUzx3KZ47KWxQBrHdPFMZKjIU0Sz3M02JDlKh6q1C6ktsIzy/6Hy/T3M1yQ+f0llalgX8Rcr6zxbbNOdFH46OYsu24wjtOnzWJVDr7heJyf2b9T6mbr9VmZI8iYvVyYgIIRxrslpv8PxdmSUVhBa80Saga1HqDoA7Qc4m39ALhqEHKa3/VvGWTSZTfoJORR/sjb/VGQOt5NL+NMUj2ZyNXHYkbdpbDT299EwHtIT+HT726s2Me4EHeqXOrvu2EKuk/u6J5jaUdM6Gx1oxxZ/p/W9DL5A0MA0zn26Q6aiJoMZrHAsoAIf2I1l5qXnUApjNY3KaCedzNcofBHUAAP789AAAR/NAPHaVM+0zZKW2rh6J3Qm4egXWCESl+rCLuLV2CS9ArCrLwMKQ1xcD0e+GqFd+e0FxMlgbuL+ld2F86sQ3D5KVscQfzFpEUZQ1Cc62VlgDq7mSNh9MDke1obX2aoJO0+W39+7M2POrAevWZK0isGRF7hyKFo/FAukKfbgcl2YKhgO5+UEJCFiwxsY/uDNpKJBrL4F5hnytBbC8kSa4VwBS1XfpJJN2Fbu2edtsNft/DWV2mQp3fnZ8rS6FGOPapBF0rWoTPUNVPDZLZYursMCYAbaJEq66IEsAqnMiuszH8FSHDXmMoneoIU4pct//sH/AqmJbQxXHIfFiR5us++KIFUiDzCb0fGvlAKLS9jvt2Zg4T0bp3w66sZZgdRDnlEThLCW/UnsbjiHBEgybn8pKTJtHd3Vev0ye/8G77aLtd9KrhUOlwt4M+tjIxcduAVJFUD3mpJu7OJIhRnGNqlGIpHaU0bGi8yb32eIjk7jHtw6k2yVWVtV53h4vCCbQVwEGiWMGepuigRsKMy0+nhzQbU6al0DpWAS5s0CzDbkHpNO2dertTD0GWLxEaHtMT2FBn7KNrpMW235Kk53CLPDlj7YhzR2/VrjbHBFZ4YJQ/TL/TARak0db5O9J8e72jOc46LAn92srectR6YUTXsPIWlJcE/2nMPsR9So3YWsGYtl0Mo69Hf2jzwzkk7z2CB5K8nOlFNdGSQv9Mv8jMPSD+PULuEz7qb6GtKed7+ORi/mGMgcCRR/d65d2h0GnQAq56CTBihvNNxZ/SO34/tifgb01ehQJAFGzY9P2hOYCW8kZG1tpZfQgcBEq+f8ASGg+s/xQEZRT4JM34Kz5yz5jiBswro/9i9pIZMMfFZzr6+veYsSVVrzFyZ+48Wg+YqdJZT/Y6QyD1h93wDdCuztDonL1XKUw0OQqF7QNFgasW+4KPaeH1z926VoUYqua56n0tKYgVd0p4Sd18T191nLrAR/4B+EB3d43zHXNCfdgapz/KPOwqNHCO6QEoQAWqKXpvy1smNrzkhCCY7/wEbojKCY+iIv1pHq3EP9h2dLhbbbKlHPcKK/wz1d1y9d2RAMhmSjD5rgwwVjeCQAVobx/Q4BD6OvCw39XZD1XnXgeQPs6b3gyOzgGALAPIVku91fbinysSsdGalX94BVeBNhq7T5AJthGq+0sqCbw/EP4KjZYNU+lIJ8g2vrDFE+IBXdHR9z0DTLLWS5GPXlfc+ZHO5mweNRcVGeLwNpyqsy6ydwaudZYholl+euwlfGmz8RwEVCTtgNG3Ts9+FMQrP/XulbX5h4fLF6cSmFSsUVfRRJh6yq3WX5hScZ+jWaK+T7U4IXpIzGCFZJYDz8sPQkaf4Ej6qt5X/uWf85GLgzWQzZcy6bulJRSySNLJZHqbIoVz8L73J1oQkok1kbBmvlE668VbMRdM+YIUk7muHJIGch2GG5XdSjCHASKATC1b/wSyg94gEgtUMTZIN4DxYC7pddtVMba8MnZHlqduBVukQEWJfV9SbZPUjOCQHtw5IxByutsf/1bBu512e0IYieRm12e1t5KFsEuv03i9caCtActq5Q8yovkMsFC9xQrW+Vgg5Bhi8edZ3JqU2pDP5o1IKBGCBmEf1sHPyKg3TqGFKJRwcvdyzxQlrnQ7emKckXRDTw+aJ4+EzvB2+4rMPRuOZpUwt0HIdY6K1no9LgICIRsFVAAmx8FNe/DEh1r45Lwtl9RVY1ueFE//deVPiCiCunywkCi4+JtqZjMA8DzPqktH5ysbjGfwa3vu2wHro3sBqHXd8wNTjZQtg4PHx3YQTMmsroPlJCQXOpcY57GEXpAT/sg5FBAWiUBSVJz9gfp6AyXv3Vw8Au7kPs9AJcmip3J+nwvbXeVMjh1gc15CRcbqUQzRMo6fEleCHTHO9m+Vz5UAXppmCqMArx6PJbzKaj+6EIK48csDnA7f4tGbNtS0etE/9+exzc43FiD9lTv2h/IrxEgVvRVWBOGnc++iX2JzCpCFx3oZTFSvQy5s/PTmche44eOdvj2ZZt0c7Y9rXzI8itKQeR9LlPj+bez0AVgFAn8Bv9rckto8TzR0AtRDQ90VyxSCianu8gsTWwWFRdb6kCdKe5nHrnH7yu7H6Mysf7Y/aD2DYQD0ml14HvodLN/R8pj41ShGZlTaxi0l/+ZcWAJZbYpie7DQZk/mbUwn1IW6uF9pGEmc/TN4MbFWpa++zHiWWhMuqLQPXSjnBU8wUYXDwtTD0YmSE6UoSgahakO37ldi4zwsLpeNCGX4Tjv0OT0oniz8U2Yz73E0/kbGa9A8fEDUH7ZvqEZg7EPaQtqr+Z6L/vr1ikS8km6docme/H+2IZJvnGlsfMZwmeqd8+kAtVitWUyv19ddQ5FtUSfc6hZwa5+x6ftD9R9xzhfkB/I9cO9w/3/F8T/w0c2ZPM87JL+xbDuobnGcsuEbZPUqpt3cIW/EN/P8dI9jdcioSXz3PzBmgPXfNAtMycYrXkFxCLwo2bZJLlDGluT0rpHR/+HvP6c2F0y+Dgs8tTL8+Wn4X5GULtPzoQzc+yv2ziEAP8jdXFNODH+T9+qG2L+eF2qEe4bdGv/rwwvC7pjOw/B0ms3q/FvfMAN5ctStDrD47XD0Jd7jVbM/zJFdFWqW7SIl06FnZXdYYNLN9es0nNpL3uUYkyh/OoCvvyhBriFENr5OuXr5h+mzzUupr6cxzsOHuK6ew26f4yWy48iweuPoLHpjv/Dp59pNBEXCEyCzP9aVjnf7Z3bWA/iMiFpxyib7Ik+SDchlhCIletipWyUYWSKU4IMkt6T5VCOQmH/U4BFR5MtqTRG9GgWH4qPQm+PyZEPVIeR2zVqCRMV2Ynap2jh3lb7ua/XZkSfkIj1FoJg5kQqog12eb7J7U2X/TFxtDEISKlaHruAM9jExv14w/cRFWXoYkMn/+keG1YDS3Rtx1KMoLT8MyNYZzx8bvj4ejoYG71eNi0hcGI/+ybQrqzerpZ3lHQww19M4Rt4s/PGvy3h1hqSfMkjVRsKCOoSquMZ6bu6y4V3rB3awxA3wRzGoH7VBWHyV5pI8phZGTFdqfs5RJCIRMKTECK6ty61yFxXLSbYmOAajxTGhOavRSNkNAJtYP1aBsiWsyRbh4BJMbRqNlObuvI/JYmRAOEytdjxkMLX3U+YRO+XXiQnkWY+3rIZEcAoRZjxO++DT2/9RcICaNei+I6KVbq7hrFRDA0nqtjWa4kAGhozDEe4mFMFsqryZh48ymNyQwYaWkWzwOKP1oIT2uLIH4duXVEYCPJfo+4DVau1WpQbaQJ6gmhzZBxAMAVO4G5Hxn6wAAAAAAAA";
const logo7 = "/assets/Awardlogo7-Cy5PVtm_.webp";
const logo8 = "data:image/webp;base64,UklGRpIOAABXRUJQVlA4IIYOAACwPACdASr5AIwAPmEuk0ckIqGhJPi5+IAMCWlu3V9Q3KRks4/s/hL4a/CHtT/a/ZMzZ9Rf9n6CfxP67/gf7R+6f929kf8r4A+8j+P9QL8g/kn95/qH7e+5L8p2INev9v6gXrR9H/yn9//Hj0W/8f0E+pX+R9wD+Rfzr/Dfm98Qf3LwG/pv9+/33uAfx3+kf7L+2fkz9LX8R/3f8P+Z3ss/NP7J/w/77+UP2C/yX+k/7f+2f5T3rv//7bf289jb9nf/+R0Dja+MpcqggUnwmKKF0dqCRoGrVwvvUKVpejbrovPm6WG2fCZT34Ef7p/nPwDYxLOFEiBIafagrLNqgn6mCB+2t7pNHR3Jz0cF5vvCuaR/pCSqLdkMNX3lH77IbUNtWMDhfBkvw1ivQvAAY9N51I6tpYPE/8hp3u9n5ojlvrb6sF9uliyn79iBYqlfNYM4TmrA1oJbxn+JY0FK1LPe4unu5jFW7/1xANykOX1kv9H4nhTVm1IlFpLLjiFS2kFC93UA2K/In97C/mVf9JiUURaxyiFGSkfpkvppRocA5bDJ/pViMpb5uCdZrUa1O3u10xL8BHIRB7tE2vFS0vDNYebqrSJ5xtnh5qs/m4lYUmB9sztVNIEwJkYlEaoUMEEDYKEuu8uOmfsKvlKoAAD+/Njh/16QX/DLliz0rwySj95r+HicmX5vbrZEQPg0z1Kd3i774jnhDfycZ0p6sCSEn1sYNC3EIxnV6KdYgD8BoqDnLfPgNmRt6QOxZuVCjuoi5vf1SZEL9pMrUeCruN5Mc9RzkHIjll3aiqS2fjQ3aw+A4cIRFeilyKUTQWx8iIMKeo+503JAMnkyFzBZcgnJAzlbeHghXeMY8GBe61vJBHVIIoddh1WYTEsuY7IInQk///46Vo8mNtR+iTcmMc1WZJVYT35dt5mfnLp7ZNGjYkCXBJ9YAGwGik3vv+ENxWXcE34QTRc+e8osHjvKy5JdOvx4UI9Yhmyq2UuRCGQywucCET5FpPxH4bnnpWci9ocHiXEPVqIeGNG8Lu2FqGltHT5sh55ImKiC/36LDOualibrRUTdCBXWVoB68FSu2e0hGTkOlSsrh9vZ5V/W4RLU41jJ0IW8G9wJbBHnHTzkiMoWvK7/ut9UUaBeoY/a/hAAPl/MxHKhGADA/T8UzWkGiTe0XUY7jOmhDP9+JeanncH9qZcB8Yjj+ZLgwaOe9utT91NN69mk8/kQZ7b2U4zpl+B0NXabsfF+8n5/MuqUJlg0DGjbyTV8dnIrn90AvNRhzNr8mXxvHvl4ljk14sipxng00YXoY93E4ObqDrmctyJgPOSY6WnDPp9uCvmO9poQCk/Zakwtjm1xQ0lY9vvNzFCVrtL9JdW15itMZqjExWFbi8++O/JZtIbIYx/XO/55lxSleIxysjDcCiUmczcYGOJ9F7S5/Z5wV5K9Ys3TE6vydLJ0FWQ7TlbquJ3N/Y5fCzDwEgYcHX3zPLZxQ10wq6S+1sBB/mZ+bvwL852jPk60JxDtf2eKPqKw7vEbIfzJ7iY0/+yoivaltcSzD6hf1Wrl7nLMTv5jHZRlUkoZkgbbXrMlMyPLr9+DbwHytaLQ56N0QOCgLa348R9eVbsR6zmJ/Jl+lO/9oRL83icaXiGZk0gInXABqqZgWJDPKvkRJgy7/5rWGN6XuI4yMVITJ/fOf8/2W5fptTnMOzYn7ASxA1KQR6ls4a/vxIDP/bOK3qRDVifDL7zXa9+EHNdIqR+8cBTuburMCZd4sRS208HvDlPFww26T1qbDZONCriEdMtBa1k4huFDJCSvncSmhQhvEWaskYHFaei0HtylBSCaNmceIY8zxeEhU1tvf4+v6wygBV4n44LRtISFAyAm67PxOGC7VmiX7fSw6jbcqFCl/aO0H7cqKmZz8UykuQQk8MbCzgtPcGFOr8ipqzzghCjgeEPXgg5PtKKlKat3cPYfP8pgBxa4IjzOeOAMSff3FKh5VEw5YsqSoewIEAbY3G8qducH/ddXKpp3HM9ZOjHHRaNHG+Ky9gnbkBLk7f6oN7liWAbidYnOIMa4D9u8igeVE5YIoRmhgBHnv1CQdqQNfp6iSY2ggRmSbi+LbxY/eWnN5tgO8D/UDi7SyjGBlcEsFSNxhvRPeu3ad2K/AOjDvI+YLV9aB1SSra6g2Xr02evH0+JfUZuc5Yvaqb5S/bAAiQXg0b6tPiS1+ECdmvCg3q8R1OrWHYI4JK03KmcmFZGILbfclIqCgtssvxmUNKeI1wNIPDkruvZPo1HnhkWnhpaqKAmoCrbrhV8KILt6D1MJNk3KcGa7Isn1OiGsdM/0LJaAHkGSAxmXBy+0KJ0gaPIDUemQ4VBOZP2oae/Nk/jaIZZG77fBB64kgFvzzD7BIZOS/e/D9eUN1OPYP8tap3shRGCyoEdAxYV/wIbEb3cnqhWYzx7h4JgUy8Z18dBx+TDhqrgcyeWZSNE6KtKRRcbjg04ES1T1YGt5V+fP9bpFgbcBmrYZiI6kxvSBPf5i8KpGMSQz6OgjyL5j9hYXfuUOLv0Z9jHHu9n7Kw153hy/xRfs1YFP3a+nHbKwXX9svoAR27tdJxeJHniR1tb8gPc59E4YEYWV6LDwznAroTxtc1xtiMn3OFbs3ZtcJW/sa5/tV/FOO0q2jNhCTfd2C4g4mlmio9UFBpIKJKHQYUE7xIOKZj9kY6xD4yzdXgoLnsN+Gj9qFkF0c9/hhtOwMp8rWc4WZt8k0IC8o1IrZ67ttrw6B/4ff/rQkgyOiE+wEaKVjEyMqxkA8PtzRTveUKrU+1krnDJF8u65P/n5sGeA+isEsgAmBYnR8cj+pVI2XfDkz0UXG4rubJPRhzWrUM/GJdu9A3DkFWd2XzCZwtxHk0THSdDrMrW/xAN2d/Ec3f0PxfkO5OF1RE67gH6p9VbeOOf8INm/SjsvJuY679BOOSvPfZ3Aq8Dc9n3p+0QmtDcN3XmJY8fzh1cZArpR0B5amA3Um5hyoQZWm1kNAluMFBSfx3DLkJZ/vLNPlfqhWftD7JNWVEO/zBfbZRRBqfFdoTBjgg+0XwfmLiVBy5GG109YQxvCLya4WazMrApRDiTnwMfzLS3WN4K2piMmXZ5/xRC38mClw+9Dd455IkMzA0Bsu0DqWw469Bl+tPNHt+praO3K/at4tZpEziNERfbIgFh23t9M5daPHAP+HksAl1EB/LR7tWIo9D7K2Bjxj4JHUfvCtaAtOGHWTKy1QNTC8YbLb+dHZXPlUrqHxV85gE82CnrayCdZbfJlA4VnvK5efbgNeJnfX5udWgNPbnaYf9Y/qIiWsykdbAd0w3s4OU69j6nV0NqpZ5Y8mMct50InJzp/yg5TN0F4y4xCWSxzhsu96IYvkLv5AQQFuOc0BJooKphBpqspPI4OTz8YhbNYMIZosQYE1LmlX0sH3+Kri2VwY2YNi+gVTHsu4wp4LpMB1rPfES7jRRCB97AAIe192XRhs1ZFtYtMPVgTi86Q/0QJHnGNQV1AHAi8SUEdYj2Ye4mgJSWaEPdA2kYb0LSuY5bnKSKW3xo1lL+A5v6GH6alWpC7UVnvv088c3COlimMhvjpgfveHkjj7l/aC9ibKEo2CSSd24cdbt+tny4w9dGiqmJUsynYKaZg5IQ9aAQPNjX8KtuPGeo+AIucVQpB1sdVfr9CJ7DLg2VwhIeH9gyV/218Lw8Mp8kh6Vs8XxwVct96GnqIp7tQRkk96NCiwSVrS702vbr5QVDwgRWFz1EXHtTGpw1P4lC1XLrNi3B5C3cCFytaMM8EaHjWq99llBrQQcQ+bUwCFrXGwiUpyvvl/EJcv+0NiQAD+P5Khv7D+QCYIhk9Le1XiMrYLMFGf6uzRSeZ+WZDUuPD8l0EAsKXTgg6pDXqdh/dR7jak6T/mD2s+CXjumZ5rP/1uxKHOBgAUv9eqF50+5hXfI3BxEFbu4KBbxG5q1D9DMtNkmJJgVA4T36sAh+HS72DckbBGncgJ3lzJz466qnctglApnUGK13dh5NnU6UvWLEDkUy9fVhNVh7AXhYtAOQJmw3KPWAd3CfZjDVwUC3FDrKfhQTOunT9P7HIacPVUa2rxVnztICj7XpB+fHHFjPsEl4ZqZLZFkbEb28YhM19dK07qBsbrtLg3chHwhNb8tgdSzb8VNNg6Ks0xvICaMzl1n85y1pfxzxv54IMOIugzF8PnB0tnTYC+6d5FBSr7kP6JjJbP1OYIgnNDPT8/FXQlcvPWYTjkrHk+ED06r9UyjWXfKENVTnLMgUjWgTkqThHwSJVkQEpjhGGnna5+fz5DIz+02Rzrig5zhcbbgWPApknBzjesoAdSWXUE+QXWT3Cyuvdh8WblFTN/Cz2s81PnerhaV9VpWZ6APMGoXkCsyX3O+8Q0QaMMW8MXrMBYD28ABQkSmQ9Am1aii+Vr9hMMhb0Ro03rNcTMICC/o17Y8PD4QqNDQQVcLjC5hijEHEzzk0ETPFe67TQSbDZafR969tmBzm149Z5Y9QKfJi2rOTwShXngclnf3+d3dH2oY2VmfS19vKxqzLOnXhkcPA9zhw7HChAONrOLrO1Txmq/vn2r03m7QaLpKNOoTV1wbuIBz1jssXYwKcZ8CSYGr+diuEtQaDujqzgNSehz4UHU2M7pg5zUfIlqBTJLgN+5+HjDCgqaJhyMEYknrME5n+H+neSEZr2W/LEMxqLZyNxyglUnkLTIBPd46M8OgUNSITPpQRYysuZrX8XIIraC33lBYvrX/e4titUEVRi5iRMyfqM+mWqNg9Cr59FOeUg7cFvUiqNTy14Qa0mRHMEMMumjD3WdlybCpIKTH0m+pZjPgvElJ4SGy0cDSTkh5o3g7P/rS0OHxCp/C3LXosjGWdcm/uxOfRut9Foqz0RkPzwrnxwKOsjTPToHBQv1gUExOMpFA2wiR1L0EEE8YXDDtwBAAAA";
const logos = [
  { id: 1, src: logo1, width: 123, height: 70, alt: "ABFVRS Certified" },
  { id: 2, src: logo2, width: 86, height: 70, alt: "International Accreditation 2" },
  { id: 3, src: logo3, width: 98, height: 70, alt: "International Accreditation 3" },
  { id: 4, src: logo4, width: 116, height: 70, alt: "ISHRS Member Society" },
  { id: 5, src: logo5, width: 90, height: 70, alt: "Global Surgical Society" },
  { id: 6, src: logo6, width: 126, height: 70, alt: "ISAPS Recognition" },
  { id: 7, src: logo7, width: 75, height: 70, alt: "Plastic Surgery Association" },
  { id: 8, src: logo8, width: 125, height: 70, alt: "ABHRS Certification" }
];
const Awards = () => {
  return /* @__PURE__ */ jsxDEV("div", { className: "awards-section", children: /* @__PURE__ */ jsxDEV("div", { className: "awards-track", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "awards-list", children: logos.map((logo9) => /* @__PURE__ */ jsxDEV(
      "img",
      {
        src: logo9.src,
        alt: logo9.alt,
        width: logo9.width,
        height: logo9.height,
        loading: "eager",
        decoding: "async",
        className: "award-logo"
      },
      logo9.id,
      false,
      {
        fileName: "/app/applet/src/components/Awards.jsx",
        lineNumber: 30,
        columnNumber: 13
      },
      void 0
    )) }, void 0, false, {
      fileName: "/app/applet/src/components/Awards.jsx",
      lineNumber: 28,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "awards-list", "aria-hidden": "true", children: logos.map((logo9) => /* @__PURE__ */ jsxDEV(
      "img",
      {
        src: logo9.src,
        alt: "",
        width: logo9.width,
        height: logo9.height,
        loading: "eager",
        decoding: "async",
        className: "award-logo"
      },
      logo9.id + "-dup",
      false,
      {
        fileName: "/app/applet/src/components/Awards.jsx",
        lineNumber: 46,
        columnNumber: 13
      },
      void 0
    )) }, void 0, false, {
      fileName: "/app/applet/src/components/Awards.jsx",
      lineNumber: 44,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Awards.jsx",
    lineNumber: 26,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/Awards.jsx",
    lineNumber: 25,
    columnNumber: 5
  }, void 0);
};
const AyazLaghariAfter = "/assets/AyazAfter-DjM6Gdvu.webp";
const AyazLaghariBefore = "/assets/AyazBefore-magXgswC.webp";
const DrHumayonSurical = "/assets/Consultation-yZFMa6ha.webp";
const laptopMan = DrHumayonSurical;
const InfoSection = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === void 0) return;
    const x = clientX - rect.left;
    const width = rect.width;
    let percent = x / width * 100;
    percent = Math.max(0, Math.min(100, percent));
    setSliderPosition(percent);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "info-section-wrapper", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "info-split-container", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "info-half left-half", children: [
        /* @__PURE__ */ jsxDEV("h2", { className: "serif-heading", children: [
          "Natural-Looking ",
          /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 37,
            columnNumber: 57
          }, void 0),
          " Transplant Results"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 37,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: "comparison-container",
            ref: containerRef,
            onMouseMove: handleMove,
            onTouchMove: handleMove,
            onClick: handleMove,
            children: [
              /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 640, height: 640, src: AyazLaghariAfter, alt: "After hair transplant", className: "img-base" }, void 0, false, {
                fileName: "/app/applet/src/components/InfoSection.jsx",
                lineNumber: 46,
                columnNumber: 13
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { className: "slider-label label-after", children: "After" }, void 0, false, {
                fileName: "/app/applet/src/components/InfoSection.jsx",
                lineNumber: 47,
                columnNumber: 13
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "img-overlay", style: { width: `${sliderPosition}%` }, children: [
                /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 640, height: 640, src: AyazLaghariBefore, alt: "Before hair transplant" }, void 0, false, {
                  fileName: "/app/applet/src/components/InfoSection.jsx",
                  lineNumber: 50,
                  columnNumber: 15
                }, void 0),
                /* @__PURE__ */ jsxDEV("span", { className: "slider-label label-before", children: "Before" }, void 0, false, {
                  fileName: "/app/applet/src/components/InfoSection.jsx",
                  lineNumber: 51,
                  columnNumber: 15
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InfoSection.jsx",
                lineNumber: 49,
                columnNumber: 13
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "slider-handle", style: { left: `${sliderPosition}%` }, children: [
                /* @__PURE__ */ jsxDEV("div", { className: "handle-line" }, void 0, false, {
                  fileName: "/app/applet/src/components/InfoSection.jsx",
                  lineNumber: 55,
                  columnNumber: 15
                }, void 0),
                /* @__PURE__ */ jsxDEV("div", { className: "handle-circle", children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                  /* @__PURE__ */ jsxDEV("path", { d: "m9 18-6-6 6-6" }, void 0, false, {
                    fileName: "/app/applet/src/components/InfoSection.jsx",
                    lineNumber: 57,
                    columnNumber: 137
                  }, void 0),
                  /* @__PURE__ */ jsxDEV("path", { d: "m15 6 6 6-6 6" }, void 0, false, {
                    fileName: "/app/applet/src/components/InfoSection.jsx",
                    lineNumber: 57,
                    columnNumber: 163
                  }, void 0)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/InfoSection.jsx",
                  lineNumber: 57,
                  columnNumber: 17
                }, void 0) }, void 0, false, {
                  fileName: "/app/applet/src/components/InfoSection.jsx",
                  lineNumber: 56,
                  columnNumber: 15
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/InfoSection.jsx",
                lineNumber: 54,
                columnNumber: 13
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 39,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "info-text-wrapper", children: [
          /* @__PURE__ */ jsxDEV("p", { className: "info-text", children: "A 40-year-old man achieved a dense, youthful transformation with 5,036 grafts using a combination of FUE and FUT, performed by Dr. Humayun. By maintaining a slightly mature hairline and providing full scalp coverage, the procedure achieved a natural-looking result that blends seamlessly with the existing hair." }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 63,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "info-text", children: "Dr. Humayun personally perform the most advanced procedures to give you the hairline and confidence you deserve." }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 67,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 62,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 36,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "info-half right-half", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "heading-row", children: [
          /* @__PURE__ */ jsxDEV("h2", { className: "serif-heading", children: [
            "Request Your ",
            /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
              fileName: "/app/applet/src/components/InfoSection.jsx",
              lineNumber: 76,
              columnNumber: 56
            }, void 0),
            " Virtual/Physical Consultation"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 76,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "btn-inline-link", children: [
            /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 16, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/InfoSection.jsx",
              lineNumber: 78,
              columnNumber: 15
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: "Book Now" }, void 0, false, {
              fileName: "/app/applet/src/components/InfoSection.jsx",
              lineNumber: 79,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 77,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 75,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "consult-img-wrapper", children: /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 640, height: 640, src: laptopMan, alt: "Virtual Consultation" }, void 0, false, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 84,
          columnNumber: 13
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 83,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "info-text-wrapper", children: [
          /* @__PURE__ */ jsxDEV("p", { className: "info-text", children: "Hair Tranplant Institute Islamabad makes it incredibly easy to explore your options from home with a virtual consultation. No travel. No stress." }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 88,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "info-text", children: "Our process starts with simple photos and a quick form about your hair loss history, goals, and concerns. Dr. Humayun personally review your information to create a custom plan." }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 91,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 87,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 74,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InfoSection.jsx",
      lineNumber: 34,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "testimonial-section", children: /* @__PURE__ */ jsxDEV("div", { className: "testimonial-container", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "quote-text", children: "“I just got an FUE hair transplant with them and I am very happy with how the procedure went. If you are considering a transplant, I would recommend Hair Transplant Institute .”" }, void 0, false, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 101,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "author-text", children: [
        "– Ali Khan, ",
        /* @__PURE__ */ jsxDEV("span", { className: "stars", children: "★★★★★" }, void 0, false, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 105,
          columnNumber: 25
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 104,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "action-buttons", children: /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "btn-teal btn-call", onClick: () => window.scrollTo(0, 0), children: [
        /* @__PURE__ */ jsxDEV(PhoneCall, { size: 18, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 109,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "CALL OUR OFFICE" }, void 0, false, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 110,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 108,
        columnNumber: 13
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 107,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InfoSection.jsx",
      lineNumber: 100,
      columnNumber: 9
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/InfoSection.jsx",
      lineNumber: 99,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "why-choose-section", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "centered-heading", children: [
        "Why Hair Transplant Institute ",
        /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 118,
          columnNumber: 72
        }, void 0),
        " Islamabad Is the Best Choice"
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 118,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "cards-grid", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "dark-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-icon-badge", children: /* @__PURE__ */ jsxDEV(Stethoscope, { size: 24, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 122,
            columnNumber: 15
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 121,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Care by a Surgeon" }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 124,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Procedures like follicular unit extraction (FUE) and Follicular Unit Transplantation (FUT) are often handed off to technicians. Our plastic surgeon personally performs every surgical stage." }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 125,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 120,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "dark-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-icon-badge", children: /* @__PURE__ */ jsxDEV(Award, { size: 24, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 129,
            columnNumber: 15
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 128,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Expertise" }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 131,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: "Dr. Humayun combines world-class surgical training with decades of hair restoration expertise. As a testament to his skill, he is one of only 11 surgeons in the world accredited as a Mentor for a fellowship in hair restoration surgery by the International Society of Hair Restoration Surgery (ISHRS)." }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 132,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 127,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "dark-card", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "card-icon-badge", children: /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 24, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 136,
            columnNumber: 15
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 135,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("h3", { children: "Results" }, void 0, false, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 138,
            columnNumber: 13
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { children: [
            "Dr. Humayun and Dr. Shahrukh approach hair restoration as an art form. Combining aesthetic & surgical principles to recreate naturalness in hair transplants. ",
            /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
              fileName: "/app/applet/src/components/InfoSection.jsx",
              lineNumber: 139,
              columnNumber: 174
            }, void 0),
            /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
              fileName: "/app/applet/src/components/InfoSection.jsx",
              lineNumber: 139,
              columnNumber: 180
            }, void 0),
            /* @__PURE__ */ jsxDEV(Link, { to: "/gallery", children: "See their natural-looking results in our gallery." }, void 0, false, {
              fileName: "/app/applet/src/components/InfoSection.jsx",
              lineNumber: 140,
              columnNumber: 15
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/InfoSection.jsx",
            lineNumber: 139,
            columnNumber: 13
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/InfoSection.jsx",
          lineNumber: 134,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/InfoSection.jsx",
        lineNumber: 119,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/InfoSection.jsx",
      lineNumber: 117,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/InfoSection.jsx",
    lineNumber: 32,
    columnNumber: 5
  }, void 0);
};
const DrHumayun = "/assets/Dr_Humayun_Portrait-DZSjA15-.webp";
const SecondDoctor = "/assets/Dr_Shahrukh_Portrait-B0Ve5mbj.webp";
const doctors = [
  {
    id: "m-humayun-mohmand",
    name: "Dr. Humayun",
    fullName: "Dr. Mohammad Humayun Mohmand",
    title: "Founder & Medical Director",
    credentials: "MBBS · FRCS (Ed) · ABHRS · FISHRS · Dip. Aesthetic Medicine",
    experienceLine: "Private Practice Since 2001 · Cosmetic, Plastic & Hair Restorative Surgeon · Islamabad & Peshawar",
    image: DrHumayun,
    heroSummary: "Internationally recognized Cosmetic, Plastic, and Hair Restoration Surgeon with 23+ years in private surgical practice, Chair of the ISHRS Fellowship Training Committee, Past President of AAHRS, author of two international textbook chapters and 40+ peer-reviewed papers, and holder of US Patent 9,814,479.",
    shortBio: "As one of only 11 surgeons worldwide selected by the International Society of Hair Restoration Surgery (ISHRS) as a fellowship supervisor and mentor, Dr. Humayun Mohmand is an internationally recognized Plastic, Cosmetic, and Hair Restoration Surgeon with more than two decades of experience. He is a Fellow of the Royal College of Surgeons of Edinburgh (FRCS Ed), a Diplomate of the American Board of Hair Restoration Surgery (ABHRS), and a Fellow of the International Society of Hair Restoration Surgery (FISHRS). His career in hair restoration spans more than 20 years, with extensive experience in advanced hair restoration, natural hairline design, FUE and FUT techniques, and complex restoration of the scalp and facial hair. An active educator and contributor to the international hair-restoration community, Dr. Humayun has served as faculty and mentor for international training programs and has contributed to multiple international publications and scientific presentations. His practice is defined by meticulous planning, surgical precision, natural-looking results, and a patient-first approach to aesthetic and restorative surgery.",
    quickFacts: [
      {
        label: "Board Qualifications",
        value: "MBBS · FRCS (Ed) · ABHRS · FISHRS"
      },
      {
        label: "Medical Licenses",
        value: "GMC UK · PMDC · DHCA Dubai"
      },
      {
        label: "Innovation & Research",
        value: "US Patent 9,814,479 · 40+ Papers"
      },
      {
        label: "Global Leadership",
        value: "Chair ISHRS Fellowship · Past Pres. AAHRS"
      }
    ],
    journeyParagraphs: [
      "After graduating with an MBBS from Ayub Medical College (Peshawar University) in 1988, Dr. Mohammad Humayun Mohmand pursued specialist surgical training in the United Kingdom and obtained his FRCS from the Royal College of Surgeons of Edinburgh in 1996. Following his plastic surgery tenure in the UK, he established his private cosmetic, plastic, and hair restoration practice in Islamabad in 2001.",
      "Entering hair restoration at an early stage of modern follicular surgery, he presented his super-expansion technique at the ISHRS 10th Annual Meeting in Chicago (2002) and presented Follicular Unit Extraction (FUE) in South Asian patients at the 11th Annual Meeting in New York (2003). His clinical focus spans natural hairline design, temporal peak architecture, donor scar minimization, and complex restoration of the beard, moustache, eyebrows, and burn-scarred scalp.",
      "Alongside surgical practice, Dr. Humayun holds full specialist registrations with the General Medical Council (London), Pakistan Medical & Dental Council (Islamabad), and Dubai Healthcare City Authority, and serves actively on international live-surgery faculty rosters from Orlando and IMCAS Paris to ISHRS World Congresses."
    ],
    journey: "Dr. Mohammad Humayun Mohmand earned his MBBS in 1988 and FRCS (Ed) in 1996, practicing Plastic Surgery in the UK before establishing his private surgical setup in Pakistan in 2001. A pioneer in South Asian FUE and natural hairline design, he holds ABHRS and FISHRS honors, US Patent 9,814,479, two textbook chapters, and over 40 peer-reviewed publications.",
    missionVision: {
      heading: "Mission, Medical Education & National Policy Impact",
      paragraphs: [
        "Since starting private practice in 2001, Dr. Humayun has remained committed to Continuing Medical Education (CME), organizing affordable hands-on workshops across Pakistan in hair transplantation, applied facial anatomy, fillers, threads, and fat grafting.",
        "He founded the Academy of Aesthetic Medicine & Surgery Pakistan (2015) and hosted international conferences in Islamabad—bringing leading global faculty directly to young Pakistani physicians at their doorstep.",
        "As a Member of the Pakistan Senate and Chairman of the Senate Standing Committee on National Health Services Regulations & Services (2021), as well as a Governor of Bacha Khan Medical College and Mardan Medical Complex (2016–2019) and KP Health Policy Board Member (2019–2021), he championed ethical medical regulation and formal recognition of hair restoration as a medical specialty in Pakistan."
      ]
    },
    educationParagraphs: [
      "Dr. Humayun Mohmand earned his ABHRS Board Certification in 2010 and was awarded Fellowship of the International Society of Hair Restoration Surgery (FISHRS) in 2013, followed by a Diploma in Aesthetic Medicine from the American Academy of Aesthetic Medicine (USA) in 2015.",
      "An international examiner for the American Board of Hair Restoration Surgery since 2015 and former ABHRS Director (2020–2021), he currently chairs the ISHRS Fellowship Training Committee (2022–Present) and trains qualified physicians worldwide in surgeon-led hair restoration."
    ],
    education: "MBBS (1988), FRCS (Ed) (1996), ABHRS Diplomate (2010), FISHRS (2013), and Diploma in Aesthetic Medicine AAAM USA (2015). Full registration with GMC London, PMDC, and Dubai Healthcare City Authority.",
    qualifications: [
      {
        year: "1988",
        degree: "MBBS",
        institution: "Ayub Medical College, Abbottabad (Peshawar University, Pakistan)"
      },
      {
        year: "1996",
        degree: "FRCS (Ed)",
        institution: "Royal College of Surgeons of Edinburgh, United Kingdom"
      },
      {
        year: "2010",
        degree: "ABHRS Diplomate",
        institution: "American Board of Hair Restorative Surgeons, USA"
      },
      {
        year: "2013",
        degree: "FISHRS Fellowship",
        institution: "International Society of Hair Restoration Surgery, USA"
      },
      {
        year: "2015",
        degree: "Diploma in Aesthetic Medicine",
        institution: "American Academy of Aesthetic Medicine (AAAM), USA"
      }
    ],
    registrations: [
      {
        body: "General Medical Council (London)",
        license: "4466619",
        status: "Full Registration"
      },
      {
        body: "Pakistan Medical & Dental Council",
        license: "4300-N",
        status: "Full Registration"
      },
      {
        body: "Dubai Healthcare City Authority",
        license: "MS1511-16",
        status: "Healthcare Professional License"
      }
    ],
    milestones: [
      {
        period: "1988 – 1996",
        title: "MBBS & FRCS (Royal College of Surgeons of Edinburgh)",
        detail: "Graduated from Ayub Medical College (1988), trained in UK Plastic Surgery, and achieved FRCS (Ed) in 1996."
      },
      {
        period: "2001 – 2006",
        title: "Islamabad Practice, FUE Pioneer & Best Technique Award",
        detail: "Established private setup (2001), presented South Asian FUE in New York (2003), and won the Best Technique Award in San Diego (2006)."
      },
      {
        period: "2009 – 2016",
        title: "Surgeon of the Month, Academy Founder & Surgical Patent",
        detail: "Named ISHRS Surgeon of the Month (2009), certified ABHRS (2010) & FISHRS (2013), founded HRSP & AAMS, and patented Sundal Adson Brown forceps (US Patent 9,814,479)."
      },
      {
        period: "2018 – Present",
        title: "AAHRS President, Senate Health Chair & ISHRS Committee Chair",
        detail: "Published two textbook chapters (2018), served as AAHRS President (2018–2020) and Pakistan Senator (2021), and chairs the ISHRS Fellowship Training Committee (2022–Present)."
      }
    ],
    affiliations: [
      "Pakistan Association of Plastic Surgeons (PAPS — Joined 2002)",
      "International Society of Hair Restoration Surgery (ISHRS — Joined 2002; FISHRS 2013)",
      "Orlando Live Surgery Workshop (OLSW Faculty Member — Since 2004)",
      "American Association of Plastic Surgeons (AAPS — Joined 2007)",
      "Asian Association of Hair Restoration Surgeons (AAHRS — Joined 2011; President 2018–2020)",
      "American Academy of Aesthetic Medicine (AAAM — Joined 2012)",
      "Hair Restoration Society Pakistan (HRSP — Founder Elected President, 2014–2017)",
      "International Society of Aesthetic Plastic Surgery (ISAPS — Joined 2014)",
      "IMCAS Paris World Congress (Faculty & Chair — Since 2017)",
      "Member, Pakistan Senate & Chairman, Senate Standing Committee on NHS Regulations (2021)"
    ],
    honorsAndLeadership: {
      awardsAndPatent: [
        {
          date: "Oct 2006",
          title: "Best Technique Award — Natural Hairline & Temporal Peaks",
          detail: "Awarded in San Diego, California, USA for creation of natural-looking hairlines and temporal peaks."
        },
        {
          date: "Mar / Apr 2009",
          title: 'Elected "Surgeon of the Month" — ISHRS USA',
          detail: "Featured in Hair Transplant Forum International Journal (ISHRS), Vol. 19, No. 2."
        },
        {
          date: "Patent 9,814,479",
          title: "Patented Surgical Instrument: Sundal Adson Brown Forceps",
          detail: "US Patent No. 9,814,479 — practical surgical modification also published in JPRAS (April 2016)."
        }
      ],
      leadershipAndBoards: [
        {
          period: "2022 – Present",
          role: "Chair, Fellowship Training Committee",
          org: "International Society of Hair Restoration Surgery (ISHRS)"
        },
        {
          period: "2015 – Present",
          role: "Examiner (2015–Present) & Board of Directors (2020–2021)",
          org: "American Board of Hair Restoration Surgery (ABHRS)"
        },
        {
          period: "2018 – 2020",
          role: "Elected President & Board of Governors (2014–Present)",
          org: "Asian Association of Hair Restoration Surgeons (AAHRS)"
        },
        {
          period: "2018 – 2020",
          role: "Chair Basic Course (2019 & 2020) · Co-Chair (2018)",
          org: "ISHRS World Congress"
        },
        {
          period: "2015 – Present",
          role: "Founder & President",
          org: "Academy of Aesthetic Medicine & Surgery Pakistan"
        },
        {
          period: "2014 – 2017",
          role: "Founder & Elected President",
          org: "Hair Restoration Society Pakistan (HRSP)"
        },
        {
          period: "2021",
          role: "Member Pakistan Senate & Chairman, Senate Standing Committee",
          org: "National Health Services Regulations & Services, Pakistan"
        },
        {
          period: "2016 – 2021",
          role: "Board of Governors Mardan Medical Complex (2016–19) & KP Health Advisory Board (2019–21)",
          org: "Government of Khyber Pakhtunkhwa, Pakistan"
        },
        {
          period: "2002 – 2015",
          role: "Executive & Medical Advisory Boards; KOL & Trainer",
          org: "NESCOM Hospital Islamabad (2002–08) · Lexington International USA (2002–10) · ISHRS Core Curriculum (2008–12) · Anteis Switzerland (2012–15)"
        }
      ]
    },
    academicArchive: {
      books: [
        {
          year: "2018",
          chapterTitle: "Chapter 13: When and How to Restore Temple Recession",
          bookTitle: "Practical Aspects of Hair Transplantation in Asians (Pathomvanich D, Imagawa K, Editors)",
          publisher: "Springer · ISBN: 978-4-431-56547-5-55 · pp. 521–534",
          authors: "Dr. Mohmand MH, Dr. Ahmad M"
        },
        {
          year: "2018",
          chapterTitle: "Closure Techniques",
          bookTitle: "Hair Transplantation, 6th Edition (Unger & Shapiro, Editors)",
          publisher: "CRC Press, UK · ISBN: 978-149875483-X / 978-1498754811",
          authors: "Dr. Mohmand MH, Dr. Ahmad M"
        }
      ],
      publications: [
        {
          year: "2023",
          title: "Effects of Dietary Counselling on Anthropometric Measurements of Liposuction Patients",
          authors: "Jehan A, Mohmand H, Bushra S, Sajid S, Jehan T, Kashif S",
          journal: "J Liaquat Univ Med Health Sci, April 11, 2023; 1–8"
        },
        {
          year: "2023",
          title: "Effects of Dietary Counselling on Lipid Profile Among Liposuction Patients",
          authors: "Jehan A, Ahmed Z, Kashif S, Liaqat S, Mohmand H",
          journal: "J Pak Med Assoc, Vol. 73, No. 2; 245–248"
        },
        {
          year: "2021",
          title: "In Loving Memory: Muhammad Ahmad, MD",
          authors: "Mohammad Humayun Mohmand",
          journal: "Hair Transplant Forum International, July 2021; 31(4): 152–153"
        },
        {
          year: "2020",
          title: "Vertical vs Horizontal Scalp Mobility: What to Assess?",
          authors: "Dr. Mohmand MH, Ahmad M",
          journal: "Journal of Cosmetic Dermatology, Vol. 20, Issue 6"
        },
        {
          year: "2020",
          title: "Anxiety and Hair Restoration",
          authors: "Ahmad M, Dr. Mohmand MH",
          journal: "American Journal of Cosmetic Surgery (Accepted 2020)"
        },
        {
          year: "2020",
          title: "Dual Plane Thread Lift: An Innovation Technique for Longer Effects",
          authors: "Dr. Mohmand MH, Ahmad M, Javaid A",
          journal: "Pulsus J Surg Res, 2020; Vol. & Issue S(3)"
        },
        {
          year: "2020",
          title: "Use of Nitroglycerin in Hair Restoration: A Case Report",
          authors: "Dr. Mohmand MH, Ahmad M",
          journal: "Hair Transplant Forum International, 2020; DOI: 10.33589/"
        },
        {
          year: "2020",
          title: "A New Comprehensive Classification of Hair Transection",
          authors: "Ahmad M, Dr. Mohmand MH",
          journal: "Journal of Cosmetic Dermatology, 2020; 20(2): 0–5 (DOI: 10.1111/jocd.13524)"
        },
        {
          year: "2020",
          title: "Pain Perception of a New Ahmad-Humayun Solution for Local Anaesthesia in Hair Transplantation: One Step Ahead",
          authors: "Mohmand MH, Ahmad M, Jabeen M",
          journal: "Journal of Cosmetic Dermatology, 2020; 00: 1–6 (DOI: 10.1111/jocd.13442)"
        },
        {
          year: "2020",
          title: "Profilometry in Rhinoplasty: The Use of Gadgets",
          authors: "Dr. Mohmand MH, Ahmad M",
          journal: "Journal of Cosmetic Dermatology, 2020; 00: 1–2 (DOI: 10.1111/jocd.1337)"
        },
        {
          year: "2020",
          title: "Effect of Hair Restoration Surgery on Scalp Sensitivity",
          authors: "Ahmad M, Dr. Mohmand MH",
          journal: "Journal of Cosmetic Dermatology, 2020; 00: 1–5 (DOI: 10.1111/jocd.13326)"
        },
        {
          year: "2020",
          title: "Transection Rate at Different Areas of Scalp During Follicular Unit Extraction/Excision (FUE)",
          authors: "Dr. Mohmand MH, Ahmad M",
          journal: "Journal of Cosmetic Dermatology, 2020; 14(7): 1705–1708 (DOI: 10.1111/jocd.13191)"
        },
        {
          year: "2020",
          title: "Revised NPRT System for Male and Female Hair Loss Classification: A Step Forward",
          authors: "Ahmad M, Dr. Mohmand MH",
          journal: "Hair Transplant Forum International, 2020; 30(3): 81–84 (DOI: 10.33589/30.3.81)"
        },
        {
          year: "2020",
          title: "Technical Tip: Designing Using the Prayer Marks",
          authors: "Dr. Mohmand MH, Ahmad M",
          journal: "Hair Transplant Forum International, 2020; 30(2): 49 (DOI: 10.33589/30.2.49)"
        },
        {
          year: "2019",
          title: "Battle of the Punches: Comparison of Transection Rates of Different Punches During FUE",
          authors: "Dr. Muhammad Humayun Mohmand, Muhammad Ahmad MD",
          journal: "Journal of Cosmetic Dermatology, 2019; 18(6): 1837–1840 (DOI: 10.1111/jocd.12957)"
        },
        {
          year: "2019",
          title: "Transection Rate at Different Areas of Scalp During FUE",
          authors: "Muhammad Ahmed, M Humayun Mohmand",
          journal: "Journal of Cosmetic Dermatology, 2019; Vol. 19, Issue 7"
        },
        {
          year: "2019",
          title: "Effect of Surgeon Workload on Rate of Transection During Follicular Unit Excision/Extraction (FUE)",
          authors: "Muhammad Ahmed, M Humayun Mohmand",
          journal: "Journal of Cosmetic Dermatology, 2019; 00: 1–5 (DOI: 10.1111/jocd.13078)"
        },
        {
          year: "2019",
          title: "Influence of Needle Size & Injection Angle on the Distribution Pattern of Facial Soft Tissue Fillers",
          authors: "Pavicic T, Mohmand MH, Yankova M, Schenck TL, Frank K, Freytag DL, Green JB, Hamade H, Cassuto D, Cotofona S",
          journal: "Journal of Cosmetic Dermatology, 2019; 00: 1–7"
        },
        {
          year: "2019",
          title: "Bi-Planer Thread Lift: An Innovation",
          authors: "Dr. Mohmand MH, Dr. Ahmad M",
          journal: "PRIME Journal, 2019 (Accepted)"
        },
        {
          year: "2019",
          title: "Technical Tip: Hairline Designing – Use of Prayer Marks",
          authors: "Dr. Mohmand MH, Dr. Ahmad M",
          journal: "Hair Transplant Forum International, 2019 (Accepted)"
        },
        {
          year: "2019",
          title: "Osteoplasty in Rhinoplasty",
          authors: "Dr. Mohmand MH, Dr. Ahmad M",
          journal: "Journal of Plastic, Reconstructive & Aesthetic Surgery (UK), 2019 (Accepted)"
        },
        {
          year: "2019",
          title: "Use of Nitroglycerin in Hair Restoration: A Case Report",
          authors: "Dr. Mohmand MH, Dr. Ahmad M",
          journal: "World Journal of Plastic Surgery, 2019 (Accepted)"
        },
        {
          year: "2019",
          title: "Occipital Hairline: A Forgotten Area",
          authors: "Dr. Ahmad M, Dr. Mohmand MH",
          journal: "Journal of Cosmetic Dermatology, 2019; 18: 1422–1423 (DOI: 10.1111/jocd.12816)"
        },
        {
          year: "2019",
          title: "Analysis of the Changes in Scalp Hair Angles: In Vivo and In Vitro Comparison Before and After Tumescence",
          authors: "Muhammad Ahmad MD, Mohammad Humayun Mohmand FRCS",
          journal: "Journal of Cosmetic Dermatology, Vol. 18, Issue 1"
        },
        {
          year: "2019",
          title: "Do You Wear a Mask in Operating Room? A Survey Among 200 Plastic Surgeons",
          authors: "Dr. Ahmad M, Dr. Mohmand MH, Ahmad T",
          journal: "World Journal of Plastic Surgery, 2019; 8(1): 1–4"
        },
        {
          year: "2018",
          title: "The Use of Steroid Injections to Minimize Post-Operative Periorbital Oedema After Cosmetic Rhinoplasty",
          authors: "Dr. Mohmand MH, Dr. Ahmad M",
          journal: "PRIME Journal, 2018; 8(6): 70–73"
        },
        {
          year: "2018",
          title: "Effect of Follicular Unit Extraction on Donor Hair Density",
          authors: "Dr. Mohmand MH, Dr. Ahmed M",
          journal: "World Journal of Plastic Surgery, 2018; 7(2)"
        },
        {
          year: "2017",
          title: "Hairline Designing: A Wall Mirror Simple Solution to a Critical Problem",
          authors: "Dr. Ahmad M, Dr. Mohmand MH",
          journal: "American Journal of Cosmetic Surgery, 2017; 35(3): 56–58 (DOI: 10.1177/0748806817740203)"
        },
        {
          year: "2017",
          title: "Use of Vibration Anaesthesia in Hair Restoration Surgery",
          authors: "Dr. Ahmed M, Dr. Mohmand MH",
          journal: "Journal of Pakistan Association of Dermatologists, 2017; 27(3): 247–251"
        },
        {
          year: "2017",
          title: "Extended Hair Restoration: Combination of Two Techniques",
          authors: "Dr. Ahmed M, Dr. Mohmand MH",
          journal: "Journal of Plastic & Reconstructive Surgery USA, 2017; 3(2): 9 (DOI: 10.4172/2472-1095.100032)"
        },
        {
          year: "2017",
          title: "An Innovative Way to Minimize the Complications of Filler Injection",
          authors: "Dr. Mohmand MH, Dr. Ahmed M, Dr. Javaid A",
          journal: "PRIME Journal, 2017; 7(6): 34–36"
        },
        {
          year: "2017",
          title: "Clinical Significance of Vibration Anaesthesia on Reducing Pain",
          authors: "Dr. Ahmed M, Dr. Mohmand MH",
          journal: "Annals of Dermatological Research, 2017; 1: 001–005"
        },
        {
          year: "2016",
          title: "Pre-Operative Estimation of Scalp Mobility for Strip Harvest",
          authors: "Dr. Mohmand MH, Dr. Mohammad Ahmad",
          journal: "Hair Transplant Forum International, Sept/Oct 2016: 198–199"
        },
        {
          year: "2016",
          title: "The Humayun-Adson-Brown Forceps: A New Practical Modification",
          authors: "Dr. Mohammad Ahmad, Dr. Mohmand MH",
          journal: "Journal of Plastic, Reconstructive & Aesthetic Surgery, April 2016: e193–e194"
        },
        {
          year: "2016",
          title: "Limitations of Implanters in Hair Restoration",
          authors: "Ahmad M, Dr. Mohmand MH",
          journal: "Hair Transplant Forum International, USA 2016; 26(3): 110–111 (DOI: 10.33589/26.3.0110)"
        },
        {
          year: "2015",
          title: "Nerve Blocks vs Subcutaneous Injections: Comparison of Pain Levels in Hair Transplant Surgery",
          authors: "Ahmad M, Dr. Mohmand MH",
          journal: "Pakistan Journal of Plastic Surgery (PAPS), 2015; 4(1): 19–22"
        },
        {
          year: "2014",
          title: "Component Rhinoplasty",
          authors: "Dr. Mohmand MH, Ahmad M",
          journal: "World Journal of Plastic Surgery, Iran 2014; 3(1): 18–23 (PMID: 25489519, PMCID: PMC4236976)"
        },
        {
          year: "2013",
          title: "Follicular Unit Transplantation: Comparison of Three Cutting Techniques",
          authors: "Dr. Mohammad Ahmad, Dr. Mohmand MH",
          journal: "Hair Transplant Forum International, May/June 2013: 94–95"
        },
        {
          year: "2013",
          title: "Tissue Expansion and Hair Restoration",
          authors: "Dr. Mohammad Ahmad, Dr. Mohmand MH",
          journal: "Hair Transplant Forum International, March/April 2013: 50–51"
        },
        {
          year: "2013",
          title: "Follicular Unit Extraction: A New Armamentarium for Hair Restorative Surgeon",
          authors: "Ahmad M, Ahmad N, Dr. Mohmand MH",
          journal: "Journal of Pakistan Association of Dermatologists, 2013; 23(2): 194–197"
        },
        {
          year: "2013",
          title: "Views of College Students on Plastic Surgery",
          authors: "Ahmad M, Ahmad N, Dr. Mohmand MH",
          journal: "World Journal of Plastic Surgery, 2013; 2(2): 104–110"
        },
        {
          year: "2013",
          title: "Periareolar Extra-Glandular Breast Augmentation",
          authors: "Dr. Mohmand MH, Ahmad M, Ahmad N",
          journal: "World Journal of Plastic Surgery, 2013; 2(2): 87–92"
        },
        {
          year: "2013",
          title: "Vacuum Assisted Closure (VAC) at Home: Developing a New Concept",
          authors: "Ahmad M, Ahmad N, Dr. Mohmand MH",
          journal: "World Journal of Plastic Surgery, 2013; 2(2): 87–92"
        },
        {
          year: "2012",
          title: "Vacuum Assisted Closure (VAC) in Children",
          authors: "Ahmad M, Ahmad N, Dr. Mohmand MH",
          journal: "Pakistan Journal of Plastic Surgery, Vol. 1, No. 1, March 2012"
        },
        {
          year: "2005",
          title: "Angle of Curvature of Hair Shaft: An Important Factor in Natural Looking Hair Line",
          authors: "Dr. Mohammad Humayun Mohmand MBBS, FRCS",
          journal: "ESHRS Journal, Vol. 5, No. 2, pp. 6–7, Winter 2005"
        },
        {
          year: "2002",
          title: "Neurothekeoma in a Burned Hand",
          authors: "Mr. M H Mohmand, Mr. J Morris",
          journal: "Plastic & Reconstructive Surgery Journal, Vol. 110, No. 4, Sept 2002"
        },
        {
          year: "2002",
          title: "Role of Travel Pillow in Hair Transplant Surgery",
          authors: "Mr. M H Mohmand, Mr. A S Toor",
          journal: "Plastic & Reconstructive Surgery Journal, Vol. 110, 2002"
        },
        {
          year: "2002",
          title: "Double U Plasty for Nipple Areola Complex in Burns Patients",
          authors: "Mr. M H Mohmand, Mr. A Nassan",
          journal: "Plastic & Reconstructive Surgery Journal, Vol. 110, No. 6, July 2002"
        },
        {
          year: "2001",
          title: "Fine Bone Rasp in Unusual Places",
          authors: "Mr. M H Mohmand, Mr. A Wilmhurst",
          journal: "British Journal of Plastic Surgery, 2001; 00: 1"
        },
        {
          year: "2001",
          title: "Home Inflation of Tissue Expanders: A Safe and Reliable Alternative",
          authors: "Mr. M H Mohmand, Mr. G Sterne, Mr. D Gower",
          journal: "British Journal of Plastic Surgery, Oct 2001; Vol. 54, No. 7: 610–614"
        },
        {
          year: "1999",
          title: "Dilute Adrenaline Infiltration and Reduced Blood Loss in Reduction Mammoplasty",
          authors: "Thomas SS, Srivastava S, Nancarrow JD, Mohmand MH",
          journal: "Annals of Plastic Surgery, Aug 1999; 43(2): 127–131"
        },
        {
          year: "1997",
          title: "Use of Antibiotics in Sharply Cut / Lacerated Hand Injuries (Clinical Trial)",
          authors: "Mohmand MH, Titley OG, Sterne G, Nancarrow JD",
          journal: "Randomized Trial Comparing Irrigation Alone vs Systemic Antibiotics within 24 hrs of Injury"
        }
      ],
      presentations: [
        { date: "Sept 2023", title: "Hair Loss in Females: A Challenge?", venue: "Advance Hair Loss Management Workshop, Islamabad, Pakistan" },
        { date: "Sept 2023", title: "A Pill to Fight the Monster: Hair Loss!", venue: "Advance Hair Loss Management Workshop, Islamabad, Pakistan" },
        { date: "Aug 2023", title: "Dimple Creation: Micro-Liposuction Is a Simple & Versatile Solution", venue: "World Congress, Athens, Greece" },
        { date: "Feb 2023", title: "Pan-Facial Structural Rejuvenation with Fillers Using Different Points in Face", venue: "PAPS Annual Meeting, Bahawalpur, Pakistan" },
        { date: "Oct 2022", title: "Donor Planning & Safety FUE: The Conflict of Interest", venue: "ISHRS World Congress, Panama" },
        { date: "Oct 2022", title: "Role of Linear Scar Strip Excision in the World of Follicular Unit Excision: The Future", venue: "ISHRS World Congress, Panama" },
        { date: "Sept 2022", title: "Mesh Threads — A Way Forward in Non-Surgical Face Lift", venue: "ISAPS World Congress, Istanbul, Turkey" },
        { date: "June 2022", title: "The Power of Mesh Scaffolding: New Era of Thread-Lifting", venue: "London, United Kingdom" },
        { date: "Dec 2021", title: "Linear Scar Strip Surgery in the World of FUE", venue: "HRSP Annual Conference, Pakistan" },
        { date: "Jan 2021", title: "Important Factors in Making a Natural Looking Hair Transplant", venue: "IMCAS World Congress, Paris, France" },
        { date: "Jan 2020", title: "Faculty and Chair — IMCAS World Congress", venue: "IMCAS, Paris, France" },
        { date: "Nov 2019", title: "Chair, Basic Course — Hair Restoration World Congress", venue: "ISHRS World Congress, Bangkok, Thailand" },
        { date: "Aug 2019", title: "Webinar: How to Prevent Intravascular Complication in Filler Injection", venue: "Canadian Board of Aesthetic Medicine" },
        { date: "June 2019", title: "Faculty — Live Surgery Workshop Europe FUE", venue: "Manchester, United Kingdom" },
        { date: "Feb 2019", title: "Workshop on Dual Plane Thread Lift", venue: "IMCAS, Paris, France" },
        { date: "Oct 2018", title: "Co-Chair, Basic Course ISHRS", venue: "ISHRS World Congress, Los Angeles, USA" },
        { date: "Mar 2018", title: "Bergamo 6th Rhinoplasty Course (Faculty/Participation)", venue: "Bergamo, Italy" },
        { date: "Feb 2018", title: "Piezoelectric Rhinoplasty and Live Surgery", venue: "PAPSCON 2018, Lahore, Pakistan" },
        { date: "Feb 2018", title: "Dual Plane Thread Lift — Cones and Cogs Together", venue: "IMCAS, Paris, France" },
        { date: "Nov 2017", title: "Intravascular Complications and Their Prevention", venue: "International Society of Dermatological Surgery, Bangkok, Thailand" },
        { date: "Jan 2017", title: "Role of Doppler in Preventing Blindness in Fillers", venue: "IMCAS, Paris, France" },
        { date: "Nov 2016", title: "Master Trainer: Silhouette Soft & Ellanse Filler (1st Hands-on Workshop)", venue: "Islamabad, Pakistan" },
        { date: "Oct 2016", title: "Impact of FUE Harvest on Donor Area", venue: "24th Annual Meeting ISHRS, Chicago, USA" },
        { date: "Oct 2015", title: "Is Knife Out of Date Today?", venue: "23rd Annual Meeting ISHRS, Chicago, USA" },
        { date: "Mar 2015", title: "Is Knife Giving Way to the Needle?", venue: "PAPS Annual Conference, Karachi, Pakistan" },
        { date: "Feb 2015", title: "State of the Art Lecture: Full Face Approach for Rejuvenation", venue: "International Aesthetic Lecture" },
        { date: "Oct 2014", title: "Moderator Presentation on Potpourri", venue: "22nd Annual Scientific Meeting ISHRS, Kuala Lumpur, Malaysia" },
        { date: "Sept 2014", title: "The Art of Natural Looking Hair Transplant: Temporal Peaks & Fronto-Temporal Angles", venue: "22nd Biennial Congress of ISAPS, Rio de Janeiro, Brazil" },
        { date: "Oct 2013–14", title: "Training Workshops on Silhouette Soft Thread Lift", venue: "Quarterly Workshops — Islamabad, Lahore & Karachi, Pakistan" },
        { date: "Jan 2013", title: "Subglandular Circumareolar Breast Augmentation & Conchal Cartilage Graft Post-SMR", venue: "IMCAS Annual Congress, Paris, France" },
        { date: "Dec 2012", title: "Conchal Cartilage Graft in Secondary Post-SMR Nasal Support & Peri-Areolar Augmentation", venue: "PAPS Conference, Karachi, Pakistan" },
        { date: "July 2012", title: "Modelis Filler Live Demonstration Workshop", venue: "PAPS Conference, Karachi, Pakistan" },
        { date: "May 2012", title: "Type VI & VII MPB: A Challenge", venue: "1st Annual Meeting AAHRS, Seoul, South Korea" },
        { date: "Sept 2011", title: "Type VI & VII MPB, Temporal Peaks & Reducing Donor Area Visibility (3 Papers)", venue: "19th Annual Scientific Meeting ISHRS, Anchorage, AK, USA" },
        { date: "June 2011", title: "The Art of Natural Looking Hair Transplant Surgery", venue: "1st Annual Meeting AAHRS, Bangkok, Thailand" },
        { date: "Mar 2011", title: "Facial Hair Transplant", venue: "17th Annual Live Surgery Workshop ISHRS, Orlando, FL, USA" },
        { date: "Oct 2010", title: "Effect of Ethnic Origin in Facial Framing", venue: "18th Annual Scientific Meeting ISHRS, Boston, MA, USA" },
        { date: "Aug 2010", title: "Minimal Visible Donor Scar in Hair Restoration Surgery", venue: "4th Brazilian Congress of Hair Restoration Surgery, Belo Horizonte, Brazil" },
        { date: "Apr 2010", title: "Minimizing the Donor Scar", venue: "16th Annual Live Surgery Workshop ISHRS, Orlando, FL, USA" },
        { date: "Mar 2010", title: "Art of Designing a Youthful Hairline, 3-D Lipo-Sculpture & Mammary Implants", venue: "15th Joint Conference PAPS & PSSH, Murree, Pakistan" },
        { date: "Apr 2009", title: "Objective Evaluation of Improvement of Self Esteem in Hair Restoration", venue: "14th Annual Meeting OLSW, Orlando, FL, USA" },
        { date: "Apr 2008", title: "Cosmetic Closure of Donor Area (Trichophytic Scar Closure)", venue: "14th Annual Meeting OLSW, Orlando, FL, USA" },
        { date: "Sept 2007", title: "Type VII Male Pattern Baldness and Challenges to a Surgeon", venue: "15th Annual Meeting ISHRS, Las Vegas, USA" },
        { date: "Mar 2007", title: "Important Factors in Creating Temporal Peaks and Fronto-Temporal Angles", venue: "13th Annual Meeting OLSW, Orlando, FL, USA" },
        { date: "May 2006", title: "Wedge Closure: Donor Scar Visibility and Width of the Strip", venue: "9th Annual Congress & Live Surgery Workshop, Zurich, Switzerland" },
        { date: "Apr 2006", title: "Tumescent Local Anaesthesia Liposuction", venue: "Annual Meeting PAPS, Peshawar, Pakistan" },
        { date: "Mar 2006", title: "Natural Looking Hair Line Design and Level of Hair Line", venue: "XII Annual Meeting OLSW, Orlando, FL, USA" },
        { date: "Nov 2005", title: "Conduct Workshop on Barbed Thread Lift (1st Thread Lift Workshop in Pakistan)", venue: "Karachi, Pakistan" },
        { date: "Aug 2005", title: "Hair Curvature: An Important Factor in Natural Looking Hair Line", venue: "ISHRS Annual Meeting, Sydney, Australia" },
        { date: "June 2005", title: "Artistry in Hair Line & Angle of Curvature", venue: "ESHRS Annual Meeting, Brussels, Belgium" },
        { date: "Mar 2005", title: "Donor Area Evaluation", venue: "XI Annual Meeting OLSW, Orlando, FL, USA" },
        { date: "Feb 2005", title: "Composite Reduction Rhinoplasty & Complications of Hair Transplant Surgery", venue: "Pakistan Association of Plastic Surgeons, Islamabad, Pakistan" },
        { date: "Jan 2004", title: "Art & History of Hair Transplant Surgery", venue: "PAPS Annual Meeting, Hyderabad, Pakistan" },
        { date: "Sept 2003", title: "Follicular Extraction Technique in South Asians", venue: "11th Annual Meeting ISHRS, New York, USA" },
        { date: "Oct 2002", title: "Super Expansion Technique in Hair Transplant Surgery", venue: "10th Annual Meeting ISHRS, Chicago, USA" },
        { date: "1999", title: "Tissue Expansion: Improving the Patient Lot", venue: "British Association of Plastic Surgeons (BAPS), London, UK" },
        { date: "1998", title: "Tissue Expansion at Home", venue: "Frank Court Meeting, Wordsley Hospital, West Midlands, UK" },
        { date: "1992", title: "Trichobezoar (Case Report)", venue: "Post Graduate Clinico-Pathological Conference, Abbottabad, Pakistan" }
      ],
      cmeCourses: [
        { date: "Mar 2017", title: "Fellowship: Bergamo Secondary Rhinoplasty", location: "Bergamo, Italy" },
        { date: "Nov 2016", title: "Fellowship: Rhinoplasty", location: "Cairo, Egypt" },
        { date: "Oct 2016", title: "ISAPS 2016 Congress", location: "Kyoto, Japan" },
        { date: "Oct 2015", title: "ECAMS International Congress & Silhouette Soft World Expert Congress", location: "Nice, France & Barcelona, Spain" },
        { date: "Mar 2015", title: "Dallas Rhinoplasty & Facelift Course with Cadaveric Dissection", location: "Dallas, Texas, USA" },
        { date: "Aug 2014", title: "Diploma in Aesthetic Medicine", location: "American Academy of Aesthetic Medicine (AAAM), USA" },
        { date: "Feb 2014", title: "Certificate: Trainer in Filler Injection", location: "Expert Now Academy, ANTEIS HQ, Geneva, Switzerland" },
        { date: "Oct 2013", title: "Certificate in Aesthetic Medicine", location: "American Academy of Aesthetic Medicine (AAAM), USA" },
        { date: "Jan 2013", title: "Advance Training in Silhouette Soft", location: "Paris, France" },
        { date: "Jun 2012", title: "Certificate in Stem Cells Fat Injection", location: "United Arab Emirates" },
        { date: "Mar 2012", title: "Advance Training in Deep Filler", location: "Bangkok, Thailand" },
        { date: "Nov 2009", title: "Advance Training in Vaser-Liposuction", location: "Capri, Italy" },
        { date: "Nov 2007", title: "Advance Training in Vibro-Liposuction", location: "Brussels, Belgium" },
        { date: "May 2007", title: "Training Course in Facial Rejuvenation", location: "Bangkok, Thailand" },
        { date: "Nov 2004", title: "Advance Training — Thread Lift (Barbed Wires)", location: "United States of America" },
        { date: "Nov 2003", title: "Advance Laser Training", location: "Florence, Italy" },
        { date: "Mar 2003", title: "Dallas Rhinoplasty & Face Lift Course", location: "Dallas, Texas, USA" },
        { date: "Oct 2002", title: "Advance Hair Restorative Course", location: "Chicago, USA" },
        { date: "Jun 2000", title: "BAPS Advance Burns Course", location: "Bristol, United Kingdom" },
        { date: "May 2000", title: "Laser Annual Meeting & Head & Neck Oncology Course", location: "Birmingham & Newcastle, UK" },
        { date: "Oct 1999", title: "Endoscopic Plastic Surgery Course", location: "Ninewells Hospital, Dundee, UK" },
        { date: "Dec 1998", title: "BAPS Winter Meeting & Facial Rejuvenation Course", location: "Royal College of Surgeons, London, UK" },
        { date: "Sept–Oct 1998", title: "Canniesburn Flap Course (Glasgow) & A-O Mini-Fragment Hand Course", location: "Glasgow & Derby, UK" },
        { date: "Jun 1998", title: "ATLS Course", location: "North Staffordshire Royal Infirmary, Stoke-on-Trent, UK" },
        { date: "Oct–Dec 1997", title: "Advanced Course in Aesthetic Plastic Surgery & Flap/Winter Meetings", location: "Glasgow & London, UK" },
        { date: "Apr–Jul 1997", title: "Hand Trauma & Peripheral Nerve Surgery, Severe Burns & Breast UAL Courses", location: "Sheffield, Newcastle & London, UK" },
        { date: "Mar–Nov 1996", title: "Northwick Park Micro-Surgical Workshop, Hypospadias & Limb Trauma Management", location: "London & Midlands, UK" }
      ]
    },
    specialties: [
      {
        title: "FUE Hair Transplantation",
        detail: "Individual follicular unit extraction with minimal donor transection and natural high-density hairlines.",
        to: "/service/follicular-unit-extraction"
      },
      {
        title: "FUT Strip & Hybrid Restoration",
        detail: "Trichophytic donor closure and combined FUT + FUE planning for advanced male & female pattern loss.",
        to: "/service/linear-strip-excision-fut"
      },
      {
        title: "Facial, Eyebrow & Scar Restoration",
        detail: "Precision restoration of beard, moustache, eyebrows, temple peaks, and burn-scarred scalp areas.",
        to: "/services"
      },
      {
        title: "ISHRS Fellowship Training",
        detail: "Accredited hands-on mentorship under the Chair of the ISHRS Fellowship Training Committee in Islamabad.",
        to: "/fellowship"
      }
    ],
    beforeImage: ChWajahatAfter$1,
    afterImage: ChWajahatBefore$1,
    caseId: "wajahat-ch",
    casePatientName: "Ch. Wajahat",
    caseGrafts: "3,571 Grafts · FUE Dense-Pack",
    caseStudy: "A 26-year-old patient underwent a 3,571-graft FUE dense-pack procedure to restore a high hairline and enhance thinning frontotemporal areas."
  },
  {
    id: "dr-shahrukh",
    name: "Dr. Shahrukh",
    fullName: "Dr. Shahrukh Mohmand",
    title: "Hair Transplant Specialist",
    credentials: "MBBS · FCPS (Plastic Surgery) · ISHRS Associate",
    experienceLine: "Plastic & Hair Restoration Surgeon · Islamabad & Peshawar",
    image: SecondDoctor,
    heroSummary: "Fellow of the College of Physicians and Surgeons of Pakistan (FCPS) in Plastic Surgery, bringing formal reconstructive training and modern FUE precision to natural hairline design and aesthetic restoration.",
    shortBio: "Dr. Shahrukh Mohmand is a Plastic and Reconstructive Surgeon specializing in aesthetic surgery and hair restoration. He is a Fellow of the College of Physicians and Surgeons of Pakistan (FCPS), a member of the Pakistan Association of Plastic Surgeons (PAPS) and ICOPLAST, and an Associate Member of the International Society of Hair Restoration Surgery (ISHRS) and the Hair Restoration Society of Pakistan (HRSP). An active national and international speaker, Dr. Shahrukh has presented at leading professional conferences. His clinical interests include hair restoration, hairline design, and aesthetic plastic surgery, with a focus on precision, natural-looking results, and individualized patient care. Combining formal training in plastic and reconstructive surgery with specialized expertise in hair restoration, he brings a contemporary, surgeon-led approach to aesthetic medicine and surgical care.",
    quickFacts: [
      {
        label: "Specialist Degree",
        value: "FCPS (Plastic Surgery)"
      },
      {
        label: "Medical Societies",
        value: "ISHRS · PAPS · ICOPLAST · HRSP"
      },
      {
        label: "Clinical Focus",
        value: "FUE & Natural Hairline Design"
      },
      {
        label: "Practice Philosophy",
        value: "Surgeon-Led Individualized Care"
      }
    ],
    journeyParagraphs: [
      "As a second-generation Plastic Surgeon, Dr. Shahrukh Mohmand grew up alongside clinical and reconstructive practice, developing an early appreciation for the anatomical precision, surgical discipline, and artistry behind natural outcomes.",
      "He pursued specialist training in Plastic and Reconstructive Surgery, earning his Fellowship of the College of Physicians and Surgeons of Pakistan (FCPS) while building comprehensive experience across reconstructive, aesthetic, and microsurgical disciplines.",
      "Today, he practices as a Plastic and Hair Restoration Surgeon at HTI, combining plastic surgery principles with modern hair restoration techniques alongside active national and international academic presentations and research publications."
    ],
    journey: "As a second-generation Plastic Surgeon, Dr. Shahrukh Mohmand was introduced to the world of reconstructive and aesthetic surgery from an early stage. Growing up around surgical practice, he developed an appreciation for the precision, discipline, and artistry that define the specialty. He pursued his own path in Plastic and Reconstructive Surgery, completing his specialist training and FCPS while gaining broad experience across reconstructive, aesthetic, and surgical disciplines. Today, he practices as a Plastic and Hair Restoration Surgeon, combining the principles of plastic surgery with a specialized focus on natural, refined aesthetic outcomes. His journey has also extended beyond the operating room into academic medicine and professional education, with national and international presentations, research publications, and continued engagement with the global plastic surgery and hair restoration community.",
    educationParagraphs: [
      "Dr. Shahrukh Mohmand holds his FCPS in Plastic Surgery from the College of Physicians and Surgeons of Pakistan and is an active member of the Pakistan Association of Plastic Surgeons (PAPS) and ICOPLAST.",
      "In dedicated hair restoration, he serves as an Associate Member of both the International Society of Hair Restoration Surgery (ISHRS) and the Hair Restoration Society of Pakistan (HRSP).",
      "A regular speaker at national and international conferences and contributor to peer-reviewed publications, he focuses on evidence-based hairline design, meticulous donor stewardship, and contemporary FUE restoration."
    ],
    education: "Dr. Shahrukh Mohmand is a Fellow of the College of Physicians and Surgeons of Pakistan (FCPS) in Plastic Surgery. He is a member of the Pakistan Association of Plastic Surgeons (PAPS) and ICOPLAST, and an Associate Member of the International Society of Hair Restoration Surgery (ISHRS) and the Hair Restoration Society of Pakistan (HRSP). His areas of expertise include aesthetic plastic surgery, hair restoration, hairline design, and contemporary surgical approaches to achieving natural-looking results. His practice is guided by meticulous planning, surgical precision, and an individualized approach to each patient. An active national and international speaker, Dr. Shahrukh has presented at professional conferences and contributed to multiple international publications. He remains committed to continued education and advancing his practice through contemporary techniques, evidence-based medicine, and international collaboration.",
    milestones: [
      {
        period: "Specialist Training",
        title: "FCPS — Plastic & Reconstructive Surgery",
        detail: "Completed formal residency and fellowship certification with broad reconstructive and aesthetic surgical experience."
      },
      {
        period: "Societies",
        title: "PAPS, ICOPLAST, ISHRS & HRSP",
        detail: "Active member across national and international plastic surgery and hair restoration medical bodies."
      },
      {
        period: "Academic Work",
        title: "Conference Speaker & Researcher",
        detail: "Presented clinical papers at national and international conferences and contributed to surgical publications."
      },
      {
        period: "Clinical Focus",
        title: "Contemporary FUE & Hairline Architecture",
        detail: "Tailored graft distribution and natural hairline transitions across frontal, midscalp, and crown zones."
      }
    ],
    affiliations: [
      "College of Physicians and Surgeons of Pakistan (FCPS — Plastic Surgery)",
      "International Society of Hair Restoration Surgery (ISHRS Associate Member)",
      "Pakistan Association of Plastic Surgeons (PAPS)",
      "International Confederation of Plastic Surgery Societies (ICOPLAST)",
      "Hair Restoration Society of Pakistan (HRSP)"
    ],
    specialties: [
      {
        title: "FUE Density & Crown Restoration",
        detail: "Single-session high-density FUE planning covering frontal, midscalp, and crown restoration.",
        to: "/service/follicular-unit-extraction"
      },
      {
        title: "Natural Hairline Design",
        detail: "Age-appropriate, micro-irregular hairline geometry shaped through plastic surgery facial proportions.",
        to: "/service/follicular-unit-extraction"
      },
      {
        title: "Hybrid & Regenerative Therapies",
        detail: "Comprehensive medical and surgical restoration including PRP and regenerative hair support.",
        to: "/services"
      },
      {
        title: "Aesthetic Plastic Surgery",
        detail: "Surgeon-led individualized facial and reconstructive surgical care grounded in FCPS training.",
        to: "/about-us"
      }
    ],
    beforeImage: MasabBefore,
    afterImage: MasabAfter,
    caseId: "masab-anwar",
    casePatientName: "Masab Anwar",
    caseGrafts: "3,188 Grafts · Full Scalp FUE",
    caseStudy: "A 28-year-old patient received 3,188 grafts in a single FUE session to restore thinning hair and increase density in the frontal, midscalp, and crown areas."
  }
];
const splitDoctorName = (rawName = "") => {
  const clean2 = rawName.trim();
  const match = clean2.match(/^(Dr\.)\s+(.+)$/i);
  if (match) {
    return { prefix: `Meet ${match[1]}`, mainName: match[2] };
  }
  return { prefix: "Meet", mainName: clean2 };
};
const DoctorsHighlight = () => {
  return /* @__PURE__ */ jsxDEV("div", { className: "doctors-wrapper", children: doctors.map((doc) => {
    const { prefix, mainName } = splitDoctorName(doc.name);
    return /* @__PURE__ */ jsxDEV("article", { className: "dr-section", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "dr-desktop-backdrop", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "dr-studio-glow" }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 26,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV(
          "svg",
          {
            className: "dr-wave-svg",
            viewBox: "0 0 1200 540",
            preserveAspectRatio: "none",
            children: [
              /* @__PURE__ */ jsxDEV(
                "path",
                {
                  d: "M0,540 L0,430 Q140,485 260,540 Z",
                  fill: "rgba(147, 197, 253, 0.35)"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                  lineNumber: 32,
                  columnNumber: 17
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV(
                "path",
                {
                  d: "M845,0 C710,165 705,365 815,540 L1200,540 L1200,0 Z",
                  fill: "rgba(191, 219, 254, 0.42)"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                  lineNumber: 36,
                  columnNumber: 17
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV(
                "path",
                {
                  d: "M815,0 C665,175 660,375 785,540 L840,540 C720,375 725,175 865,0 Z",
                  fill: "#0B4AA0"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                  lineNumber: 40,
                  columnNumber: 17
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV(
                "path",
                {
                  d: "M852,0 C715,175 710,375 832,540 L862,540 C748,375 752,175 882,0 Z",
                  fill: "#5CA4F2"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                  lineNumber: 44,
                  columnNumber: 17
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV(
                "path",
                {
                  d: "M475,540 C695,522 930,455 1200,340 L1200,540 Z",
                  fill: "#0A4595"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                  lineNumber: 48,
                  columnNumber: 17
                },
                void 0
              ),
              /* @__PURE__ */ jsxDEV(
                "path",
                {
                  d: "M520,540 C735,512 965,442 1200,322 L1200,352 C965,465 745,528 560,540 Z",
                  fill: "#60A5FA",
                  opacity: "0.72"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                  lineNumber: 52,
                  columnNumber: 17
                },
                void 0
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
            lineNumber: 27,
            columnNumber: 15
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
        lineNumber: 25,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "dr-containers", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "dr-container-card dr-photo-container", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "dr-mobile-stage-bg", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(
            "svg",
            {
              className: "dr-mobile-wave-svg",
              viewBox: "0 0 600 120",
              preserveAspectRatio: "none",
              children: [
                /* @__PURE__ */ jsxDEV(
                  "path",
                  {
                    d: "M0,70 C160,120 420,115 600,32 L600,120 L0,120 Z",
                    fill: "#5CA4F2",
                    opacity: "0.65"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                    lineNumber: 69,
                    columnNumber: 21
                  },
                  void 0
                ),
                /* @__PURE__ */ jsxDEV(
                  "path",
                  {
                    d: "M0,84 C175,122 440,112 600,48 L600,120 L0,120 Z",
                    fill: "#0A4595"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                    lineNumber: 74,
                    columnNumber: 21
                  },
                  void 0
                ),
                /* @__PURE__ */ jsxDEV(
                  "path",
                  {
                    d: "M0,104 C180,118 420,118 600,96 L600,120 L0,120 Z",
                    fill: "var(--dr-card-surface, #ffffff)"
                  },
                  void 0,
                  false,
                  {
                    fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
                    lineNumber: 78,
                    columnNumber: 21
                  },
                  void 0
                )
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
              lineNumber: 64,
              columnNumber: 19
            },
            void 0
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
            lineNumber: 63,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "dr-img-col", children: /* @__PURE__ */ jsxDEV(
            "img",
            {
              loading: "lazy",
              decoding: "async",
              width: 680,
              height: 1020,
              src: doc.image,
              alt: `${doc.name.trim()}, ${doc.title}`,
              className: "dr-img"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
              lineNumber: 86,
              columnNumber: 19
            },
            void 0
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
            lineNumber: 85,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 62,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "dr-container-card dr-header-container", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "dr-eyebrow", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "dr-eyebrow-line", "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
              lineNumber: 101,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { children: prefix }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
              lineNumber: 102,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { className: "dr-eyebrow-line", "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
              lineNumber: 103,
              columnNumber: 19
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
            lineNumber: 100,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("h2", { className: "dr-name", children: mainName }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
            lineNumber: 105,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 99,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "dr-container-card dr-badge-container", children: /* @__PURE__ */ jsxDEV("div", { className: "dr-title-rect", children: /* @__PURE__ */ jsxDEV("span", { children: doc.title }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 111,
          columnNumber: 19
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 110,
          columnNumber: 17
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 109,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "dr-container-card dr-bio-container", children: /* @__PURE__ */ jsxDEV("p", { className: "dr-desc", children: doc.shortBio }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 117,
          columnNumber: 17
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 116,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "dr-container-card dr-cta-container", children: [
          /* @__PURE__ */ jsxDEV(Link, { to: `/doctor/${doc.id}`, className: "dr-btn", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "View Profile" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
              lineNumber: 123,
              columnNumber: 19
            }, void 0),
            /* @__PURE__ */ jsxDEV(ArrowRight, { size: 16, strokeWidth: 2.3, "aria-hidden": "true" }, void 0, false, {
              fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
              lineNumber: 124,
              columnNumber: 19
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
            lineNumber: 122,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "dr-cta-rule", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
            lineNumber: 126,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
          lineNumber: 121,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
        lineNumber: 60,
        columnNumber: 13
      }, void 0)
    ] }, doc.id, true, {
      fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
      lineNumber: 23,
      columnNumber: 11
    }, void 0);
  }) }, void 0, false, {
    fileName: "/app/applet/src/components/DoctorsHighlight.jsx",
    lineNumber: 19,
    columnNumber: 5
  }, void 0);
};
const ExpertCare = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === void 0) return;
    const x = clientX - rect.left;
    const width = rect.width;
    let percent = x / width * 100;
    percent = Math.max(0, Math.min(100, percent));
    setSliderPosition(percent);
  };
  const imgBefore = "https://einstein-clients.imgix.net/3094/482385/original_before-Hair-Loss-Surgery-2249-Frontal-Midscalp-Restoration.jpg?1750452083=&auto=format&fit=max&auto=format&w=540&h=420";
  const imgAfter = "https://einstein-clients.imgix.net/3094/482384/original_after-Hair-Loss-Surgery-2249-Frontal-Midscalp-Restoration.jpg?1750452083=&auto=format&fit=max&auto=format&w=540&h=420";
  return /* @__PURE__ */ jsxDEV("div", { className: "expert-section", children: /* @__PURE__ */ jsxDEV("div", { className: "expert-container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "expert-left", children: [
      /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "expert-slider-container",
          ref: containerRef,
          onMouseMove: handleMove,
          onTouchMove: handleMove,
          onClick: handleMove,
          children: [
            /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 540, height: 420, src: imgAfter, alt: "After hair transplant", className: "img-base" }, void 0, false, {
              fileName: "/app/applet/src/components/ExpertCare.jsx",
              lineNumber: 41,
              columnNumber: 13
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { className: "slider-label label-after", children: "After" }, void 0, false, {
              fileName: "/app/applet/src/components/ExpertCare.jsx",
              lineNumber: 42,
              columnNumber: 13
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "img-overlay", style: { width: `${sliderPosition}%` }, children: [
              /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 540, height: 420, src: imgBefore, alt: "Before hair transplant" }, void 0, false, {
                fileName: "/app/applet/src/components/ExpertCare.jsx",
                lineNumber: 45,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("span", { className: "slider-label label-before", children: "Before" }, void 0, false, {
                fileName: "/app/applet/src/components/ExpertCare.jsx",
                lineNumber: 46,
                columnNumber: 15
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ExpertCare.jsx",
              lineNumber: 44,
              columnNumber: 13
            }, void 0),
            /* @__PURE__ */ jsxDEV("div", { className: "slider-handle", style: { left: `${sliderPosition}%` }, children: [
              /* @__PURE__ */ jsxDEV("div", { className: "handle-line" }, void 0, false, {
                fileName: "/app/applet/src/components/ExpertCare.jsx",
                lineNumber: 50,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV("div", { className: "handle-circle", children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
                /* @__PURE__ */ jsxDEV("path", { d: "m9 18-6-6 6-6" }, void 0, false, {
                  fileName: "/app/applet/src/components/ExpertCare.jsx",
                  lineNumber: 52,
                  columnNumber: 137
                }, void 0),
                /* @__PURE__ */ jsxDEV("path", { d: "m15 6 6 6-6 6" }, void 0, false, {
                  fileName: "/app/applet/src/components/ExpertCare.jsx",
                  lineNumber: 52,
                  columnNumber: 163
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ExpertCare.jsx",
                lineNumber: 52,
                columnNumber: 17
              }, void 0) }, void 0, false, {
                fileName: "/app/applet/src/components/ExpertCare.jsx",
                lineNumber: 51,
                columnNumber: 15
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ExpertCare.jsx",
              lineNumber: 49,
              columnNumber: 13
            }, void 0)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/ExpertCare.jsx",
          lineNumber: 34,
          columnNumber: 11
        },
        void 0
      ),
      /* @__PURE__ */ jsxDEV("p", { className: "ba-caption", children: "Our advanced hair restoration solutions can give you natural-looking results." }, void 0, false, {
        fileName: "/app/applet/src/components/ExpertCare.jsx",
        lineNumber: 57,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "testimonial-block", children: [
        /* @__PURE__ */ jsxDEV("p", { className: "quote-text", children: "“I give the highest marks possible to Dr. Humayun and his staff. The surgery I received was an FUE hair restoration... My experience at the Hair Transplant Institute Clinic was A+++, and I would highly recommend this clinic to anyone. Thank you.”" }, void 0, false, {
          fileName: "/app/applet/src/components/ExpertCare.jsx",
          lineNumber: 62,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "quote-author", children: [
          "— ",
          /* @__PURE__ */ jsxDEV("strong", { children: "Ahmed Raza" }, void 0, false, {
            fileName: "/app/applet/src/components/ExpertCare.jsx",
            lineNumber: 66,
            columnNumber: 17
          }, void 0),
          ", ",
          /* @__PURE__ */ jsxDEV("span", { className: "green-text", children: "★★★★★" }, void 0, false, {
            fileName: "/app/applet/src/components/ExpertCare.jsx",
            lineNumber: 66,
            columnNumber: 46
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ExpertCare.jsx",
          lineNumber: 65,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ExpertCare.jsx",
        lineNumber: 61,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ExpertCare.jsx",
      lineNumber: 33,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "expert-right", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "expert-heading", children: "Expert Care with Convenient Payment Options" }, void 0, false, {
        fileName: "/app/applet/src/components/ExpertCare.jsx",
        lineNumber: 73,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "expert-desc", children: [
        "Dr. Humayun and Dr. Shahrukh provide advanced hair restoration care to patients from around the world. Their expertise includes ",
        /* @__PURE__ */ jsxDEV("span", { className: "green-text underline", children: "Follicular Unit Transplantation (FUT)" }, void 0, false, {
          fileName: "/app/applet/src/components/ExpertCare.jsx",
          lineNumber: 76,
          columnNumber: 141
        }, void 0),
        " And ",
        /* @__PURE__ */ jsxDEV("span", { className: "green-text underline", children: "Follicular unit extraction (FUE)" }, void 0, false, {
          fileName: "/app/applet/src/components/ExpertCare.jsx",
          lineNumber: 76,
          columnNumber: 229
        }, void 0),
        " , a precise technique that transplants small groups of follicles."
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ExpertCare.jsx",
        lineNumber: 75,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "expert-desc", children: "At the Hair Transplant Institute Islamabad, we want our services to be accessible and affordable, which is why we make paying for treatment easy. We accept all major credit cards including Visa, Mastercard + online bank transfer." }, void 0, false, {
        fileName: "/app/applet/src/components/ExpertCare.jsx",
        lineNumber: 79,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "expert-buttons", children: /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "btn-teal btn-call", onClick: () => window.scrollTo(0, 0), children: [
        /* @__PURE__ */ jsxDEV(PhoneCall, { size: 18, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/ExpertCare.jsx",
          lineNumber: 85,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "CALL OUR OFFICE" }, void 0, false, {
          fileName: "/app/applet/src/components/ExpertCare.jsx",
          lineNumber: 86,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ExpertCare.jsx",
        lineNumber: 84,
        columnNumber: 13
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/ExpertCare.jsx",
        lineNumber: 83,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ExpertCare.jsx",
      lineNumber: 72,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ExpertCare.jsx",
    lineNumber: 31,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/ExpertCare.jsx",
    lineNumber: 30,
    columnNumber: 5
  }, void 0);
};
const ChWajahatBefore = "/assets/wajahat-after-7fJUtXiX.webp";
const ChWajahatAfter = "/assets/wajahat-before-BLqTSavd.webp";
const MasabAnwarAfter = "/assets/masab-after-Bni0IXYz.webp";
const MasabAnwarBefore = "/assets/masab-before-CE5ZrMEN.webp";
const MuhammadSaadAfter = "/assets/saad-after-D2xZBR-M.webp";
const MuhammadSaadBefore = "/assets/saad-before-pZuli-bi.webp";
const newpat6aft = "/assets/naveed-after-CuSTJW8F.webp";
const newpat6bef = "/assets/naveed-before-BZzoyB9X.webp";
const img1$1 = "/assets/zaeem-before-Dc7WD5xU.webp";
const img2 = "/assets/zaeem-after-1EZMIszx.webp";
const RashidJanjuaAfter = "/assets/rashid-after-BHrwplZh.webp";
const RashidJanjuaBefore = "/assets/rashid-before-B66R7mq2.webp";
const resultsData = [
  {
    id: 1,
    title: "Frontal Temporal Crown Restoration",
    desc: "A 29-year-old patient underwent a 2,798-graft FUE hair restoration, designed to rebuild the frontal hairline and extend coverage to the crown.",
    before: img1$1,
    after: img2,
    detailLink: "/patient-details/zaeem-ahmed"
  },
  {
    id: 2,
    title: "Full Scalp Front Restoration",
    desc: "A 28-year-old patient received 3,188 grafts in a single FUE session to restore thinning hair and increase density in the frontal, midscalp, and crown areas.",
    before: MasabAnwarBefore,
    after: MasabAnwarAfter,
    detailLink: "/patient-details/masab-anwar"
  },
  {
    id: 3,
    title: "Full Scalp Restoration",
    desc: "A 23-year-old patient underwent a 4,507-graft procedure using a combination of FUE (1,243) and FUT (3,264) to lower a high hairline, enhance thinning frontotemporal areas, and provide full coverage.",
    before: MuhammadSaadBefore,
    after: MuhammadSaadAfter,
    detailLink: "/patient-details/muhammad-saad"
  },
  {
    id: 4,
    title: "FUT + FUE (Hybrid) Hair Transplant",
    desc: "A patient underwent a 2,000+ graft FUT + FUE (Hybrid) hair restoration to create a natural hairline and boost frontal and temporal density.",
    before: newpat6bef,
    after: newpat6aft,
    detailLink: "/patient-details/patient-4"
  },
  {
    id: 5,
    title: "Tempro Frontal Restoration",
    desc: "A 26-year-old patient underwent a 3,571-graft FUE dense-pack procedure to restore a high hairline and enhance thinning frontotemporal areas.",
    before: ChWajahatBefore,
    after: ChWajahatAfter,
    detailLink: "/patient-details/wajahat-ch"
  },
  {
    id: 6,
    title: "Front Midscalp Restoration",
    desc: "A 42-year-old patient underwent a 3,055-graft FUE procedure to restore density in the frontal and midscalp region.",
    before: RashidJanjuaBefore,
    after: RashidJanjuaAfter,
    detailLink: "/patient-details/rashid-janjua"
  }
];
const ResultSlider = ({ before, after }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    if (clientX === void 0) return;
    const x = clientX - rect.left;
    const width = rect.width;
    const percent = Math.max(0, Math.min(100, x / width * 100));
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setSliderPosition(percent);
    });
  };
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      className: "res-slider-container",
      ref: containerRef,
      onMouseMove: handleMove,
      onTouchMove: handleMove,
      onClick: handleMove,
      children: [
        /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 560, height: 560, src: after, alt: "After hair transplant", className: "res-img-base" }, void 0, false, {
          fileName: "/app/applet/src/components/ResultsSection.jsx",
          lineNumber: 96,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { className: "res-label label-after", children: "After" }, void 0, false, {
          fileName: "/app/applet/src/components/ResultsSection.jsx",
          lineNumber: 97,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "res-img-overlay", style: { width: `${sliderPosition}%` }, children: [
          /* @__PURE__ */ jsxDEV("img", { loading: "lazy", decoding: "async", width: 560, height: 560, src: before, alt: "Before hair transplant" }, void 0, false, {
            fileName: "/app/applet/src/components/ResultsSection.jsx",
            lineNumber: 100,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "res-label label-before", children: "Before" }, void 0, false, {
            fileName: "/app/applet/src/components/ResultsSection.jsx",
            lineNumber: 101,
            columnNumber: 9
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ResultsSection.jsx",
          lineNumber: 99,
          columnNumber: 7
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "res-handle", style: { left: `${sliderPosition}%` }, children: [
          /* @__PURE__ */ jsxDEV("div", { className: "res-handle-line" }, void 0, false, {
            fileName: "/app/applet/src/components/ResultsSection.jsx",
            lineNumber: 105,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "res-handle-circle", children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
            /* @__PURE__ */ jsxDEV("path", { d: "m9 18-6-6 6-6" }, void 0, false, {
              fileName: "/app/applet/src/components/ResultsSection.jsx",
              lineNumber: 107,
              columnNumber: 131
            }, void 0),
            /* @__PURE__ */ jsxDEV("path", { d: "m15 6 6 6-6 6" }, void 0, false, {
              fileName: "/app/applet/src/components/ResultsSection.jsx",
              lineNumber: 107,
              columnNumber: 157
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ResultsSection.jsx",
            lineNumber: 107,
            columnNumber: 11
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/ResultsSection.jsx",
            lineNumber: 106,
            columnNumber: 9
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ResultsSection.jsx",
          lineNumber: 104,
          columnNumber: 7
        }, void 0)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/ResultsSection.jsx",
      lineNumber: 89,
      columnNumber: 5
    },
    void 0
  );
};
const ResultCard = ({ item }) => {
  return /* @__PURE__ */ jsxDEV("div", { className: "result-card", children: [
    /* @__PURE__ */ jsxDEV(ResultSlider, { before: item.before, after: item.after }, void 0, false, {
      fileName: "/app/applet/src/components/ResultsSection.jsx",
      lineNumber: 117,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "res-text-content", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "res-title-container", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "res-title", children: item.title }, void 0, false, {
          fileName: "/app/applet/src/components/ResultsSection.jsx",
          lineNumber: 121,
          columnNumber: 11
        }, void 0),
        item.detailLink && /* @__PURE__ */ jsxDEV(
          Link,
          {
            to: item.detailLink,
            className: "see-more-link",
            "aria-label": `View ${item.title} case results`,
            children: [
              /* @__PURE__ */ jsxDEV("span", { children: "View Case" }, void 0, false, {
                fileName: "/app/applet/src/components/ResultsSection.jsx",
                lineNumber: 129,
                columnNumber: 15
              }, void 0),
              /* @__PURE__ */ jsxDEV(ArrowRight, { size: 13, "aria-hidden": "true" }, void 0, false, {
                fileName: "/app/applet/src/components/ResultsSection.jsx",
                lineNumber: 130,
                columnNumber: 15
              }, void 0)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/ResultsSection.jsx",
            lineNumber: 124,
            columnNumber: 13
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ResultsSection.jsx",
        lineNumber: 120,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "res-desc", children: item.desc }, void 0, false, {
        fileName: "/app/applet/src/components/ResultsSection.jsx",
        lineNumber: 135,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ResultsSection.jsx",
      lineNumber: 119,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ResultsSection.jsx",
    lineNumber: 116,
    columnNumber: 5
  }, void 0);
};
const ResultsSection = () => {
  return /* @__PURE__ */ jsxDEV("div", { className: "results-section", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "results-header", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "main-heading", children: "The Results Speak for Themselves" }, void 0, false, {
        fileName: "/app/applet/src/components/ResultsSection.jsx",
        lineNumber: 145,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV(Link, { to: "/gallery", className: "btn-see-gallery", children: [
        /* @__PURE__ */ jsxDEV(Images, { size: 16, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/ResultsSection.jsx",
          lineNumber: 147,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "See Gallery" }, void 0, false, {
          fileName: "/app/applet/src/components/ResultsSection.jsx",
          lineNumber: 148,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ResultsSection.jsx",
        lineNumber: 146,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ResultsSection.jsx",
      lineNumber: 144,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "results-grid", children: resultsData.map((item) => /* @__PURE__ */ jsxDEV(ResultCard, { item }, item.id, false, {
      fileName: "/app/applet/src/components/ResultsSection.jsx",
      lineNumber: 154,
      columnNumber: 11
    }, void 0)) }, void 0, false, {
      fileName: "/app/applet/src/components/ResultsSection.jsx",
      lineNumber: 152,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ResultsSection.jsx",
    lineNumber: 143,
    columnNumber: 5
  }, void 0);
};
const RanaNaveedBefore = "/assets/rananaveedfront-DikVPKrL.webp";
const FeaturedProcedures = () => {
  return /* @__PURE__ */ jsxDEV("div", { className: "procedures-section", children: /* @__PURE__ */ jsxDEV("div", { className: "procedures-container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "proc-text-col", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "proc-heading", children: "Featured Procedures" }, void 0, false, {
        fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
        lineNumber: 15,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "proc-links", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "proc-list", children: servicesData.slice(0, 7).map((service) => /* @__PURE__ */ jsxDEV("div", { className: "proc-item", children: [
          /* @__PURE__ */ jsxDEV(ChevronRight, { size: 17, className: "bullet-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 22,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: `/service/${service.id}`, className: "proc-link", children: service.title }, void 0, false, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 23,
            columnNumber: 19
          }, void 0)
        ] }, service.id, true, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 21,
          columnNumber: 17
        }, void 0)) }, void 0, false, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 19,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "proc-list", children: servicesData.slice(7, 11).map((service) => /* @__PURE__ */ jsxDEV("div", { className: "proc-item", children: [
          /* @__PURE__ */ jsxDEV(ChevronRight, { size: 17, className: "bullet-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 34,
            columnNumber: 19
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: `/service/${service.id}`, className: "proc-link", children: service.title }, void 0, false, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 35,
            columnNumber: 19
          }, void 0)
        ] }, service.id, true, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 33,
          columnNumber: 17
        }, void 0)) }, void 0, false, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 31,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
        lineNumber: 17,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "proc-testimonial-block", children: [
        /* @__PURE__ */ jsxDEV("h2", { className: "testi-heading", children: "“Do yourself the favor.”" }, void 0, false, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 44,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "testi-quote", children: "“If you are like me, wondering the pros and cons of undergoing hair restoration. Just stop wondering, stop questioning! Do yourself the favor and get it done by Dr Humayun ! Im 200% certain... he is the guy you need.”" }, void 0, false, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 46,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "testi-author", children: [
          "— Hassan Ali, ",
          /* @__PURE__ */ jsxDEV("span", { className: "testi-stars", children: "★★★★★" }, void 0, false, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 51,
            columnNumber: 29
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 50,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "testi-buttons-row", children: [
          /* @__PURE__ */ jsxDEV(Link, { to: "/services", className: "btn-proc-hub", children: /* @__PURE__ */ jsxDEV("span", { children: "Compare FUT vs FUE & All Services" }, void 0, false, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 56,
            columnNumber: 17
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 55,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV(Link, { to: "/contact", className: "btn-teal btn-call", onClick: () => window.scrollTo(0, 0), children: [
            /* @__PURE__ */ jsxDEV(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                width: "24",
                height: "24",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: /* @__PURE__ */ jsxDEV("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }, void 0, false, {
                  fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
                  lineNumber: 70,
                  columnNumber: 19
                }, void 0)
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
                lineNumber: 59,
                columnNumber: 17
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV("span", { children: "CALL HERE" }, void 0, false, {
              fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
              lineNumber: 72,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
            lineNumber: 58,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 54,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
        lineNumber: 43,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
      lineNumber: 14,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "proc-img-col", children: /* @__PURE__ */ jsxDEV("figure", { className: "proc-photo-frame", children: [
      /* @__PURE__ */ jsxDEV(
        "img",
        {
          loading: "lazy",
          decoding: "async",
          width: 680,
          height: 680,
          src: RanaNaveedBefore,
          alt: "Ex Cricketer Rana Naveed hair restoration case"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 81,
          columnNumber: 13
        },
        void 0
      ),
      /* @__PURE__ */ jsxDEV("figcaption", { className: "proc-photo-caption", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "proc-caption-role", children: "Ex Cricketer" }, void 0, false, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 90,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { className: "proc-caption-name", children: "Rana Naveed" }, void 0, false, {
          fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
          lineNumber: 91,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
        lineNumber: 89,
        columnNumber: 13
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
      lineNumber: 80,
      columnNumber: 11
    }, void 0) }, void 0, false, {
      fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
      lineNumber: 79,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
    lineNumber: 12,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/FeaturedProcedures.jsx",
    lineNumber: 11,
    columnNumber: 5
  }, void 0);
};
const CREDENTIALS = [
  {
    Icon: Users,
    text: "Founding Member, American Board of Hair Restoration Surgery"
  },
  {
    Icon: Globe,
    text: "International Society of Hair Restoration Surgery"
  },
  {
    Icon: ShieldCheck,
    text: "American Board of Facial Plastic and Reconstructive Surgery"
  }
];
const AboutInstitute = () => {
  return /* @__PURE__ */ jsxDEV("section", { className: "about-institute-section", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "ai-backdrop", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxDEV(
        "svg",
        {
          className: "ai-desktop-wave-svg",
          viewBox: "0 0 1440 620",
          preserveAspectRatio: "none",
          children: [
            /* @__PURE__ */ jsxDEV("defs", { children: [
              /* @__PURE__ */ jsxDEV("linearGradient", { id: "aiNavyWave", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "#083B82" }, void 0, false, {
                  fileName: "/app/applet/src/components/AboutInstitute.jsx",
                  lineNumber: 35,
                  columnNumber: 15
                }, void 0),
                /* @__PURE__ */ jsxDEV("stop", { offset: "55%", stopColor: "#062D65" }, void 0, false, {
                  fileName: "/app/applet/src/components/AboutInstitute.jsx",
                  lineNumber: 36,
                  columnNumber: 15
                }, void 0),
                /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "#041F48" }, void 0, false, {
                  fileName: "/app/applet/src/components/AboutInstitute.jsx",
                  lineNumber: 37,
                  columnNumber: 15
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 34,
                columnNumber: 13
              }, void 0),
              /* @__PURE__ */ jsxDEV("linearGradient", { id: "aiGoldRibbon", x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
                /* @__PURE__ */ jsxDEV("stop", { offset: "0%", stopColor: "#B8863B" }, void 0, false, {
                  fileName: "/app/applet/src/components/AboutInstitute.jsx",
                  lineNumber: 40,
                  columnNumber: 15
                }, void 0),
                /* @__PURE__ */ jsxDEV("stop", { offset: "45%", stopColor: "#EBD094" }, void 0, false, {
                  fileName: "/app/applet/src/components/AboutInstitute.jsx",
                  lineNumber: 41,
                  columnNumber: 15
                }, void 0),
                /* @__PURE__ */ jsxDEV("stop", { offset: "100%", stopColor: "#C99A4E" }, void 0, false, {
                  fileName: "/app/applet/src/components/AboutInstitute.jsx",
                  lineNumber: 42,
                  columnNumber: 15
                }, void 0)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 39,
                columnNumber: 13
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 33,
              columnNumber: 11
            }, void 0),
            /* @__PURE__ */ jsxDEV(
              "path",
              {
                d: "M0,185 C235,125 465,245 505,435 C525,525 565,585 695,620 L0,620 Z",
                fill: "url(#aiNavyWave)"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 46,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "path",
              {
                d: "M0,130 C180,95 375,155 470,295 C385,180 190,135 0,165 Z",
                fill: "rgba(59, 130, 246, 0.16)"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 51,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "path",
              {
                d: "M0,515 C195,580 510,602 985,578 C1175,568 1320,552 1440,536 L1440,552 C1315,572 1170,590 980,602 C505,626 190,606 0,535 Z",
                fill: "url(#aiGoldRibbon)"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 56,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "path",
              {
                d: "M0,532 C190,604 505,624 980,600 C1170,588 1315,570 1440,550 L1440,620 L0,620 Z",
                fill: "#062C63"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 61,
                columnNumber: 11
              },
              void 0
            )
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 28,
          columnNumber: 9
        },
        void 0
      ),
      /* @__PURE__ */ jsxDEV(
        "svg",
        {
          className: "ai-follicle-watermark",
          viewBox: "0 0 260 320",
          fill: "none",
          children: [
            /* @__PURE__ */ jsxDEV(
              "path",
              {
                d: "M170 28 C145 92 140 155 152 212 C156 232 146 250 132 252 C118 250 112 232 118 208 C132 155 138 95 164 28",
                stroke: "rgba(12, 78, 162, 0.24)",
                strokeWidth: "3.5",
                strokeLinecap: "round"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 73,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "path",
              {
                d: "M218 88 C196 142 192 195 202 242 C205 258 196 272 184 274 C172 272 167 256 172 238 C185 192 190 142 212 88",
                stroke: "rgba(12, 78, 162, 0.18)",
                strokeWidth: "2.8",
                strokeLinecap: "round"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 79,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "polygon",
              {
                points: "160,118 188,134 188,166 160,182 132,166 132,134",
                stroke: "rgba(12, 78, 162, 0.16)",
                strokeWidth: "1.5"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 85,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "polygon",
              {
                points: "188,166 216,182 216,214 188,230 160,214 160,182",
                stroke: "rgba(12, 78, 162, 0.16)",
                strokeWidth: "1.5"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 90,
                columnNumber: 11
              },
              void 0
            ),
            /* @__PURE__ */ jsxDEV(
              "polygon",
              {
                points: "132,166 160,182 160,214 132,230 104,214 104,182",
                stroke: "rgba(12, 78, 162, 0.12)",
                strokeWidth: "1.5"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 95,
                columnNumber: 11
              },
              void 0
            )
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 68,
          columnNumber: 9
        },
        void 0
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AboutInstitute.jsx",
      lineNumber: 27,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "ai-containers", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "ai-container-card ai-photo-container", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "ai-mobile-wave-bg", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 600 130", preserveAspectRatio: "none", children: [
          /* @__PURE__ */ jsxDEV(
            "path",
            {
              d: "M0,45 C160,115 415,112 600,26 L600,130 L0,130 Z",
              fill: "#073678"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 108,
              columnNumber: 15
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "path",
            {
              d: "M0,58 C165,122 420,118 600,42 L600,56 C420,130 165,132 0,72 Z",
              fill: "#D9AC5F"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 112,
              columnNumber: 15
            },
            void 0
          ),
          /* @__PURE__ */ jsxDEV(
            "path",
            {
              d: "M0,74 C165,126 420,124 600,60 L600,130 L0,130 Z",
              fill: "var(--ai-section-bg, #edf4fc)"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 116,
              columnNumber: 15
            },
            void 0
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 107,
          columnNumber: 13
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 106,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "ai-image-col", children: /* @__PURE__ */ jsxDEV(
          "img",
          {
            loading: "lazy",
            decoding: "async",
            width: 680,
            height: 1020,
            src: DrHumayun,
            alt: "Dr. Humayun - Hair Restoration Expert"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 124,
            columnNumber: 13
          },
          void 0
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 123,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AboutInstitute.jsx",
        lineNumber: 105,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "ai-container-card ai-writing-container", children: /* @__PURE__ */ jsxDEV("div", { className: "ai-text-col", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "ai-eyebrow", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "ai-eyebrow-line", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 139,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "HAIR TRANSPLANT INSTITUTE" }, void 0, false, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 140,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { className: "ai-eyebrow-line", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 141,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 138,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("h2", { className: "ai-heading", children: [
          "Hair Transplant",
          /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 146,
            columnNumber: 15
          }, void 0),
          "Institute"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 144,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "ai-desc", children: [
          "With over 30 years of pioneering expertise in",
          " ",
          /* @__PURE__ */ jsxDEV(Link, { to: "/service/follicular-unit-extraction", className: "ai-link", children: "hair restoration" }, void 0, false, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 152,
            columnNumber: 15
          }, void 0),
          ", Dr. Humayun and the team at the Hair Transplant Institute provide truly world-class care. Dr. Humayun holds the elite distinction of being one of only 11 surgeons in the world accredited as a Mentor for fellowship in hair restoration by the International Society of Hair Restoration Surgery (ISHRS). Alongside this global recognition, our doctors are proudly affiliated with leading professional associations, including:"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 150,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("ul", { className: "ai-list", children: CREDENTIALS.map((cred) => {
          const IconComp = cred.Icon;
          return /* @__PURE__ */ jsxDEV("li", { className: "ai-cred-pill", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "ai-cred-icon", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(IconComp, { size: 17, strokeWidth: 2.2 }, void 0, false, {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 164,
              columnNumber: 23
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 163,
              columnNumber: 21
            }, void 0),
            /* @__PURE__ */ jsxDEV("span", { className: "ai-cred-label", children: cred.text }, void 0, false, {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 166,
              columnNumber: 21
            }, void 0)
          ] }, cred.text, true, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 162,
            columnNumber: 19
          }, void 0);
        }) }, void 0, false, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 158,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "ai-cta-banner", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "ai-cta-icon", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 20, strokeWidth: 2.1 }, void 0, false, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 174,
            columnNumber: 17
          }, void 0) }, void 0, false, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 173,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("p", { className: "ai-contact-text", children: [
            "To learn more or to schedule an appointment at HTI Islamabad",
            " ",
            /* @__PURE__ */ jsxDEV(
              Link,
              {
                to: "/contact",
                className: "ai-banner-link",
                onClick: () => window.scrollTo(0, 0),
                children: "contact us online"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/AboutInstitute.jsx",
                lineNumber: 178,
                columnNumber: 17
              },
              void 0
            ),
            " ",
            "or call",
            " ",
            /* @__PURE__ */ jsxDEV("a", { href: "tel:+923215000242", className: "ai-banner-link", children: "+92-321-5000242" }, void 0, false, {
              fileName: "/app/applet/src/components/AboutInstitute.jsx",
              lineNumber: 186,
              columnNumber: 17
            }, void 0),
            "."
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/AboutInstitute.jsx",
            lineNumber: 176,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AboutInstitute.jsx",
          lineNumber: 172,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AboutInstitute.jsx",
        lineNumber: 137,
        columnNumber: 11
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/AboutInstitute.jsx",
        lineNumber: 136,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AboutInstitute.jsx",
      lineNumber: 103,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/AboutInstitute.jsx",
    lineNumber: 25,
    columnNumber: 5
  }, void 0);
};
const LocationSection = () => {
  const { pathname } = useLocation();
  const isLocationPage = pathname.replace(/\/$/, "") === "/location";
  return /* @__PURE__ */ jsxDEV("div", { className: "location-section", children: /* @__PURE__ */ jsxDEV("div", { className: "loc-container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "loc-info-col", children: [
      isLocationPage ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("h1", { className: "loc-city", children: "Hair Transplant Institute — Islamabad" }, void 0, false, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 19,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "loc-subnote", children: "Surgeon-led hair restoration clinic located in Sector F-6/2, Islamabad with consultations and follow-up care also offered at our Peshawar surgical wing." }, void 0, false, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 20,
          columnNumber: 15
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 18,
        columnNumber: 13
      }, void 0) : /* @__PURE__ */ jsxDEV("h2", { className: "loc-city", children: "Hair Transplant Institute" }, void 0, false, {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 25,
        columnNumber: 13
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "loc-address", children: [
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(MapPin, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 29,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Plot No. 10, Street 25-A, Sector F-6/2, Islamabad" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 29,
            columnNumber: 56
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 29,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(Phone, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 30,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Phone No: 051-8441444" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 30,
            columnNumber: 55
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 30,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(Smartphone, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 31,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Cell No: 0321-5000242" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 31,
            columnNumber: 60
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 31,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(FaWhatsapp, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 32,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "WhatsApp: +92-300-9558737" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 32,
            columnNumber: 60
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 32,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(FaWhatsapp, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 33,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "WhatsApp: 0321-5000242" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 33,
            columnNumber: 60
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 33,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(Mail, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 34,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Email Address: info@hti.com.pk" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 34,
            columnNumber: 54
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 34,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 28,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("h2", { className: "loc-city", children: "PESHAWAR" }, void 0, false, {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 37,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "loc-address", children: [
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(MapPin, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 40,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Peshawar Consultation & Surgical Wing, KP" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 40,
            columnNumber: 56
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 40,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(Phone, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 41,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Phone No: 051-8441444" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 41,
            columnNumber: 55
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 41,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(Smartphone, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 42,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Cell No: +92-321-5321974" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 42,
            columnNumber: 60
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 42,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(FaWhatsapp, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 43,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Whatsapp: +92-321-5321974" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 43,
            columnNumber: 60
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 43,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: [
          /* @__PURE__ */ jsxDEV(Mail, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 44,
            columnNumber: 16
          }, void 0),
          " ",
          /* @__PURE__ */ jsxDEV("span", { children: "Email: htipeshawar@gmail.com" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 44,
            columnNumber: 54
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 44,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 39,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "loc-hours", children: [
        /* @__PURE__ */ jsxDEV(Clock, { size: 15, "aria-hidden": "true" }, void 0, false, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 48,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { children: "Open Monday To Friday 7:30 AM - 5:00 PM" }, void 0, false, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 49,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 47,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "loc-buttons", children: [
        /* @__PURE__ */ jsxDEV(Link, { to: "/about-us", className: "loc-btn-link", children: /* @__PURE__ */ jsxDEV("button", { type: "button", className: "loc-btn", children: [
          /* @__PURE__ */ jsxDEV(Info, { size: 16, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 55,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "ABOUT OUR INSTITUTE" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 56,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 54,
          columnNumber: 15
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 53,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("a", { href: "tel:+923215000242", className: "loc-btn-link", children: /* @__PURE__ */ jsxDEV("button", { type: "button", className: "loc-btn", children: [
          /* @__PURE__ */ jsxDEV(Phone, { size: 16, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 61,
            columnNumber: 17
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "+92-321-5000242" }, void 0, false, {
            fileName: "/app/applet/src/components/LocationSection.jsx",
            lineNumber: 62,
            columnNumber: 17
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 60,
          columnNumber: 15
        }, void 0) }, void 0, false, {
          fileName: "/app/applet/src/components/LocationSection.jsx",
          lineNumber: 59,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 52,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LocationSection.jsx",
      lineNumber: 16,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "loc-map-col", children: /* @__PURE__ */ jsxDEV(
      "iframe",
      {
        title: "Hair Transplant Institute Islamabad Map",
        src: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1659.0746743723475!2d73.069267!3d33.730954!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfae5741bff3%3A0xb3b0a4d6f4a8fa9d!2sAcademy%20of%20aesthetic%20medicines%20and%20surgery!5e0!3m2!1sen!2sus!4v1768841505192!5m2!1sen!2sus",
        width: "600",
        height: "450",
        style: { border: 0 },
        allowFullScreen: "",
        loading: "lazy"
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/LocationSection.jsx",
        lineNumber: 70,
        columnNumber: 11
      },
      void 0
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/LocationSection.jsx",
      lineNumber: 69,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/LocationSection.jsx",
    lineNumber: 14,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/LocationSection.jsx",
    lineNumber: 13,
    columnNumber: 5
  }, void 0);
};
const Home = () => {
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(Hero, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 18,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(Awards, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 19,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(InfoSection, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 20,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(DoctorsHighlight, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 21,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(ExpertCare, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 22,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(ResultsSection, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 23,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(FeaturedProcedures, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 24,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(AboutInstitute, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 25,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV(LocationSection, {}, void 0, false, {
      fileName: "/app/applet/src/components/Home.jsx",
      lineNumber: 26,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Home.jsx",
    lineNumber: 17,
    columnNumber: 5
  }, void 0);
};
const Footer = () => {
  return /* @__PURE__ */ jsxDEV("footer", { className: "site-footer", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "footer-top", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "footer-heading", children: "Rate, Review & Explore" }, void 0, false, {
        fileName: "/app/applet/src/components/Footer.jsx",
        lineNumber: 11,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "social-icons", children: [
        /* @__PURE__ */ jsxDEV(
          "a",
          {
            href: "https://www.google.com/search?q=Hair+Transplant+Institute&stick=H4sIAAAAAAAA_-NgU1I1qDC2SElLSjM2NDQzTbRIMTG1MqiwMEo2tzQwMTS0TEkzN0lOW8Qq6ZGYWaQQUpSYV1yQk5hXouCZV1ySWVJakgoAovEb7UUAAAA&hl=en&mat=CRD-i3Cv7_glElcBTVDHnjfd-FagZPRBTV7rKC2ZawSqYiYiWgClqzevK0Flj28ZkI_RvZGBjtC52Ha7aVdtEEy_awCwfoBd2NIBGvu6U7aNR2H6qQ4NXQs1aHxTuXXl_UQ&authuser=0",
            target: "_blank",
            rel: "noreferrer",
            className: "icon-circle",
            "aria-label": "Review HTI on Google",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV("path", { d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.347.533 12S5.867 24 12.48 24c3.44 0 6.013-1.133 8.053-3.24 2.08-2.16 2.72-5.2 2.72-7.613 0-.747-.08-1.48-.213-2.227h-10.56z" }, void 0, false, {
              fileName: "/app/applet/src/components/Footer.jsx",
              lineNumber: 23,
              columnNumber: 15
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/Footer.jsx",
              lineNumber: 22,
              columnNumber: 13
            }, void 0)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/Footer.jsx",
            lineNumber: 15,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          "a",
          {
            href: "https://www.facebook.com/share/1DW293eYgJ/?mibextid=wwXIfr",
            target: "_blank",
            rel: "noreferrer",
            className: "icon-circle",
            "aria-label": "Visit HTI on Facebook",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV("path", { d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" }, void 0, false, {
              fileName: "/app/applet/src/components/Footer.jsx",
              lineNumber: 36,
              columnNumber: 15
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/Footer.jsx",
              lineNumber: 35,
              columnNumber: 13
            }, void 0)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/Footer.jsx",
            lineNumber: 28,
            columnNumber: 11
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV(
          "a",
          {
            href: "https://www.instagram.com/hairtransplantinstitute?igsh=MWF2NHVwNDBsbDlhYg%3D%3D&utm_source=qr",
            target: "_blank",
            rel: "noreferrer",
            className: "icon-circle",
            "aria-label": "Visit HTI on Instagram",
            children: /* @__PURE__ */ jsxDEV("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsxDEV("path", { d: "M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M12,7.25A4.75,4.75 0 1,1 7.25,12A4.75,4.75 0 0,1 12,7.25M12,9A3,3 0 1,0 15,12A3,3 0 0,0 12,9M16.5,6A1.25,1.25 0 1,1 15.25,7.25A1.25,1.25 0 0,1 16.5,6Z" }, void 0, false, {
              fileName: "/app/applet/src/components/Footer.jsx",
              lineNumber: 49,
              columnNumber: 15
            }, void 0) }, void 0, false, {
              fileName: "/app/applet/src/components/Footer.jsx",
              lineNumber: 48,
              columnNumber: 13
            }, void 0)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/Footer.jsx",
            lineNumber: 41,
            columnNumber: 11
          },
          void 0
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Footer.jsx",
        lineNumber: 13,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Footer.jsx",
      lineNumber: 10,
      columnNumber: 7
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "footer-bottom", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "disclaimer", children: "*Disclaimer: results are not guaranteed, may not be permanent, and can vary per individual." }, void 0, false, {
        fileName: "/app/applet/src/components/Footer.jsx",
        lineNumber: 57,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("p", { className: "copyright", children: [
        "©2001 - 2026 Hair transplant Institute | Forever Website® 1.0 | Designed & Developed by",
        " ",
        /* @__PURE__ */ jsxDEV("a", { href: "http://thesolusoftic.com/", className: "footer-link", children: "The Solu Softic" }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 63,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Footer.jsx",
        lineNumber: 61,
        columnNumber: 9
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "footer-nav", children: [
        /* @__PURE__ */ jsxDEV(Link, { to: "/doctors", className: "footer-link", children: "Doctors" }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 67,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: " · " }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 68,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/blog", className: "footer-link", children: "Blog" }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 69,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: " · " }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 70,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/hair-transplant-cost-pakistan", className: "footer-link", children: "Hair Transplant Cost" }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 71,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: " · " }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 72,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/privacy-policy", className: "footer-link", children: "Privacy Policy" }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 73,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: " · " }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 74,
          columnNumber: 11
        }, void 0),
        /* @__PURE__ */ jsxDEV(Link, { to: "/about-us", className: "footer-link", children: "About Us" }, void 0, false, {
          fileName: "/app/applet/src/components/Footer.jsx",
          lineNumber: 75,
          columnNumber: 11
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Footer.jsx",
        lineNumber: 66,
        columnNumber: 9
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Footer.jsx",
      lineNumber: 56,
      columnNumber: 7
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Footer.jsx",
    lineNumber: 8,
    columnNumber: 5
  }, void 0);
};
const DEFAULT_GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzvmR0kGHaBcdV9FnXu_SMn0WT9OY3RGPIGd4va4zJE6J2tdQ6rCh8dzYlluPWvA6GN/exec";
function formatSheetDate(date = /* @__PURE__ */ new Date()) {
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}
function trackGaEvent(eventName, params = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
const ContactForm = () => {
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const hasTrackedContactViewRef = useRef(false);
  const { pathname } = useLocation();
  const GOOGLE_SCRIPT_URL = DEFAULT_GOOGLE_SCRIPT_URL;
  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const isContactPage = normalizedPath === "/contact";
  useEffect(() => {
    if (isContactPage) {
      window.scrollTo(0, 0);
      if (!hasTrackedContactViewRef.current) {
        hasTrackedContactViewRef.current = true;
        trackGaEvent("contact_form_view", {
          form_name: "consultation_contact_form",
          form_location: "contact_page",
          page_path: normalizedPath
        });
      }
    } else {
      hasTrackedContactViewRef.current = false;
    }
  }, [isContactPage, normalizedPath]);
  const buildPayload = (formEl) => {
    const raw = new FormData(formEl);
    const params = new URLSearchParams();
    const today = formatSheetDate(/* @__PURE__ */ new Date());
    params.append("Date", today);
    params.append("Timestamp", today);
    params.append("first_name", String(raw.get("first_name") || "").trim());
    params.append("last_name", String(raw.get("last_name") || "").trim());
    params.append("user_email", String(raw.get("user_email") || "").trim());
    params.append("phone", String(raw.get("phone") || "").trim());
    params.append("message", String(raw.get("message") || "").trim());
    params.append("sms_consent", formEl.sms_consent?.checked ? "Yes" : "No");
    params.append("email_consent", formEl.email_consent?.checked ? "Yes" : "No");
    return params;
  };
  const trackSendMessageSuccess = (params, deliveryMode) => {
    const eventParams = {
      form_name: "consultation_contact_form",
      form_location: isContactPage ? "contact_page" : "embedded_footer",
      page_path: normalizedPath,
      method: "contact_form",
      delivery_mode: deliveryMode,
      sms_consent: params.get("sms_consent") === "Yes" ? "yes" : "no",
      email_consent: params.get("email_consent") === "Yes" ? "yes" : "no"
    };
    trackGaEvent("contact_form_send_message", eventParams);
    trackGaEvent("generate_lead", eventParams);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !formRef.current) return;
    const formEl = formRef.current;
    const params = buildPayload(formEl);
    setIsSubmitting(true);
    setStatus({ type: "sending", text: "Sending your consultation request..." });
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: params,
        redirect: "follow"
      });
      const rawText = await response.text();
      let parsed = null;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = null;
      }
      if (parsed?.result === "success" || response.ok) {
        setStatus({
          type: "success",
          text: "Success! Your consultation request has been sent."
        });
        trackSendMessageSuccess(params, "cors");
        formEl.reset();
        return;
      }
      trackGaEvent("contact_form_send_error", {
        form_name: "consultation_contact_form",
        form_location: isContactPage ? "contact_page" : "embedded_footer",
        page_path: normalizedPath,
        reason: "unconfirmed_response"
      });
      setStatus({
        type: "error",
        text: "Could not confirm submission. Please try again or message us on WhatsApp."
      });
    } catch {
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: params
        });
        setStatus({
          type: "success",
          text: "Success! Your consultation request has been sent."
        });
        trackSendMessageSuccess(params, "no_cors_fallback");
        formEl.reset();
      } catch {
        trackGaEvent("contact_form_send_error", {
          form_name: "consultation_contact_form",
          form_location: isContactPage ? "contact_page" : "embedded_footer",
          page_path: normalizedPath,
          reason: "network_error"
        });
        setStatus({
          type: "error",
          text: "Network error while sending. Please try again or reach us on WhatsApp."
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "contact-body", children: /* @__PURE__ */ jsxDEV("div", { className: "contact-container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "contact-info", children: [
      /* @__PURE__ */ jsxDEV("div", { children: isContactPage ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("h1", { className: "info-heading", children: "Book a Hair Transplant Consultation" }, void 0, false, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 163,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "info-sub", children: "Schedule an in-person surgical evaluation at Plot No. 10, Street 25-A, Sector F-6/2, Islamabad (Monday–Friday, 7:30 AM – 5:00 PM) or request a remote photo review with Dr. Mohammad Humayun Mohmand and Dr. Shahrukh Mohmand for FUE, FUT, or regenerative hair restoration." }, void 0, false, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 164,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ContactForm.jsx",
        lineNumber: 162,
        columnNumber: 15
      }, void 0) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("h2", { className: "info-heading", children: "Contact Us" }, void 0, false, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 170,
          columnNumber: 17
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { className: "info-sub", children: "Not sure what you need? The team at Hair Transplant Institute will be happy to listen to you and suggest ideas you hadn't considered." }, void 0, false, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 171,
          columnNumber: 17
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ContactForm.jsx",
        lineNumber: 169,
        columnNumber: 15
      }, void 0) }, void 0, false, {
        fileName: "/app/applet/src/components/ContactForm.jsx",
        lineNumber: 160,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("div", { className: "info-details", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "info-row", children: [
          /* @__PURE__ */ jsxDEV(Phone, { size: 15, className: "info-row-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 180,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Phone No: 051-8441444" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 181,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 179,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "info-row", children: [
          /* @__PURE__ */ jsxDEV(Smartphone, { size: 15, className: "info-row-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 184,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Cell No: 0321-5000242" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 185,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 183,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "info-row", children: [
          /* @__PURE__ */ jsxDEV(FaWhatsapp, { size: 15, className: "info-row-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 188,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "WhatsApp: 0321-5000242" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 189,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 187,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "info-row", children: [
          /* @__PURE__ */ jsxDEV(FaWhatsapp, { size: 15, className: "info-row-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 192,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "WhatsApp: +92-300-9558737" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 193,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 191,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "info-row", children: [
          /* @__PURE__ */ jsxDEV(Mail, { size: 15, className: "info-row-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 196,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Email Address: info@hti.com.pk" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 197,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 195,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "info-row", children: [
          /* @__PURE__ */ jsxDEV(Mail, { size: 15, className: "info-row-icon", "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 200,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "hairtransplantinstituteislmbd@gmail.com" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 201,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 199,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ContactForm.jsx",
        lineNumber: 178,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ContactForm.jsx",
      lineNumber: 159,
      columnNumber: 9
    }, void 0),
    /* @__PURE__ */ jsxDEV("div", { className: "contact-form-wrapper", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "form-header", children: [
        /* @__PURE__ */ jsxDEV("h3", { children: "We'd love to hear from you!" }, void 0, false, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 209,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("p", { children: "Let's get in touch" }, void 0, false, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 210,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ContactForm.jsx",
        lineNumber: 208,
        columnNumber: 11
      }, void 0),
      /* @__PURE__ */ jsxDEV("form", { ref: formRef, className: "contact-form", onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "cf-first-name", children: "First Name" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 215,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("input", { id: "cf-first-name", type: "text", name: "first_name", className: "form-input", placeholder: "John", required: true }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 216,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 214,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "cf-last-name", children: "Last Name" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 219,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("input", { id: "cf-last-name", type: "text", name: "last_name", className: "form-input", placeholder: "Doe", required: true }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 220,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 218,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "cf-email", children: "Email" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 224,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("input", { id: "cf-email", type: "email", name: "user_email", className: "form-input", placeholder: "john@example.com", required: true }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 225,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 223,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "cf-phone", children: "Phone number" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 228,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("input", { id: "cf-phone", type: "tel", name: "phone", className: "form-input", placeholder: "+92 300 0000000" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 229,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 227,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "form-group full-width", children: [
          /* @__PURE__ */ jsxDEV("label", { htmlFor: "cf-message", children: "Message" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 233,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("textarea", { id: "cf-message", name: "message", className: "form-input textarea", placeholder: "Type your message here..." }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 234,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 232,
          columnNumber: 13
        }, void 0),
        /* @__PURE__ */ jsxDEV("div", { className: "consent-section", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "consent-box", children: [
            /* @__PURE__ */ jsxDEV("input", { type: "checkbox", id: "sms-consent", name: "sms_consent" }, void 0, false, {
              fileName: "/app/applet/src/components/ContactForm.jsx",
              lineNumber: 239,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("label", { htmlFor: "sms-consent", children: [
              "I consent to receive texts. ",
              /* @__PURE__ */ jsxDEV("span", { className: "small-text", children: "Standard rates may apply." }, void 0, false, {
                fileName: "/app/applet/src/components/ContactForm.jsx",
                lineNumber: 240,
                columnNumber: 74
              }, void 0)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ContactForm.jsx",
              lineNumber: 240,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 238,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("div", { className: "consent-box", children: [
            /* @__PURE__ */ jsxDEV("input", { type: "checkbox", id: "email-consent", name: "email_consent" }, void 0, false, {
              fileName: "/app/applet/src/components/ContactForm.jsx",
              lineNumber: 243,
              columnNumber: 17
            }, void 0),
            /* @__PURE__ */ jsxDEV("label", { htmlFor: "email-consent", children: "I agree to receive emails regarding updates." }, void 0, false, {
              fileName: "/app/applet/src/components/ContactForm.jsx",
              lineNumber: 244,
              columnNumber: 17
            }, void 0)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 242,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 237,
          columnNumber: 13
        }, void 0),
        status.text && /* @__PURE__ */ jsxDEV("div", { className: `status-msg ${status.type}`, role: "status", "aria-live": "polite", children: status.text }, void 0, false, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 249,
          columnNumber: 15
        }, void 0),
        /* @__PURE__ */ jsxDEV("button", { type: "submit", className: "submit-btn", disabled: isSubmitting, children: [
          /* @__PURE__ */ jsxDEV(Send, { size: 15, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 255,
            columnNumber: 15
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: isSubmitting ? "Sending..." : "Send Message" }, void 0, false, {
            fileName: "/app/applet/src/components/ContactForm.jsx",
            lineNumber: 256,
            columnNumber: 15
          }, void 0)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ContactForm.jsx",
          lineNumber: 254,
          columnNumber: 13
        }, void 0)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ContactForm.jsx",
        lineNumber: 213,
        columnNumber: 11
      }, void 0)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ContactForm.jsx",
      lineNumber: 207,
      columnNumber: 9
    }, void 0)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ContactForm.jsx",
    lineNumber: 157,
    columnNumber: 7
  }, void 0) }, void 0, false, {
    fileName: "/app/applet/src/components/ContactForm.jsx",
    lineNumber: 156,
    columnNumber: 5
  }, void 0);
};
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      if (!scrollToTarget()) {
        const timer = setTimeout(() => {
          if (!scrollToTarget()) {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }
        }, 80);
        return () => clearTimeout(timer);
      }
      return void 0;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return void 0;
  }, [pathname, hash]);
  return null;
};
const WhatsAppWidget = () => {
  const phoneNumber = "923215000242";
  const message = "Hello! I am interested in your services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  return /* @__PURE__ */ jsxDEV(
    "a",
    {
      href: whatsappUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "whatsapp-floating-btn",
      "aria-label": "Contact HTI on WhatsApp",
      children: [
        /* @__PURE__ */ jsxDEV(
          "img",
          {
            src: "/assets/whatsapp-icon-sm.webp",
            alt: "",
            width: 32,
            height: 32,
            loading: "lazy",
            decoding: "async",
            className: "whatsapp-floating-icon",
            "aria-hidden": "true"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/WhatsAppWidget.jsx",
            lineNumber: 17,
            columnNumber: 7
          },
          void 0
        ),
        /* @__PURE__ */ jsxDEV("span", { className: "whatsapp-floating-text", children: "CONTACT US" }, void 0, false, {
          fileName: "/app/applet/src/components/WhatsAppWidget.jsx",
          lineNumber: 27,
          columnNumber: 7
        }, void 0)
      ]
    },
    void 0,
    true,
    {
      fileName: "/app/applet/src/components/WhatsAppWidget.jsx",
      lineNumber: 10,
      columnNumber: 5
    },
    void 0
  );
};
const MobileAppBar = () => {
  const { pathname } = useLocation();
  const normalized = pathname.replace(/\/$/, "") || "/";
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxDEV("nav", { className: "mobile-app-bar", "aria-label": "Mobile quick navigation", children: [
    /* @__PURE__ */ jsxDEV(
      Link,
      {
        to: "/",
        className: `mobile-app-tab ${normalized === "/" ? "active" : ""}`,
        onClick: scrollTop,
        children: [
          /* @__PURE__ */ jsxDEV(Home$1, { size: 20, strokeWidth: 2.1, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 21,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Home" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 22,
            columnNumber: 9
          }, void 0)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/MobileAppBar.jsx",
        lineNumber: 16,
        columnNumber: 7
      },
      void 0
    ),
    /* @__PURE__ */ jsxDEV(
      Link,
      {
        to: "/gallery",
        className: `mobile-app-tab ${normalized === "/gallery" || normalized.startsWith("/patient-details") ? "active" : ""}`,
        onClick: scrollTop,
        children: [
          /* @__PURE__ */ jsxDEV(Images, { size: 20, strokeWidth: 2.1, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 30,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Gallery" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 31,
            columnNumber: 9
          }, void 0)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/MobileAppBar.jsx",
        lineNumber: 25,
        columnNumber: 7
      },
      void 0
    ),
    /* @__PURE__ */ jsxDEV(
      Link,
      {
        to: "/fellowship",
        className: `mobile-app-tab ishrs-center-tab ${normalized === "/fellowship" ? "active" : ""}`,
        onClick: scrollTop,
        "aria-label": "ISHRS Fellowship",
        children: [
          /* @__PURE__ */ jsxDEV("span", { className: "ishrs-logo-badge", children: /* @__PURE__ */ jsxDEV(
            "img",
            {
              src: "/assets/ishrs-emblem-sm.webp",
              alt: "",
              width: 30,
              height: 30,
              loading: "lazy",
              decoding: "async",
              className: "ishrs-tab-logo",
              "aria-hidden": "true"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/MobileAppBar.jsx",
              lineNumber: 41,
              columnNumber: 11
            },
            void 0
          ) }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 40,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "ISHRS Fellowship" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 52,
            columnNumber: 9
          }, void 0)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/MobileAppBar.jsx",
        lineNumber: 34,
        columnNumber: 7
      },
      void 0
    ),
    /* @__PURE__ */ jsxDEV(
      Link,
      {
        to: "/videos",
        className: `mobile-app-tab ${normalized === "/videos" ? "active" : ""}`,
        onClick: scrollTop,
        children: [
          /* @__PURE__ */ jsxDEV(PlayCircle, { size: 20, strokeWidth: 2.1, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 60,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Videos" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 61,
            columnNumber: 9
          }, void 0)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/MobileAppBar.jsx",
        lineNumber: 55,
        columnNumber: 7
      },
      void 0
    ),
    /* @__PURE__ */ jsxDEV(
      Link,
      {
        to: "/contact",
        className: `mobile-app-tab ${normalized === "/contact" ? "active" : ""}`,
        onClick: scrollTop,
        children: [
          /* @__PURE__ */ jsxDEV(CalendarCheck, { size: 20, strokeWidth: 2.1, "aria-hidden": "true" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 69,
            columnNumber: 9
          }, void 0),
          /* @__PURE__ */ jsxDEV("span", { children: "Consult" }, void 0, false, {
            fileName: "/app/applet/src/components/MobileAppBar.jsx",
            lineNumber: 70,
            columnNumber: 9
          }, void 0)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/MobileAppBar.jsx",
        lineNumber: 64,
        columnNumber: 7
      },
      void 0
    )
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/MobileAppBar.jsx",
    lineNumber: 15,
    columnNumber: 5
  }, void 0);
};
const img1 = "/assets/3-FNYlSqz2.webp";
const zaeem4 = "/assets/4-fbcKi7X7.webp";
const zaeem5 = "/assets/5-CMLGmM0N.webp";
const zaeem6 = "/assets/6-BkkTPiOV.webp";
const zaeem7 = "/assets/7-OUTlGXlK.webp";
const zaeem8 = "/assets/8-BVPenhR-.webp";
const zaeem9 = "/assets/9-BOQMrCUb.webp";
const zaeem10 = "/assets/10-CaGWQb11.webp";
const Masab_After_1 = "/assets/Masab_After_1-DLnv1a3J.webp";
const Masab_After_2 = "/assets/Masab_After_2-DStiMeeR.webp";
const Masab_After_3 = "/assets/Masab_After_3-DSxz7mwu.webp";
const Masab_After_4 = "/assets/Masab_After_4-Dzjw_xzG.webp";
const Masab_After_5 = "/assets/Masab_After_5-Cyrs7s7U.webp";
const Masab_Before_1 = "/assets/Masab_Before_1-DS0NMBrf.webp";
const Masab_Before_2 = "/assets/Masab_Before_2-CdC2WzJs.webp";
const Masab_Before_3 = "/assets/Masab_Before_3-CYfRwd5F.webp";
const Masab_Before_4 = "/assets/Masab_Before_4-B4zjpyxT.webp";
const Masab_Before_5 = "/assets/Masab_Before_5-UD2FWrNg.webp";
const Saad_After_1 = "/assets/Saad_After_1-CVjBeFJI.webp";
const Saad_After_2 = "/assets/Saad_After_2-nCH_ZSRT.webp";
const Saad_After_3 = "/assets/Saad_After_3-DeD44p2P.webp";
const Saad_After_4 = "/assets/Saad_After_4-B74EKUbF.webp";
const Saad_After_5 = "/assets/Saad_After_5-DnJmbxDr.webp";
const Saad_Before_1 = "/assets/Saad_Before_1-BUBl58rt.webp";
const Saad_Before_2 = "/assets/Saad_Before_2-eWwKuxOf.webp";
const Saad_Before_3 = "/assets/Saad_Before_3-DMojHu6Y.webp";
const Saad_Before_4 = "/assets/Saad_Before_4-CfHNvJC8.webp";
const Saad_Before_5 = "/assets/Saad_Before_5-BOh2ZtOL.webp";
const Wajahat_After_1 = "/assets/Wajahat_After_1-BKmmPLjX.webp";
const Wajahat_After_2 = "/assets/Wajahat_After_2-MrH8YgPJ.webp";
const Wajahat_After_3 = "/assets/Wajahat_After_3-BLhwbfJz.webp";
const Wajahat_After_4 = "/assets/Wajahat_After_4-D5niZUNZ.webp";
const Wajahat_Before_1 = "/assets/Wajahat_Before_1-fmsJxDXQ.webp";
const Wajahat_Before_2 = "/assets/Wajahat_Before_2-CFX-C35T.webp";
const Wajahat_Before_3 = "/assets/Wajahat_Before_3-DS437a0m.webp";
const Wajahat_Before_4 = "/assets/Wajahat_Before_4-Bts5sim0.webp";
const Janjua_After_1 = "/assets/Janjua_After_1-CG1EyoSd.webp";
const Janjua_After_2 = "/assets/Janjua_After_2-CEowjjVA.webp";
const Janjua_After_3 = "/assets/Janjua_After_3-a3Q6--0m.webp";
const Janjua_After_4 = "/assets/Janjua_After_4-DPutUcJi.webp";
const Janjua_Before_1 = "/assets/Janjua_Before_1-DtM73qS8.webp";
const Janjua_Before_2 = "/assets/Janjua_Before_2-BxPP9x5y.webp";
const Janjua_Before_3 = "/assets/Janjua_Before_3-DR8W1vWe.webp";
const Janjua_Before_4 = "/assets/Janjua_Before_4-CMMRF_vC.webp";
const Naveed_After_1 = "/assets/Naveed_After_1-BU1J04ox.webp";
const Naveed_After_2 = "/assets/Naveed_After_2-BEduKqq3.webp";
const Naveed_After_3 = "/assets/Naveed_After_3-DwZF-xUy.webp";
const Naveed_After_4 = "/assets/Naveed_After_4-Ba2AhRJe.webp";
const Naveed_After_5 = "/assets/Naveed_After_5-BUj89NdN.webp";
const Naveed_Before_1 = "/assets/Naveed_Before_1-hAb2ZZ86.webp";
const Naveed_Before_2 = "/assets/Naveed_Before_2-Duv47HLh.webp";
const Naveed_Before_3 = "/assets/Naveed_Before_3-jLZmpGr5.webp";
const Naveed_Before_4 = "/assets/Naveed_Before_4-B1quDhEW.webp";
const Naveed_Before_5 = "/assets/Naveed_Before_5-Bs35LnaW.webp";
const Abdullah_After_1 = "/assets/Abdullah_After_1-AChJbftv.webp";
const Abdullah_After_2 = "/assets/Abdullah_After_2-CTgOBu_A.webp";
const Abdullah_After_3 = "/assets/Abdullah_After_3-DKAPqmLP.webp";
const Abdullah_After_4 = "/assets/Abdullah_After_4-DKXCAKQo.webp";
const Abdullah_After_5 = "/assets/Abdullah_After_5-B4Fe9Xhp.webp";
const Abdullah_After_6 = "/assets/Abdullah_After_6-2vUjH2Ow.webp";
const Abdullah_Before_1 = "/assets/Abdullah_Before_1-Viad4f91.webp";
const Abdullah_Before_2 = "/assets/Abdullah_Before_2-DtEmaosc.webp";
const Abdullah_Before_3 = "/assets/Abdullah_Before_3-BBBCVmkI.webp";
const Abdullah_Before_4 = "/assets/Abdullah_Before_4-DOmOvovC.webp";
const Abdullah_Before_5 = "/assets/Abdullah_Before_5-Covk115v.webp";
const Abdullah_Before_6 = "/assets/Abdullah_Before_6-w5rwO66o.webp";
const Zubair_After_1 = "/assets/Zubair_After_1-lil5Nw_A.webp";
const Zubair_After_2 = "/assets/Zubair_After_2-j_bNVOTg.webp";
const Zubair_After_3 = "/assets/Zubair_After_3-C7fnaUvq.webp";
const Zubair_After_4 = "/assets/Zubair_After_4-0KbrAVON.webp";
const Zubair_After_5 = "/assets/Zubair_After_5-C_NNSjVI.webp";
const Zubair_Before_1 = "/assets/Zubair_Before_1-DH2GqDis.webp";
const Zubair_Before_2 = "/assets/Zubair_Before_2-BbbP2M2x.webp";
const Zubair_Before_3 = "/assets/Zubair_Before_3-DZ4Y6SBR.webp";
const Zubair_Before_4 = "/assets/Zubair_Before_4-CEFni23f.webp";
const Zubair_Before_5 = "/assets/Zubair_Before_5-COJi2yDl.webp";
const Sufian_After_1 = "/assets/Sufian_After_1-BOO-L8Tn.webp";
const Sufian_After_2 = "/assets/Sufian_After_2-hpAHvHtj.webp";
const Sufian_After_3 = "/assets/Sufian_After_3-esEYvIaI.webp";
const Sufian_After_4 = "/assets/Sufian_After_4-CjJwe4Hg.webp";
const Sufian_After_5 = "/assets/Sufian_After_5-BR1J5La9.webp";
const Sufian_Before_1 = "/assets/Sufian_Before_1-Dd3E9RnU.webp";
const Sufian_Before_2 = "/assets/Sufian_Before_2-DBR9EbWZ.webp";
const Sufian_Before_3 = "/assets/Sufian_Before_3-MwyMyspw.webp";
const Sufian_Before_4 = "/assets/Sufian_Before_4-DOx3ig2v.webp";
const Sufian_Before_5 = "/assets/Sufian_Before_5-DkpPJybW.webp";
const Zain_After_1 = "/assets/Zain_After_1-r7tWV0DU.webp";
const Zain_After_2 = "/assets/Zain_After_2-CES2wbDZ.webp";
const Zain_After_3 = "/assets/Zain_After_3-8h9mp2g2.webp";
const Zain_After_4 = "/assets/Zain_After_4-4ZC_Y_nB.webp";
const Zain_Before_1 = "/assets/Zain_Before_1-DmIAmUSX.webp";
const Zain_Before_2 = "/assets/Zain_Before_2-D-TM2jHP.webp";
const Zain_Before_3 = "/assets/Zain_Before_3-CH9SVAiL.webp";
const Zain_Before_4 = "/assets/Zain_Before_4-bU5Wix4n.webp";
const Shahid_After_1 = "/assets/Shahid_After_1-bpzrqIsC.webp";
const Shahid_After_2 = "/assets/Shahid_After_2-CRK4y21L.webp";
const Shahid_After_3 = "/assets/Shahid_After_3-L95sHLek.webp";
const Shahid_After_4 = "/assets/Shahid_After_4-D_EI-KQ8.webp";
const Shahid_After_5 = "/assets/Shahid_After_5-rDQ9dzuU.webp";
const Shahid_Before_1 = "/assets/Shahid_Before_1-5MN1IfVD.webp";
const Shahid_Before_2 = "/assets/Shahid_Before_2-BAbC04F9.webp";
const Shahid_Before_3 = "/assets/Shahid_Before_3-D3pIKdAe.webp";
const Shahid_Before_4 = "/assets/Shahid_Before_4-DPo0CBSn.webp";
const Shahid_Before_5 = "/assets/Shahid_Before_5-PpQ4AApm.webp";
const patientDetailsData = {
  "zaeem-ahmed": {
    name: "Zaeem Ahmed",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "2,798 Grafts (Single FUE Session)",
    targetZone: "Frontal Hairline, Temples & Crown",
    title: "Frontal Temporal Crown Restoration",
    description: "2,798-graft FUE hair restoration designed to rebuild the frontal hairline and extend coverage to the crown.",
    clinicalNotes: "Performed for a 29-year-old male patient at Hair Transplant Institute Islamabad, this 2,798-graft FUE procedure used single-hair follicular units along an irregular feathered frontal hairline backed by multi-hair grafts across the midscalp and crown to maximize natural coverage while keeping occipital donor extraction uniform.",
    images: [
      {
        src: ZaeemBefore,
        title: "Front View",
        label: "BEFORE"
      },
      {
        src: ZaeemAfter,
        title: "Front View",
        label: "AFTER"
      },
      {
        src: img1,
        title: "Front View",
        label: "BEFORE"
      },
      {
        src: zaeem4,
        title: "Front View",
        label: "AFTER"
      },
      {
        src: zaeem5,
        title: "Back View",
        label: "BEFORE"
      },
      {
        src: zaeem6,
        title: "Back View",
        label: "AFTER"
      },
      {
        src: zaeem7,
        title: "Side View",
        label: "BEFORE"
      },
      {
        src: zaeem8,
        title: "Side View",
        label: "AFTER"
      },
      {
        src: zaeem9,
        title: "Side View",
        label: "BEFORE"
      },
      {
        src: zaeem10,
        title: "Side View",
        label: "AFTER"
      }
    ]
  },
  // =====================================
  // MASAB ANWAR
  // =====================================
  "masab-anwar": {
    name: "Masab Anwar",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "3,188 Grafts (Single FUE Session)",
    targetZone: "Frontal Third, Midscalp & Crown",
    title: "Full Scalp Front Restoration",
    description: "3,188-graft FUE hair restoration to improve frontal, midscalp and crown density.",
    clinicalNotes: "At age 28, Masab Anwar underwent a 3,188-graft FUE restoration in Islamabad designed to re-establish facial framing along the frontal hairline and reinforce thinning midscalp and vertex density with natural follicular exit angles.",
    images: [
      {
        src: Masab_Before_1,
        label: "BEFORE",
        title: "Crown View"
      },
      {
        src: Masab_After_1,
        label: "AFTER",
        title: "Crown View"
      },
      {
        src: Masab_Before_2,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Masab_After_2,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Masab_Before_3,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Masab_After_3,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Masab_Before_4,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Masab_After_4,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Masab_Before_5,
        label: "BEFORE",
        title: "Back view"
      },
      {
        src: Masab_After_5,
        label: "AFTER",
        title: "Back View"
      }
    ]
  },
  // =====================================
  // DR. MUHAMMAD SAAD
  // =====================================
  "muhammad-saad": {
    name: "Dr. M. Saad",
    procedure: "Hybrid Combo (FUT + FUE)",
    procedureLink: "/service/hybrid-combo-fut-fue",
    graftCount: "4,507 Grafts (3,264 FUT + 1,243 FUE)",
    targetZone: "Frontal Hairline, Temples, Midscalp & Crown",
    title: "Full Scalp Restoration",
    description: "4,507-graft FUE and FUT restoration for hairline and full scalp coverage.",
    clinicalNotes: "A 23-year-old physician underwent a 4,507-graft hybrid mega-session combining Linear Strip Excision (3,264 FUT grafts with trichophytic closure) and FUE micro-punch harvesting (1,243 grafts) to lower a high hairline and deliver complete scalp density.",
    images: [
      {
        src: Saad_Before_1,
        label: "BEFORE",
        title: "Front View"
      },
      {
        src: Saad_After_1,
        label: "AFTER",
        title: "Front View"
      },
      {
        src: Saad_Before_2,
        label: "BEFORE",
        title: "Crown View"
      },
      {
        src: Saad_After_2,
        label: "AFTER",
        title: "Crown View"
      },
      {
        src: Saad_Before_3,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Saad_After_3,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Saad_Before_4,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Saad_After_4,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Saad_Before_5,
        label: "BEFORE",
        title: "Back View"
      },
      {
        src: Saad_After_5,
        label: "AFTER",
        title: "Back View"
      }
    ]
  },
  // =====================================
  // PATIENT 4
  // =====================================
  "patient-4": {
    name: "Patient",
    procedure: "Hybrid Combo (FUT + FUE)",
    procedureLink: "/service/hybrid-combo-fut-fue",
    graftCount: "2,000+ Grafts",
    targetZone: "Frontal Hairline & Temporal Peaks",
    title: "FUT + FUE (Hybrid) Hair Transplant",
    description: "2,000+ graft FUT + FUE (Hybrid) hair transplant restoration.",
    clinicalNotes: "Strategic follicular unit transplantation planned at HTI Islamabad to restore receding frontotemporal angles, refine temple peak continuity, and add natural frontal hairline fullness across five multi-angle clinical comparison views.",
    images: [
      {
        src: Naveed_Before_1,
        label: "BEFORE",
        title: "Crown View"
      },
      {
        src: Naveed_After_1,
        label: "AFTER",
        title: "Crown View"
      },
      {
        src: Naveed_Before_2,
        label: "BEFORE",
        title: "Frontal View"
      },
      {
        src: Naveed_After_2,
        label: "AFTER",
        title: "Frontal View"
      },
      {
        src: Naveed_Before_3,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Naveed_After_3,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Naveed_Before_4,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Naveed_After_4,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Naveed_Before_5,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Naveed_After_5,
        label: "AFTER",
        title: "Side View"
      }
    ]
  },
  // =====================================
  // WAJAHAT CH
  // =====================================
  "wajahat-ch": {
    name: "Wajahat Ch",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "3,571 Grafts (Dense-Pack Session)",
    targetZone: "Frontal Hairline & Frontotemporal Angles",
    title: "Tempro Frontal Restoration",
    description: "3,571-graft FUE dense-pack procedure.",
    clinicalNotes: "Performed for a 26-year-old patient to lower a naturally high frontal hairline and densely pack thinning frontotemporal recessions with natural single-hair micro-irregularities and matching shaft curvature.",
    images: [
      {
        src: Wajahat_Before_1,
        label: "BEFORE",
        title: "Frontal View"
      },
      {
        src: Wajahat_After_1,
        label: "AFTER",
        title: "Frontal View"
      },
      {
        src: Wajahat_Before_2,
        label: "BEFORE",
        title: "Crown View"
      },
      {
        src: Wajahat_After_2,
        label: "AFTER",
        title: "Crown View"
      },
      {
        src: Wajahat_Before_3,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Wajahat_After_3,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Wajahat_Before_4,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Wajahat_After_4,
        label: "AFTER",
        title: "Side View"
      }
    ]
  },
  // =====================================
  // RASHID JANJUA
  // =====================================
  "rashid-janjua": {
    name: "Rashid Janjua",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "3,055 Grafts",
    targetZone: "Frontal Hairline, Midscalp & Crown",
    title: "Front Midscalp Restoration",
    description: "3,055-graft FUE procedure for frontal and midscalp density.",
    clinicalNotes: "A 42-year-old patient received 3,055 follicular unit grafts via precision FUE in Islamabad, restoring natural anterior framing and continuous midscalp volume visible across frontal, crown, side, and donor back photographs.",
    images: [
      {
        src: Janjua_Before_1,
        label: "BEFORE",
        title: "Back View"
      },
      {
        src: Janjua_After_1,
        label: "AFTER",
        title: "Back View"
      },
      {
        src: Janjua_Before_2,
        label: "BEFORE",
        title: "Crown View"
      },
      {
        src: Janjua_After_2,
        label: "AFTER",
        title: "Crown View"
      },
      {
        src: Janjua_Before_3,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Janjua_After_3,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Janjua_Before_4,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Janjua_After_4,
        label: "AFTER",
        title: "Side View"
      }
    ]
  },
  // ==================== ZUBAIR ====================
  "newpat-1": {
    name: "Zubair",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "Individualized FUE Session",
    targetZone: "Frontal Hairline & Vertex Crown",
    title: "Zubair — Crown & Frontal Density FUE",
    description: "Precision FUE restoration for Zubair at HTI Islamabad, rebuilding frontal framing and strengthening vertex crown fullness across five multi-angle comparisons.",
    clinicalNotes: "Donor-preserved FUE implantation tailored to match native hair curl and swirl direction across both the frontal hairline and vertex crown, documented under uniform lighting before and after full growth maturation.",
    images: [
      { src: Zubair_Before_1, label: "BEFORE", title: "Front View" },
      { src: Zubair_After_1, label: "AFTER", title: "Front View" },
      { src: Zubair_Before_2, label: "BEFORE", title: "Crown View" },
      { src: Zubair_After_2, label: "AFTER", title: "Crown View" },
      { src: Zubair_Before_3, label: "BEFORE", title: "Side View" },
      { src: Zubair_After_3, label: "AFTER", title: "Side View" },
      { src: Zubair_Before_4, label: "BEFORE", title: "Side View" },
      { src: Zubair_After_4, label: "AFTER", title: "Side View" },
      { src: Zubair_Before_5, label: "BEFORE", title: "Side View" },
      { src: Zubair_After_5, label: "AFTER", title: "Side View" }
    ]
  },
  // ==================== SUFIAN ====================
  "sufian-naeem": {
    name: "Sufian Naeem",
    procedure: "Hybrid Combo (FUT + FUE)",
    procedureLink: "/service/hybrid-combo-fut-fue",
    graftCount: "Combined FUT + FUE Session",
    targetZone: "Frontal Hairline, Midscalp & Crown",
    title: "Sufian Naeem — Combined FUT & FUE Restoration",
    description: "Combined microscopic FUT and FUE hair transplant for Sufian Naeem, designed to deliver balanced frontal hairline framing and uniform crown density.",
    clinicalNotes: "Stereomicroscopically dissected follicular units paired with supplementary FUE harvesting allowed safe donor conservation while achieving consistent density from the hairline back through the crown.",
    images: [
      { src: Sufian_Before_1, label: "BEFORE", title: "Crown View" },
      { src: Sufian_After_1, label: "AFTER", title: "Crown View" },
      { src: Sufian_Before_2, label: "BEFORE", title: "Frontal View" },
      { src: Sufian_After_2, label: "AFTER", title: "Frontal View" },
      { src: Sufian_Before_3, label: "BEFORE", title: "Side View" },
      { src: Sufian_After_3, label: "AFTER", title: "Side View" },
      { src: Sufian_Before_4, label: "BEFORE", title: "Side View" },
      { src: Sufian_After_4, label: "AFTER", title: "Side View" },
      { src: Sufian_Before_5, label: "BEFORE", title: "Side View" },
      { src: Sufian_After_5, label: "AFTER", title: "Side View" }
    ]
  },
  // ==================== ZAIN UL ABDIN ====================
  "zain-ul-abdin": {
    name: "Zain ul Abdin",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "Targeted Hairline FUE Session",
    targetZone: "Frontal Hairline & Temples",
    title: "Zain ul Abdin — Natural Hairline Lowering (FUE)",
    description: "Targeted FUE hairline lowering and frontotemporal refinement for Zain ul Abdin, photographed from frontal, crown, side, and donor back angles.",
    clinicalNotes: "High-precision single-hair graft placement at acute forward exit angles created a natural, undetectable frontal hairline transition with rapid donor scalp healing.",
    images: [
      { src: Zain_Before_1, label: "BEFORE", title: "Crown View" },
      { src: Zain_After_1, label: "AFTER", title: "Crown View" },
      { src: Zain_Before_2, label: "BEFORE", title: "Frontal View" },
      { src: Zain_After_2, label: "AFTER", title: "Frontal View" },
      { src: Zain_Before_3, label: "BEFORE", title: "Side View" },
      { src: Zain_After_3, label: "AFTER", title: "Side View" },
      { src: Zain_Before_4, label: "BEFORE", title: "Back View" },
      { src: Zain_After_4, label: "AFTER", title: "Back View" }
    ]
  },
  // ==================== SHAHID ====================
  "newpat-4": {
    name: "Shahid",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "Comprehensive Top & Hairline FUE",
    targetZone: "Frontal Hairline, Midscalp & Crown",
    title: "Shahid — Full Top & Hairline FUE Case",
    description: "Comprehensive FUE hair transplantation for Shahid at HTI Islamabad, restoring natural directional flow across the hairline, midscalp, and crown.",
    clinicalNotes: "Surgeon-led graft distribution across the anterior hairline, midscalp, and crown whorl created natural styling volume and clean donor preservation visible across five clinical angles.",
    images: [
      { src: Shahid_Before_1, label: "BEFORE", title: "Crown View" },
      { src: Shahid_After_1, label: "AFTER", title: "Crown View" },
      { src: Shahid_Before_2, label: "BEFORE", title: "Crown View" },
      { src: Shahid_After_2, label: "AFTER", title: "Crown View" },
      { src: Shahid_Before_3, label: "BEFORE", title: "Side View" },
      { src: Shahid_After_3, label: "AFTER", title: "Side View" },
      { src: Shahid_Before_4, label: "BEFORE", title: "Side View" },
      { src: Shahid_After_4, label: "AFTER", title: "Side View" },
      { src: Shahid_Before_5, label: "BEFORE", title: "Top View" },
      { src: Shahid_After_5, label: "AFTER", title: "Side View" }
    ]
  },
  // =====================================
  // ABDULLAH
  // =====================================
  "abdullah": {
    name: "Abdullah",
    procedure: "Linear Strip Excision (FUT)",
    procedureLink: "/service/linear-strip-excision-fut",
    graftCount: "High-Yield Microscopic FUT",
    targetZone: "Frontal Hairline, Midscalp & Crown",
    title: "Abdullah — FUT Full-Zone Density Restoration",
    description: "Surgeon-led Linear Strip Excision (FUT) procedure with trichophytic donor closure for Abdullah, restoring frontal definition and midscalp fullness across 6 views.",
    clinicalNotes: "Trichophytic linear closure allows surrounding hair to grow directly through the fine donor line, while stereomicroscopic graft dissection maximizes follicular survival across frontal, lateral, and vertex zones.",
    images: [
      {
        src: Abdullah_Before_1,
        label: "BEFORE",
        title: "Crown View"
      },
      {
        src: Abdullah_After_1,
        label: "AFTER",
        title: "Crown View"
      },
      {
        src: Abdullah_Before_2,
        label: "BEFORE",
        title: "Frontal View"
      },
      {
        src: Abdullah_After_2,
        label: "AFTER",
        title: "Frontal View"
      },
      {
        src: Abdullah_Before_3,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Abdullah_After_3,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Abdullah_Before_4,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Abdullah_After_4,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Abdullah_Before_5,
        label: "BEFORE",
        title: "Side View"
      },
      {
        src: Abdullah_After_5,
        label: "AFTER",
        title: "Side View"
      },
      {
        src: Abdullah_Before_6,
        label: "BEFORE",
        title: "Back View"
      },
      {
        src: Abdullah_After_6,
        label: "AFTER",
        title: "Back View"
      }
    ]
  },
  // ==================== GALLERY & SERVICE LINKED CASES ====================
  "newpat-3": {
    name: "Tariq Mehmood",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "Single-Session FUE",
    targetZone: "Frontal Hairline & Midscalp",
    title: "Frontal & Midscalp FUE Density Case",
    description: "Single-session FUE hair restoration case at Hair Transplant Institute Islamabad demonstrating natural frontal hairline reconstruction and balanced midscalp coverage.",
    clinicalNotes: "Designed to strengthen anterior density and rebuild a natural age-appropriate hairline with minimal downtime and uniform occipital donor recovery.",
    images: [
      { src: newpat3bef, label: "BEFORE", title: "Frontal & Midscalp View" },
      { src: newpat3aft, label: "AFTER", title: "Frontal & Midscalp Result" }
    ]
  },
  "newpat-6": {
    name: "Kamran Siddiqui",
    procedure: "Follicular Unit Extraction (FUE)",
    procedureLink: "/service/follicular-unit-extraction",
    graftCount: "Targeted FUE Session",
    targetZone: "Hairline & Vertex Transition",
    title: "Hairline & Vertex FUE Transformation",
    description: "Minimally invasive FUE graft implantation focused on natural feathering along the frontal hairline and sustained donor zone preservation.",
    clinicalNotes: "Multi-caliber graft placement transitioned smoothly from single-hair anterior units into thicker multi-hair units across the central scalp for durable density.",
    images: [
      { src: newpat6bef$1, label: "BEFORE", title: "Pre-Procedure View" },
      { src: newpat6aft$1, label: "AFTER", title: "Post-Growth FUE Result" }
    ]
  },
  "zeeshan-irfan-fut": {
    name: "Zeeshan Irfan",
    procedure: "Linear Strip Excision (FUT)",
    procedureLink: "/service/linear-strip-excision-fut",
    graftCount: "High-Yield Linear Strip (FUT)",
    targetZone: "Frontal & Midscalp Coverage",
    title: "Zeeshan Irfan — Linear Strip (FUT) Case",
    description: "High-yield Linear Strip Excision (FUT) procedure performed at HTI Islamabad to restore dense frontal and midscalp growth in a single planned surgical session.",
    clinicalNotes: "Using safe-zone occipital strip harvesting and stereomicroscopic follicular separation, high graft yield restored thick frontal framing while keeping surrounding donor density intact.",
    images: [
      { src: ZeeshanBefore, label: "BEFORE", title: "Frontal View Before FUT" },
      { src: ZeeshanAfter, label: "AFTER", title: "Frontal View After FUT" }
    ]
  },
  "ayaz-laghari": {
    name: "Ayaz Laghari",
    procedure: "Hybrid Combo (FUT + FUE)",
    procedureLink: "/service/hybrid-combo-fut-fue",
    graftCount: "Combined FUT + FUE Session",
    targetZone: "Frontal Hairline & Top Coverage",
    title: "Ayaz Laghari — Hybrid FUT + FUE Case",
    description: "Combined FUT and FUE surgical restoration maximizing safe donor yield for Ayaz Laghari with natural hairline symmetry and comprehensive scalp coverage.",
    clinicalNotes: "Hybrid harvesting combined strip yield with FUE refinement to achieve broad scalp coverage in a single surgical plan without over-thinning any donor region.",
    images: [
      { src: AyazBefore, label: "BEFORE", title: "Pre-Procedure Hybrid Case" },
      { src: AyazAfter, label: "AFTER", title: "Post-Procedure Hybrid Result" }
    ]
  },
  "rana-naveed": {
    name: "Ex Cricketer Rana Naveed",
    procedure: "FUE + Regenerative Support",
    procedureLink: "/service/prp-prf",
    graftCount: "FUE + Growth-Factor Support",
    targetZone: "Frontal Hairline & Overall Scalp Support",
    title: "Rana Naveed — Hairline & Regenerative Support",
    description: "Surgeon-led hair restoration combined with regenerative follicular growth-factor therapy for former international cricketer Rana Naveed at HTI Islamabad.",
    clinicalNotes: "Combining surgical follicular placement with regenerative scalp therapy supported strong graft maturation, native hair caliber, and natural hairline aesthetics.",
    images: [
      { src: RanaBefore, label: "BEFORE", title: "Pre-Restoration View" },
      { src: RanaAfter, label: "AFTER", title: "Post-Restoration Result" }
    ]
  }
};
const fueGuideCover = "/assets/fue-guide-DNOtSBR5.webp";
const recoveryCover = "/assets/recovery-timeline-CHL1lV0-.webp";
const prpExosomesCover = "/assets/prp-exosomes-C19B4dRj.webp";
const facialHairCover = "/assets/facial-hair-CRCCAtLl.webp";
const BLOG_COVER_MAP = {
  fue: fueGuideCover,
  recovery: recoveryCover,
  prp: prpExosomesCover,
  facial: facialHairCover
};
function resolveBlogCoverImage(coverPreset, coverUrl) {
  if (coverPreset === "custom" && coverUrl && /^https?:\/\/|^\/assets\//i.test(coverUrl)) {
    return coverUrl;
  }
  return BLOG_COVER_MAP[coverPreset] || fueGuideCover;
}
const BLOG_CATEGORIES = [
  { id: "all", label: "All Articles" },
  { id: "methods", label: "FUE & FUT Methods" },
  { id: "facial-hair", label: "Facial Hair" },
  { id: "supportive-care", label: "Supportive Care" },
  { id: "recovery-cost", label: "Recovery & Cost" }
];
const MEDICAL_DISCLAIMER = "Medical Disclaimer: This article is published for general patient education only. It does not constitute a formal medical diagnosis, substitute for an in-person clinical scalp examination, or guarantee identical individual graft survival, density, or healing speed. All surgical plans at Hair Transplant Institute Islamabad and Peshawar are individualized after direct surgeon evaluation.";
const blogPosts = [
  {
    slug: "fue-hair-transplant-islamabad",
    seoTitle: "FUE Hair Transplant in Islamabad: Graft Planning & Design | HTI",
    metaDescription: "Learn how FUE hair transplant works in Islamabad: candidacy assessment, donor preservation, natural hairline design, and surgeon-led safety at HTI.",
    h1: "FUE Hair Transplant in Islamabad: Procedure, Graft Planning & Natural Hairline Design",
    categoryId: "methods",
    categoryLabel: "FUE & FUT Methods",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-16",
    readTime: "6 min read",
    authorId: "m-humayun-mohmand",
    authorName: "Dr. Mohammad Humayun Mohmand",
    authorCredentials: "MBBS, FRCS (Ed), ABHRS, FISHRS",
    reviewedBy: "Reviewed by HTI Surgical Board · Islamabad & Peshawar",
    coverPreset: "fue",
    coverUrl: "",
    coverImage: fueGuideCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt: "Clinical follicular unit extraction (FUE) hair restoration planning session at HTI Islamabad",
    excerpt: "Understanding micro-punch follicular extraction, safe donor zone boundaries, and why hairline angulation matters more than inflated graft numbers.",
    featured: true,
    keyTakeaways: [
      "True FUE extracts intact 1- to 4-hair follicular units individually from the safe permanent donor scalp without a linear scar.",
      "Over-harvesting the donor area for artificial mega-session targets permanently thins the back of the head and limits future options.",
      "Natural front-edge realism relies on single-hair grafts placed at irregular micro-angles rather than straight lines."
    ],
    sections: [
      {
        id: "what-is-fue",
        heading: "What FUE Hair Restoration Actually Involves",
        paragraphs: [
          "Follicular Unit Extraction (FUE) is a minimally invasive surgical technique in which individual follicular groupings are harvested one by one from the occipital and parietal donor scalp using precision micro-punches typically measuring 0.75 mm to 0.9 mm in diameter.",
          "Because no linear strip of scalp is removed, healing leaves tiny pinpoint dots that fade into surrounding hair within days, making FUE popular among patients in Islamabad and Peshawar who prefer shorter hairstyles."
        ],
        bullets: [
          "Local anesthesia keeps the patient comfortable and awake throughout the day.",
          "Extracted follicles are hydrated in chilled holding solution and sorted under stereo-microscopes by hair-per-graft count.",
          "Recipient sites are created first by the lead surgeon to dictate angle, depth, direction, and natural whorl geometry."
        ]
      },
      {
        id: "candidacy-and-planning",
        heading: "Evaluating Candidacy, Donor Density & Future Hair Loss",
        paragraphs: [
          "A successful FUE procedure begins long before the first extraction. During consultation, a board-certified surgeon measures donor density (follicular units per square centimeter), hair shaft caliber, scalp laxity, and the stability of androgenetic alopecia."
        ],
        subsections: [
          {
            heading: "Why Donor Preservation Comes First",
            paragraphs: [
              "Every person has a finite permanent donor reserve. Harvesting too many grafts in a single aggressive session creates a moth-eaten appearance in the back of the scalp and compromises blood supply to newly implanted grafts."
            ]
          },
          {
            heading: "Preparing for Your Islamabad Consultation",
            paragraphs: [
              "Bring a brief list of current medications, past scalp treatments such as minoxidil or finasteride, and clear family hair-loss history so your surgeon can design a hairline that ages naturally over the next 20 years."
            ]
          }
        ]
      },
      {
        id: "natural-hairline-design",
        heading: "How Surgeons Build an Age-Appropriate Hairline",
        paragraphs: [
          "Unnatural transplants almost always fail in three predictable ways: a flat ruler-straight front border, multi-hair grafts placed in the first millimeter, or steep vertical angulation that causes hairs to stick upright."
        ],
        numbered: [
          "Zone 1 (Transition Line): Exclusively fine single-hair follicular units placed in subtle macro- and micro-irregularities.",
          "Zone 2 (Framing Density): Soft two-hair units angled gently forward (15 to 25 degrees) to create visual fullness.",
          "Mid-Scalp & Temporal Peaks: Blended three- and four-hair units supporting bridge coverage without starving the crown."
        ]
      },
      {
        id: "surgeon-vs-technician",
        heading: "Why Surgeon-Led Care Matters in Pakistan",
        paragraphs: [
          "International societies including the ISHRS warn patients against unlicensed clinics where non-physician technicians harvest and design the hairline independently. At Hair Transplant Institute (HTI), diagnosis, hairline blueprint, donor distribution, and site creation remain directly in the hands of FRCS and FCPS surgeons."
        ]
      }
    ],
    internalLinks: [
      { label: "Explore Follicular Unit Extraction (FUE)", to: "/service/follicular-unit-extraction" },
      { label: "Compare FUE & FUT Procedures", to: "/services" },
      { label: "View Verified Before & After Results", to: "/gallery" },
      { label: "Hair Transplant Cost in Pakistan", to: "/hair-transplant-cost-pakistan" }
    ],
    faq: [
      {
        q: "How many grafts are typical for an FUE hairline in Islamabad?",
        a: "Early hairline and frontal recession typically require 1,800 to 2,600 grafts, while broader frontal-to-midscalp coverage often ranges between 2,800 and 4,000+ grafts depending on safe donor density."
      },
      {
        q: "When can I return to office work after FUE surgery?",
        a: "Most desk-based patients resume light work within 3 to 5 days once donor soreness settles and swelling subsides, though heavy gym workouts wait 14 days."
      }
    ]
  },
  {
    slug: "hair-transplant-recovery-timeline",
    seoTitle: "Hair Transplant Recovery Timeline: Day 1 to 12 Months | HTI",
    metaDescription: "Complete week-by-week hair transplant recovery guide: first wash, crust shedding, shock loss phase, and realistic month 3 to month 12 growth.",
    h1: "Hair Transplant Recovery Timeline: Day 1 to 12 Months After Surgery",
    categoryId: "recovery-cost",
    categoryLabel: "Recovery & Cost",
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-16",
    readTime: "7 min read",
    authorId: "dr-shahrukh",
    authorName: "Dr. Shahrukh Mohmand",
    authorCredentials: "MBBS, FCPS (Plastic Surgery), ISHRS",
    reviewedBy: "Reviewed by HTI Surgical Board · Islamabad & Peshawar",
    coverPreset: "recovery",
    coverUrl: "",
    coverImage: recoveryCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt: "Post-operative healing stages and scalp assessment during hair restoration recovery",
    excerpt: "Know what is normal at each stage of healing—from gentle saline care in week one to temporary shedding at week three and mature density at one year.",
    featured: false,
    keyTakeaways: [
      "Tiny crusts around newly placed grafts dissolve cleanly with gentle clinic-guided washing between days 7 and 10.",
      "Temporary shedding of transplanted hair shafts around weeks 2 to 6 is a normal resting phase, not graft failure.",
      "Visible new sprouts appear around months 3 to 4, thickening noticeably through months 8 to 12."
    ],
    sections: [
      {
        id: "days-1-to-10",
        heading: "Days 1 to 10: Protecting Newly Placed Grafts",
        paragraphs: [
          "The first 72 hours after FUE or FUT are dedicated to letting fibrin naturally anchor every transplanted follicle into its recipient micro-channel. Sleeping elevated on two pillows reduces forehead swelling."
        ],
        numbered: [
          "Days 1–2: Keep the recipient zone completely dry and untouched; mist only with sterile saline if instructed.",
          "Days 3–5: Begin gentle lather-patting washes using mild clinic-recommended shampoo—never direct high-pressure shower streams.",
          "Days 7–10: Crusts soften and shed smoothly during warm soaking washes without picking or scratching."
        ]
      },
      {
        id: "weeks-2-to-8",
        heading: 'Weeks 2 to 8: The Normal Shedding ("Shock Loss") Phase',
        paragraphs: [
          "Nearly every patient experiences anxiety around week three when transplanted hair shafts fall out during washing. This shedding happens because the follicle root briefly enters telogen rest before manufacturing a permanent hair shaft."
        ],
        bullets: [
          "The living dermal papilla stays safely beneath the skin surface.",
          "Gentle exercise like brisk walking can resume at week two, with heavy weights clearing around week three.",
          "Protect the healing scalp from harsh direct midday sun using a loose breathable cap after day 10."
        ]
      },
      {
        id: "months-3-to-12",
        heading: "Months 3 to 12: Emergence, Calibration & Full Maturation",
        paragraphs: [
          "Hair restoration rewards patience. Early growth looks fine and slightly wispy before thickening and softening into your natural curl and texture."
        ],
        subsections: [
          {
            heading: "Months 3 to 5 (Early Sprouts)",
            paragraphs: [
              "Fine new hairs pierce the skin steadily—often starting unevenly across left and right temples before catching up."
            ]
          },
          {
            heading: "Months 6 to 12 (Caliber & Final Framing)",
            paragraphs: [
              "Approximately 60% to 70% of visual framing arrives by month 6, while crown thickening and full shaft diameter maturity continue through month 12 to 14."
            ]
          }
        ]
      },
      {
        id: "factors-affecting-cost-and-planning",
        heading: "Planning Post-Op Follow-Ups & Budgeting",
        paragraphs: [
          "Choose a clinic that builds scheduled follow-up checks into your surgical fee rather than disappearing after surgery day. Patients traveling to Islamabad from overseas or other cities also receive structured WhatsApp photo check-ins."
        ]
      }
    ],
    internalLinks: [
      { label: "See Hair Transplant Cost in Pakistan", to: "/hair-transplant-cost-pakistan" },
      { label: "Explore Linear Strip (FUT)", to: "/service/linear-strip-excision-fut" },
      { label: "Book a Follow-Up or Consultation", to: "/contact" }
    ],
    faq: [
      {
        q: "When can I wear a helmet or tight cap after hair transplant?",
        a: "Wear only loose caps that sit lightly over the forehead after day 7 to 10, and avoid tight motorbike helmets or compression headwear for at least 3 full weeks."
      },
      {
        q: "Can I wash my scalp normally after 14 days?",
        a: "Yes. By day 14, grafts are securely vascularized and most patients return to normal gentle fingertip massaging during washing."
      }
    ]
  },
  {
    slug: "prp-exosomes-supportive-hair-care",
    seoTitle: "PRP, PRF & Exosomes for Hair Loss in Islamabad | HTI",
    metaDescription: "Evidence-based guide to PRP, PRF, Regenera Activa, and Exosomes for hair thinning and post-transplant graft support at HTI Islamabad.",
    h1: "PRP, PRF & Exosomes After Hair Transplant: Do Regenerative Treatments Help?",
    categoryId: "supportive-care",
    categoryLabel: "Supportive Care",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-16",
    readTime: "5 min read",
    authorId: "m-humayun-mohmand",
    authorName: "Dr. Mohammad Humayun Mohmand",
    authorCredentials: "MBBS, FRCS (Ed), ABHRS, FISHRS",
    reviewedBy: "Reviewed by HTI Surgical Board · Islamabad & Peshawar",
    coverPreset: "prp",
    coverUrl: "",
    coverImage: prpExosomesCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt: "Regenerative PRP, PRF, and exosome supportive hair therapy preparation in clinic",
    excerpt: "Separating marketing hype from clinical science: when platelet-rich plasma, PRF, or exosomes help stabilize native thinning hair.",
    featured: false,
    keyTakeaways: [
      "Supportive regenerative therapies strengthen miniaturizing existing follicles; they cannot revive completely bald scarred skin.",
      "Combining targeted PRP or PRF around a hair transplant can support post-op scalp recovery and protect native non-transplanted hair.",
      "Consistent medical evaluation determines whether non-surgical maintenance alone or combined FUE surgery makes more sense."
    ],
    sections: [
      {
        id: "what-regenerative-treatments-do",
        heading: "How Regenerative Scalp Therapies Work",
        paragraphs: [
          "Platelet-Rich Plasma (PRP), Platelet-Rich Fibrin (PRF), and exosome-based scalp protocols deliver concentrated autologous or bio-signaling growth factors around hair follicles experiencing early androgenetic miniaturization.",
          "Rather than creating brand-new follicles from empty skin, these treatments improve perifollicular microcirculation and prolong the active anagen growth phase of weakened native hairs."
        ],
        bullets: [
          "PRP uses double-spin centrifugation of the patient’s own blood to concentrate platelet growth factors.",
          "PRF uses gentler spinning without anticoagulants for a sustained slower release matrix.",
          "Exosome formulations provide cell-free regenerative signaling messengers selected for appropriate non-surgical cases."
        ]
      },
      {
        id: "when-surgery-vs-non-surgical",
        heading: "When Non-Surgical Care Helps vs. When Transplant Is Needed",
        paragraphs: [
          "A clear diagnosis prevents wasted sessions. If hair follicles are completely lost across a receding hairline or shiny crown, regenerative injections alone will not restore lost density—FUE or FUT transplantation is required.",
          "Conversely, younger patients with diffuse early thinning often stabilize existing volume through targeted medical therapy paired with spaced PRP/PRF or Regenera Activa."
        ]
      },
      {
        id: "protocol-safety-standards",
        heading: "What to Verify Before Booking Any Scalp Treatment",
        paragraphs: [
          "Always ask whether sterile single-use kits are opened in front of you, which concentration system is used, and whether a qualified physician assesses your scalp pattern prior to starting a multi-session plan."
        ]
      }
    ],
    internalLinks: [
      { label: "Explore PRP & PRF Therapy", to: "/service/prp-prf" },
      { label: "Explore Exosome Hair Therapy", to: "/service/exosomes" },
      { label: "Explore Regenera Activa", to: "/service/regenera-activa" },
      { label: "Consult Dr. Humayun Mohmand", to: "/doctor/m-humayun-mohmand" }
    ],
    faq: [
      {
        q: "How many PRP sessions are usually recommended?",
        a: "Initial stabilization protocols typically involve 3 monthly sessions followed by clinical reassessment every 4 to 6 months."
      },
      {
        q: "Does PRP replace daily hair-loss medication?",
        a: "Not always. PRP works best as a complementary partner alongside evidence-based medical management tailored by your doctor."
      }
    ]
  },
  {
    slug: "beard-eyebrow-hair-restoration-guide",
    seoTitle: "Beard & Eyebrow Hair Transplant Guide Islamabad | HTI",
    metaDescription: "How surgeons restore patchy beards, moustaches, and thin eyebrows using single-hair FUE grafts and ultra-flat facial angulation at HTI.",
    h1: "Beard, Moustache & Eyebrow Hair Restoration: Candidacy, Angulation & Healing",
    categoryId: "facial-hair",
    categoryLabel: "Facial Hair",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-16",
    readTime: "5 min read",
    authorId: "dr-shahrukh",
    authorName: "Dr. Shahrukh Mohmand",
    authorCredentials: "MBBS, FCPS (Plastic Surgery), ISHRS",
    reviewedBy: "Reviewed by HTI Surgical Board · Islamabad & Peshawar",
    coverPreset: "facial",
    coverUrl: "",
    coverImage: facialHairCover,
    coverWidth: 768,
    coverHeight: 512,
    coverAlt: "Precision single-hair facial and eyebrow restoration design at HTI Islamabad",
    excerpt: "Why facial hair restoration requires ultra-flat site creation, strict single-hair graft sorting, and artistic symmetry.",
    featured: false,
    keyTakeaways: [
      "Eyebrow and cheek border transplants require nearly flat (5 to 15 degree) exit angles so hairs lie naturally against skin.",
      "Selecting fine single-hair donor follicles avoids coarse multi-hair tufts in delicate eyebrow arches.",
      "Minor facial redness and crusting resolve cleanly over the first 7 to 10 days."
    ],
    sections: [
      {
        id: "precision-facial-angulation",
        heading: "Why Facial Hair Demands Different Angulation Than Scalp Hair",
        paragraphs: [
          "Scalp hairs exit at moderate angles, whereas cheek, jawline, moustache, and eyebrow hairs lie nearly flush against the skin surface. Placing grafts too upright in the face creates stiff, bristly growth that looks noticeably unnatural.",
          "At HTI, fine custom blades create ultra-shallow directional channels mirroring native whorl changes from the inner eyebrow head outward to the lateral arch, or down the cheek into the jawline."
        ]
      },
      {
        id: "donor-selection-and-symmetry",
        heading: "Graft Caliber Selection & Scar Camouflage",
        paragraphs: [
          "Facial hair restoration addresses congenital patchiness as well as burn, trauma, or cleft-lip scars where normal hair follicles were lost. Careful test-graft density planning ensures even uptake even through thicker fibrous scar tissue."
        ],
        bullets: [
          "1-hair grafts form feathered cheek boundaries and natural eyebrow arches.",
          "2-hair grafts add denser central beard body along the chin and jawline where indicated.",
          "Eyebrow transplant patients trim growing hairs periodically since scalp donor follicles retain scalp growth cycles."
        ]
      },
      {
        id: "recovery-and-grooming",
        heading: "Healing & Grooming After Facial Hair Surgery",
        paragraphs: [
          "Patients avoid wet shaving over transplanted facial zones for approximately 3 to 4 weeks until recipient channels are completely healed and calm, relying on gentle saline sprays and light scissor trimming once advised."
        ]
      }
    ],
    internalLinks: [
      {
        label: "Beard, Eyebrow & Moustache Services",
        to: "/service/eyebrow-beard-moustache-transplants"
      },
      { label: "Corrective & Scar Repair Transplants", to: "/service/corrective-hair-transplant" },
      { label: "Meet Dr. Shahrukh Mohmand", to: "/doctor/dr-shahrukh" }
    ],
    faq: [
      {
        q: "Can facial hair grow through old burn or accident scars?",
        a: "In many cases, yes. A surgeon checks scar vascularity and thickness in person to design a conservative, well-spaced graft density with reliable blood supply."
      }
    ]
  }
];
const VIDEO_LIBRARY_PUBLISHED_DATE = "2026-12-01T00:00:00+05:00";
const VIDEO_CATEGORIES = [
  { id: "all", label: "All Videos" },
  { id: "practice", label: "Surgeon Talks & Practice" },
  { id: "reviews", label: "Patient Reviews" },
  { id: "guides", label: "Procedure Guides" }
];
const clinicVideos = [
  {
    id: "mT7svqX-yGg",
    youtubeId: "mT7svqX-yGg",
    slug: "dr-humayun-mohmand-hair-transplant-surgeon-islamabad",
    category: "practice",
    doctorId: "m-humayun-mohmand",
    title: "Dr. Humayun Mohmand — Leading Hair Transplant Surgeon in Islamabad",
    seoTitle: "Dr. Humayun Mohmand | Hair Transplant Surgeon Video | HTI",
    metaDescription: "Watch Dr. Mohammad Humayun Mohmand (FRCS, FISHRS) introduce Hair Transplant Institute Islamabad and surgeon-led FUE & FUT hair restoration care.",
    desc: "An introduction to Hair Transplant Institute (HTI) Islamabad and Dr. Mohammad Humayun Mohmand’s surgeon-led approach to natural hair restoration.",
    duration: "Intro",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Dr. Humayun Mohmand",
      "Hair Transplant Islamabad",
      "Surgeon-Led Care",
      "ISHRS Fellowship Clinic"
    ],
    keyHighlights: [
      "Overview of Hair Transplant Institute (HTI) clinical standards in Islamabad and Peshawar.",
      "Why direct surgeon leadership in hairline design and recipient site creation protects natural outcomes.",
      "How individualized donor assessment shapes long-term FUE, FUT, and hybrid planning."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "linear-strip-excision-fut", label: "Linear Strip Excision (FUT)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["methods", "recovery-cost"]
  },
  {
    id: "51ZVZybuNS8",
    youtubeId: "51ZVZybuNS8",
    slug: "hair-transplant-surgery-procedure-dr-humayun-hti",
    category: "practice",
    doctorId: "m-humayun-mohmand",
    title: "Dr. Humayun Performing Hair Transplant Surgery at HTI",
    seoTitle: "Live Hair Transplant Surgery Overview by Dr. Humayun | HTI",
    metaDescription: "Step inside the operating room at HTI Islamabad as Dr. Humayun Mohmand demonstrates precision surgical planning and follicular graft placement.",
    desc: "Inside the operating room with Dr. Humayun Mohmand demonstrating precision surgical planning and follicular graft placement.",
    duration: "01:28",
    isoDuration: "PT1M28S",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Hair Transplant Surgery",
      "Graft Placement",
      "FUE & FUT Procedure",
      "Operating Room Standards"
    ],
    keyHighlights: [
      "Behind-the-scenes look at sterile operating room setup at HTI Islamabad.",
      "How follicular grafts are handled and placed to match natural exit angles and density.",
      "Emphasis on gentle tissue care and physician-performed surgical steps."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "hybrid-combo-fut-fue", label: "Hybrid / Combo (FUT + FUE)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["methods", "recovery-cost"]
  },
  {
    id: "3TJ9vgxv6Zs",
    youtubeId: "3TJ9vgxv6Zs",
    slug: "dr-shahrukh-mohmand-hair-restoration-islamabad",
    category: "practice",
    doctorId: "dr-shahrukh",
    title: "Meet Dr. Shahrukh Mohmand — Expert Hair Restoration in Islamabad",
    seoTitle: "Dr. Shahrukh Mohmand (FCPS) Hair Restoration Video | HTI",
    metaDescription: "Meet Dr. Shahrukh Mohmand (FCPS Plastic Surgery) at HTI Islamabad as he explains individualized hair transplant planning and patient-centered care.",
    desc: "Dr. Shahrukh Mohmand (FCPS Plastic Surgery) discusses individualized surgical care and natural hair transplant results at HTI.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Dr. Shahrukh Mohmand",
      "Plastic & Hair Surgeon",
      "Islamabad Hair Clinic",
      "Patient Consultation"
    ],
    keyHighlights: [
      "Dr. Shahrukh Mohmand’s background in FCPS plastic surgery and ISHRS hair restoration.",
      "How individualized surgical plans balance current hairline goals with future aging.",
      "Team-based surgeon supervision across Islamabad and Peshawar clinics."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "eyebrow-beard-moustache-transplants", label: "Beard & Eyebrow Transplants" }
    ],
    relatedBlogSlugs: [
      "beard-eyebrow-hair-restoration-guide",
      "fue-hair-transplant-islamabad"
    ],
    blogCategories: ["facial-hair", "methods"]
  },
  {
    id: "iELz6UssnUc",
    youtubeId: "iELz6UssnUc",
    slug: "natural-hairline-design-dr-shahrukh-mohmand",
    category: "practice",
    doctorId: "dr-shahrukh",
    title: "Hairline Design That Ages Naturally — Dr. Shahrukh Mohmand",
    seoTitle: "Natural Hairline Design Explained by Dr. Shahrukh | HTI",
    metaDescription: "Learn how facial proportions and micro-irregular hairline geometry create a natural hair transplant hairline that ages gracefully over decades.",
    desc: "How facial proportions and natural micro-irregular hairline geometry ensure your restored hair looks authentic for decades.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Natural Hairline Design",
      "Temporal Peaks",
      "Single-Hair Grafts",
      "Age-Appropriate Transplant"
    ],
    keyHighlights: [
      "Why flat straight hairlines look artificial compared to subtle macro- and micro-irregularities.",
      "Using fine single-hair grafts in the transition zone for undetectable framing.",
      "Designing hairline height to suit long-term facial proportions as you age."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "eyebrow-beard-moustache-transplants", label: "Beard & Eyebrow Transplants" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "beard-eyebrow-hair-restoration-guide"
    ],
    blogCategories: ["methods", "facial-hair"]
  },
  {
    id: "DyumiFOgttM",
    youtubeId: "DyumiFOgttM",
    slug: "dr-zahra-aslam-hair-transplant-surgeon-islamabad",
    category: "practice",
    title: "Introducing Dr. Zahra Aslam — Hair Transplant Surgeon, Islamabad",
    seoTitle: "Dr. Zahra Aslam | Hair Transplant Team Video | HTI Islamabad",
    metaDescription: "Meet Dr. Zahra Aslam at Hair Transplant Institute Islamabad and explore surgeon-led evaluation, supportive scalp care, and natural restoration.",
    desc: "Meet Dr. Zahra Aslam and learn about surgeon-led evaluation and patient care at Hair Transplant Institute.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "HTI Surgical Team",
      "Female Hair Loss Care",
      "Scalp Evaluation",
      "Islamabad Hair Clinic"
    ],
    keyHighlights: [
      "Introduction to Dr. Zahra Aslam’s clinical focus within the HTI surgical team.",
      "Thoughtful evaluation for both surgical candidates and non-surgical hair thinning.",
      "Emphasis on patient comfort, clear expectations, and physician-guided follow-up."
    ],
    relatedServices: [
      { id: "prp-prf", label: "PRP / PRF Hair Therapy" },
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" }
    ],
    relatedBlogSlugs: [
      "prp-exosomes-supportive-hair-care",
      "fue-hair-transplant-islamabad"
    ],
    blogCategories: ["supportive-care", "methods"]
  },
  {
    id: "PRQZJ2ptHhs",
    youtubeId: "PRQZJ2ptHhs",
    slug: "prof-dr-abaseen-yousafzai-review-dr-humayun-hti",
    category: "reviews",
    doctorId: "m-humayun-mohmand",
    title: "Prof. Dr. Abaseen Yousafzai on Dr. Mohammad Humayun Mohmand",
    seoTitle: "Prof. Dr. Abaseen Yousafzai Review | HTI Islamabad Video",
    metaDescription: "Watch Prof. Dr. Abaseen Yousafzai share his candid personal review and experience with Dr. Mohammad Humayun Mohmand at HTI Islamabad.",
    desc: "Prof. Dr. Abaseen Yousafzai shares his personal review and experience with Dr. Humayun Mohmand at HTI Islamabad.",
    duration: "00:51",
    isoDuration: "PT51S",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "HTI Patient Review",
      "Dr. Humayun Review",
      "Hair Transplant Testimonial",
      "Islamabad Clinic"
    ],
    keyHighlights: [
      "First-hand testimonial from Prof. Dr. Abaseen Yousafzai on care at HTI.",
      "Reflections on Dr. Mohammad Humayun Mohmand’s surgical professionalism and trust.",
      "Insight into the patient experience at Hair Transplant Institute Islamabad."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "linear-strip-excision-fut", label: "Linear Strip Excision (FUT)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["methods", "recovery-cost"]
  },
  {
    id: "sZWa3CIa1fk",
    youtubeId: "sZWa3CIa1fk",
    slug: "joe-ricardo-hair-transplant-review-hti-islamabad",
    category: "reviews",
    title: "Joe Ricardo Talks About His Experience with HTI",
    seoTitle: "Joe Ricardo Hair Transplant Experience | HTI Review Video",
    metaDescription: "Hear Joe Ricardo’s verified patient experience covering consultation, procedure comfort, and recovery care at Hair Transplant Institute Islamabad.",
    desc: "Patient testimonial from Joe Ricardo covering consultation, procedure comfort, and recovery at Hair Transplant Institute.",
    duration: "01:15",
    isoDuration: "PT1M15S",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Patient Testimonial",
      "Procedure Comfort",
      "International Patients",
      "HTI Recovery"
    ],
    keyHighlights: [
      "Honest feedback on initial consultation clarity and team communication.",
      "What the procedure day felt like from anesthesia comfort to post-op briefing.",
      "Practical takeaways for patients considering traveling to HTI Islamabad."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "long-hair-fue", label: "Long Hair FUE" }
    ],
    relatedBlogSlugs: [
      "hair-transplant-recovery-timeline",
      "fue-hair-transplant-islamabad"
    ],
    blogCategories: ["recovery-cost", "methods"]
  },
  {
    id: "gM4rAOw9vY8",
    youtubeId: "gM4rAOw9vY8",
    slug: "haroon-rasheed-hair-transplant-experience-hti",
    category: "reviews",
    title: "Haroon Rasheed on His Hair Transplant Experience at HTI",
    seoTitle: "Haroon Rasheed Hair Transplant Review | HTI Islamabad",
    metaDescription: "Haroon Rasheed shares his hair restoration journey, surgical care, and natural outcome with the HTI Islamabad surgical team.",
    desc: "Haroon Rasheed discusses his treatment journey and natural restoration outcome with the surgical team in Islamabad.",
    duration: "01:08",
    isoDuration: "PT1M8S",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Hair Transplant Review",
      "Pakistan Patient Story",
      "Natural Results",
      "HTI Islamabad"
    ],
    keyHighlights: [
      "Patient perspective on choosing a surgeon-led hair transplant center in Islamabad.",
      "Overview of the treatment experience and supportive post-procedure follow-up.",
      "Focus on subtle, natural density that blends smoothly with existing hair."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "linear-strip-excision-fut", label: "Linear Strip Excision (FUT)" }
    ],
    relatedBlogSlugs: [
      "hair-transplant-recovery-timeline",
      "fue-hair-transplant-islamabad"
    ],
    blogCategories: ["recovery-cost", "methods"]
  },
  {
    id: "8A-hv5NkByA",
    youtubeId: "8A-hv5NkByA",
    slug: "zeeshan-hair-transplant-journey-transformation-hti",
    category: "reviews",
    title: "From Hair Loss to Confidence — Zeeshan’s Hair Transplant Journey",
    seoTitle: "Zeeshan’s Hair Transplant Transformation Video | HTI",
    metaDescription: "Follow Zeeshan’s real hair loss to natural restoration transformation at Hair Transplant Institute Islamabad, documented from start to result.",
    desc: "Follow Zeeshan’s real hair restoration journey and visible transformation at Hair Transplant Institute.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Hair Transplant Transformation",
      "Before and After Video",
      "Patient Journey",
      "Confidence Restoration"
    ],
    keyHighlights: [
      "Visual progress tracking a real HTI patient from thinning hair to natural fullness.",
      "How realistic hairline framing restores facial balance without looking artificial.",
      "Encouraging timeline context for patients navigating early shedding and growth phases."
    ],
    relatedServices: [
      { id: "linear-strip-excision-fut", label: "Linear Strip Excision (FUT)" },
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" }
    ],
    relatedBlogSlugs: [
      "hair-transplant-recovery-timeline",
      "fue-hair-transplant-islamabad"
    ],
    blogCategories: ["recovery-cost", "methods"]
  },
  {
    id: "H2ORA7Eiuxw",
    youtubeId: "H2ORA7Eiuxw",
    slug: "66-year-old-patient-hair-transplant-natural-hairline",
    category: "reviews",
    title: "66-Year-Old Patient Hair Transplant Journey — Natural Hairline",
    seoTitle: "Mature Patient (66) Hair Transplant Results Video | HTI",
    metaDescription: "See how age-appropriate hairline design delivers natural, dignified hair restoration results for a 66-year-old patient at HTI Islamabad.",
    desc: "Age-appropriate hairline design and mature-patient restoration results documented at HTI Islamabad.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Hair Transplant Over 50",
      "Mature Hairline Design",
      "Donor Preservation",
      "Natural Results"
    ],
    keyHighlights: [
      "Why healthy mature patients can still be strong candidates after medical evaluation.",
      "Tailoring hairline shape and density to look dignified and age-appropriate.",
      "Smart donor conservation for balanced coverage across frontal and mid-scalp zones."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "hybrid-combo-fut-fue", label: "Hybrid / Combo (FUT + FUE)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["methods", "recovery-cost"]
  },
  {
    id: "6aUoi4wcx3A",
    youtubeId: "6aUoi4wcx3A",
    slug: "real-hair-transplant-results-dr-humayun-mohmand",
    category: "reviews",
    doctorId: "m-humayun-mohmand",
    title: "Real Hair Transplant Transformation Results — Dr. Humayun Mohmand",
    seoTitle: "Real Hair Transplant Before & After Video | Dr. Humayun",
    metaDescription: "Watch real clinical hair transplant before-and-after transformation results and density planning outcomes from Dr. Humayun Mohmand at HTI.",
    desc: "Before-and-after clinical results and density coverage overview from Hair Transplant Institute.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Before and After Results",
      "Hair Density Coverage",
      "Dr. Humayun Results",
      "Clinical Showcase"
    ],
    keyHighlights: [
      "Side-by-side clinical comparison showing natural hairline transition and fullness.",
      "How angulation and strategic density distribution create natural visual framing.",
      "Real outcomes achieved through disciplined graft survival protocols at HTI."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "hybrid-combo-fut-fue", label: "Hybrid / Combo (FUT + FUE)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["methods", "recovery-cost"]
  },
  {
    id: "oqKU8XVFxqI",
    youtubeId: "oqKU8XVFxqI",
    slug: "long-hair-fue-unshaven-hair-transplant-explained",
    category: "guides",
    doctorId: "m-humayun-mohmand",
    title: "Long Hair FUE Explained — Discreet Hair Transplant",
    seoTitle: "Long Hair FUE (Unshaven Transplant) Explained | HTI Video",
    metaDescription: "Dr. Humayun Mohmand explains Long Hair / unshaven FUE hair transplants for professionals seeking discreet recovery and immediate hairline preview.",
    desc: "Dr. Humayun Mohmand explains non-shaven / Long Hair FUE options for patients seeking immediate discreet recovery.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Long Hair FUE",
      "Unshaven Hair Transplant",
      "No-Shave FUE",
      "Discreet Recovery"
    ],
    keyHighlights: [
      "How Long Hair FUE extracts and places grafts without shaving the recipient area.",
      "Why professionals and public-facing patients prefer immediate visual length preview.",
      "Candidacy considerations comparing standard FUE and unshaven Long Hair FUE."
    ],
    relatedServices: [
      { id: "long-hair-fue", label: "Long Hair FUE" },
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["methods"]
  },
  {
    id: "JaI7C_a21S8",
    youtubeId: "JaI7C_a21S8",
    slug: "right-time-to-get-a-hair-transplant-dr-humayun",
    category: "guides",
    doctorId: "m-humayun-mohmand",
    title: "What Is the Right Time to Get a Hair Transplant? — Dr. Humayun Mohmand",
    seoTitle: "Best Age & Right Time for Hair Transplant | Dr. Humayun",
    metaDescription: "Clinical guidance from Dr. Humayun Mohmand on hair loss progression, safe donor preservation, and deciding the right time for a hair transplant.",
    desc: "Clinical guidance on pattern hair loss progression, donor preservation, and ideal surgical timing.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Right Time for Transplant",
      "Best Age for FUE",
      "Hair Loss Progression",
      "Donor Preservation"
    ],
    keyHighlights: [
      "Why surgical timing depends on hair-loss stability rather than age alone.",
      "Role of early medical stabilization before committing limited donor grafts.",
      "Planning strategically so future receding native hair stays balanced."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "prp-prf", label: "PRP / PRF Hair Therapy" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "prp-exosomes-supportive-hair-care"
    ],
    blogCategories: ["methods", "supportive-care"]
  },
  {
    id: "xAT0MQFkVYA",
    youtubeId: "xAT0MQFkVYA",
    slug: "hair-transplant-consultation-graft-estimation-explained",
    category: "guides",
    title: "Hair Transplant Consultation Explained — How Much Hair Can Be Restored?",
    seoTitle: "Hair Transplant Consultation & Graft Count Guide | HTI",
    metaDescription: "Step-by-step look at HTI hair transplant consultations: donor capacity testing, realistic graft estimation, and coverage planning.",
    desc: "A step-by-step look at donor capacity evaluation, graft estimation, and realistic coverage planning.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Hair Transplant Consultation",
      "Graft Estimation",
      "Donor Capacity",
      "Cost & Coverage Planning"
    ],
    keyHighlights: [
      "What a surgeon measures during evaluation: density, shaft caliber, and safe donor limits.",
      "How realistic graft estimates differ from aggressive inflated sales quotes.",
      "Connecting graft planning directly to overall hair transplant cost in Pakistan."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "hybrid-combo-fut-fue", label: "Hybrid / Combo (FUT + FUE)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["methods", "recovery-cost"]
  },
  {
    id: "J6zlqh96LJ0",
    youtubeId: "J6zlqh96LJ0",
    slug: "celebrity-hair-transplant-mistakes-fue-vs-fut",
    category: "guides",
    title: "Celebrity Hair Transplant Mistakes — FUE vs FUT Explained",
    seoTitle: "FUE vs FUT & Hair Transplant Mistakes Explained | HTI Video",
    metaDescription: "Understand common hairline mistakes seen in celebrity hair transplants and learn how to choose properly between FUE and FUT restoration.",
    desc: "Key anatomical lessons on hairline placement, graft angle, and choosing properly between FUE and FUT.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "FUE vs FUT",
      "Hair Transplant Mistakes",
      "Hairline Anatomy",
      "Graft Angle"
    ],
    keyHighlights: [
      "Common anatomical errors: overly low hairlines, coarse front rows, and steep exit angles.",
      "Practical differences between FUE and FUT donor harvesting for long-term coverage.",
      "How proper physician planning avoids telltale “pluggy” outcomes."
    ],
    relatedServices: [
      { id: "linear-strip-excision-fut", label: "Linear Strip Excision (FUT)" },
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "beard-eyebrow-hair-restoration-guide"
    ],
    blogCategories: ["methods", "facial-hair"]
  },
  {
    id: "mObrH0LvvW8",
    youtubeId: "mObrH0LvvW8",
    slug: "failed-hair-transplant-donor-damage-repair-options",
    category: "guides",
    title: "When Hair Transplants Go Wrong — Donor Damage & Repair Options",
    seoTitle: "Failed Hair Transplant Repair & Donor Damage | HTI Video",
    metaDescription: "Learn how over-harvested donor zones and unnatural hairlines occur at unlicensed clinics—and how reconstructive corrective surgery repairs them.",
    desc: "How over-harvested donor areas and unnatural hairlines happen—and how reconstructive surgery repairs them.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Corrective Hair Transplant",
      "Failed Transplant Repair",
      "Donor Over-Harvesting",
      "Scar Camouflage"
    ],
    keyHighlights: [
      "Warning signs of technician-run clinics and permanent donor over-harvesting.",
      "Reconstructive strategies: graft redistribution, hairline softening, and scar camouflage.",
      "When beard/body hair FUE helps augment depleted scalp donor supply."
    ],
    relatedServices: [
      { id: "corrective-hair-transplant", label: "Corrective Hair Transplant" },
      { id: "body-hair-fue", label: "Body Hair FUE" }
    ],
    relatedBlogSlugs: [
      "fue-hair-transplant-islamabad",
      "beard-eyebrow-hair-restoration-guide"
    ],
    blogCategories: ["methods", "facial-hair"]
  },
  {
    id: "y5vVwuYFW4w",
    youtubeId: "y5vVwuYFW4w",
    slug: "early-hair-loss-steps-before-it-gets-worse",
    category: "guides",
    title: "Losing Hair? Do This Before It Gets Worse",
    seoTitle: "Early Hair Loss Guide: What to Do First | HTI Islamabad",
    metaDescription: "Discover practical early medical evaluation steps to slow hair thinning and protect native follicles before hair loss advances further.",
    desc: "Early medical evaluation steps to protect existing native follicles before hair loss advances.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Early Hair Loss",
      "Stop Hair Thinning",
      "PRP & Supportive Therapy",
      "Medical Evaluation"
    ],
    keyHighlights: [
      "Why diagnosing the exact pattern of hair loss early saves existing native hair.",
      "Role of non-surgical options such as PRP, PRF, exosomes, and Regenera Activa.",
      "Knowing when medical maintenance suffices versus when surgical restoration is warranted."
    ],
    relatedServices: [
      { id: "prp-prf", label: "PRP / PRF Hair Therapy" },
      { id: "exosomes", label: "Exosome Hair Therapy" },
      { id: "regenera-activa", label: "Regenera Activa" }
    ],
    relatedBlogSlugs: [
      "prp-exosomes-supportive-hair-care",
      "hair-transplant-recovery-timeline"
    ],
    blogCategories: ["supportive-care", "recovery-cost"]
  },
  {
    id: "TbqLvJLCHkc",
    youtubeId: "TbqLvJLCHkc",
    slug: "hair-transplant-recovery-growth-timeline-myths",
    category: "guides",
    title: "What Takes Longer Than a Hair Transplant?",
    seoTitle: "Hair Transplant Duration & Recovery Myths | HTI Video",
    metaDescription: "Clear up common misconceptions about how long hair transplant surgery takes, post-op healing recovery time, and realistic 12-month growth timelines.",
    desc: "Clearing up common misconceptions about hair transplant surgery duration, healing timelines, and final growth.",
    uploadDate: VIDEO_LIBRARY_PUBLISHED_DATE,
    topics: [
      "Hair Transplant Timeline",
      "Recovery Myths",
      "Surgery Duration",
      "12-Month Growth"
    ],
    keyHighlights: [
      "Realistic breakdown of a single-day transplant procedure compared to everyday waits.",
      "Understanding initial healing vs. temporary shedding vs. full 12-month maturation.",
      "Helpful mindset for planning work leave, travel, and social events smoothly."
    ],
    relatedServices: [
      { id: "follicular-unit-extraction", label: "Follicular Unit Extraction (FUE)" },
      { id: "linear-strip-excision-fut", label: "Linear Strip Excision (FUT)" }
    ],
    relatedBlogSlugs: [
      "hair-transplant-recovery-timeline",
      "prp-exosomes-supportive-hair-care"
    ],
    blogCategories: ["recovery-cost", "supportive-care"]
  }
];
const getYoutubeThumbnail = (youtubeId) => `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
const getYoutubeWatchUrl = (youtubeId) => `https://www.youtube.com/watch?v=${youtubeId}`;
const getYoutubeEmbedUrl = (youtubeId, autoplay = false) => autoplay ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0` : `https://www.youtube.com/embed/${youtubeId}?rel=0`;
function getVideoBySlug(slug) {
  const normalized = String(slug || "").toLowerCase().trim();
  return clinicVideos.find((v) => v.slug.toLowerCase() === normalized);
}
function getRelatedVideos(currentSlug, limit = 3) {
  const current = getVideoBySlug(currentSlug);
  const others = clinicVideos.filter((v) => v.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((v) => v.category === current.category);
  const diffCategory = others.filter((v) => v.category !== current.category);
  return [...sameCategory, ...diffCategory].slice(0, limit);
}
const STOP_WORDS = /* @__PURE__ */ new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "your",
  "into",
  "after",
  "before",
  "how",
  "what",
  "when",
  "does",
  "help",
  "care",
  "guide",
  "islamabad",
  "pakistan",
  "hair",
  "transplant",
  "hti",
  "restoration"
]);
function getRelatedVideosForPost(post, limit = 3) {
  if (!post) return clinicVideos.slice(0, limit);
  const postSlug = String(post.slug || "").toLowerCase().trim();
  const postCategory = String(post.categoryId || "").toLowerCase().trim();
  const textTokens = `${post.h1 || ""} ${post.excerpt || ""} ${post.categoryLabel || ""} ${postSlug}`.toLowerCase().replace(/[^a-z0-9\s]+/g, " ").split(/\s+/).filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  const tokenSet = new Set(textTokens);
  const scored = clinicVideos.map((vid, idx) => {
    let score = 0;
    if (Array.isArray(vid.relatedBlogSlugs) && vid.relatedBlogSlugs.includes(postSlug)) {
      score += 20;
    }
    if (Array.isArray(vid.blogCategories) && vid.blogCategories.includes(postCategory)) {
      score += 6;
    }
    const vidText = `${vid.title} ${vid.desc} ${(vid.topics || []).join(" ")}`.toLowerCase();
    for (const token of tokenSet) {
      if (vidText.includes(token)) score += 2;
    }
    if (vid.category === "guides") score += 0.5;
    return { vid, score, idx };
  });
  scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
  return scored.slice(0, limit).map((item) => item.vid);
}
const SITE_URL = "https://hti.com.pk";
const SITE_NAME = "Hair Transplant Institute (HTI)";
const DEFAULT_OG_IMAGE = `${SITE_URL}/hti-preview.jpg`;
const COST_PAGE_PATH = "/hair-transplant-cost-pakistan";
const HOME = {
  title: "Hair Transplant in Islamabad | Best Clinic & FUE, FUT, DHI",
  description: "Looking for the best hair transplant clinic in Islamabad? HTI offers surgeon-led FUE, DHI, FUT & Sapphire FUE hair transplants in Islamabad. Book today.",
  keywords: "hair transplant in Islamabad, hair transplant cost in Islamabad, best hair transplant clinic in Islamabad, best hair transplant doctor in Islamabad, FUE hair transplant Islamabad, DHI hair transplant Islamabad, FUT hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, beard transplant Islamabad, hair transplant near me Islamabad"
};
const FELLOWSHIP_FAQS = [
  {
    q: "What is the ISHRS Fellowship Training Program?",
    a: "The ISHRS Fellowship Training Program is a formal, structured hair restoration surgery fellowship overseen by the International Society of Hair Restoration Surgery. Programs generally run 9 to 12 months with a minimum of 70 supervised surgical cases per fellow."
  },
  {
    q: "How do you become a hair transplant surgeon?",
    a: "Physicians typically complete their medical degree and surgical or clinical training, then pursue dedicated hair transplant training for doctors through an accredited program such as an ISHRS fellowship. Mentored hands-on cases, ethics, and surgical evaluation prepare doctors for independent practice."
  },
  {
    q: "Are there ISHRS-approved fellowship training directors in Pakistan?",
    a: "Yes. Dr. Mohammad Humayun Mohmand (FRCS, FISHRS, ABHRS) is an ISHRS-approved Fellowship Training Director in Islamabad, Pakistan, supervising hands-on hair transplant fellowship education at Hair Transplant Institute (HTI)."
  },
  {
    q: "What does FISHRS (Fellow of ISHRS) mean?",
    a: "FISHRS stands for Fellow of the International Society of Hair Restoration Surgery, an elite credential awarded to experienced physicians who meet strict educational, surgical, and ethical standards in hair restoration surgery."
  }
];
const SERVICE_SEO_OVERRIDES = {
  "follicular-unit-extraction": {
    title: "FUE Hair Transplant Islamabad | Sapphire FUE & DHI | HTI",
    description: "Surgeon-led FUE hair transplant in Islamabad, including Sapphire FUE & DHI options. Natural hairlines with no linear scar at HTI Islamabad, Pakistan.",
    keywords: "FUE hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, DHI hair transplant Islamabad, hair transplant in Islamabad, best hair transplant clinic in Islamabad"
  },
  "linear-strip-excision-fut": {
    title: "FUT Hair Transplant Islamabad | Linear Strip Surgery | HTI",
    description: "High-yield FUT hair transplant in Islamabad with trichophytic closure for fine donor healing. Performed by ISHRS-trained surgeons at HTI Pakistan.",
    keywords: "FUT hair transplant Islamabad, hair transplant in Islamabad, linear strip excision Islamabad, best hair transplant clinic in Islamabad"
  },
  "hybrid-combo-fut-fue": {
    title: "Hybrid FUT + FUE Hair Transplant Islamabad | HTI Clinic",
    description: "Maximize graft yield with Hybrid FUT + FUE hair transplant in Islamabad. Surgeon-led giga-sessions tailored for advanced hair loss at HTI Pakistan.",
    keywords: "FUE hair transplant Islamabad, FUT hair transplant Islamabad, Hybrid hair transplant Islamabad, hair transplant in Islamabad"
  },
  "eyebrow-beard-moustache-transplants": {
    title: "Beard & Eyebrow Transplant Islamabad | Facial Hair | HTI",
    description: "Natural beard transplant and eyebrow transplant in Islamabad by board-certified surgeons. Precision angle placement for lasting facial hair density.",
    keywords: "beard transplant Islamabad, eyebrow transplant Islamabad, moustache transplant Islamabad, facial hair transplant Pakistan, hair transplant in Islamabad"
  }
};
const DOCTOR_SEO = {
  "m-humayun-mohmand": {
    fullName: "Dr. Mohammad Humayun Mohmand",
    title: "Dr. Humayun Mohmand | Best Hair Transplant Doctor Islamabad",
    description: "Dr. Mohammad Humayun Mohmand (FRCS, FISHRS Fellow of ISHRS, ABHRS) is an ISHRS-approved fellowship training director & top surgeon in Islamabad.",
    keywords: "best hair transplant doctor in Islamabad, FISHRS fellow of ISHRS, ISHRS approved fellowship training directors, ISHRS fellowship Pakistan, hair transplant fellowship Islamabad",
    memberOf: [
      "International Society of Hair Restoration Surgery (FISHRS — Chair Fellowship Training Committee)",
      "American Board of Hair Restoration Surgery (ABHRS — Examiner & Former Director)",
      "Royal College of Surgeons of Edinburgh (FRCS Ed)",
      "Asian Association of Hair Restoration Surgeons (AAHRS — Past President 2018–2020)",
      "Hair Restoration Society Pakistan (HRSP — Founder Elected President)",
      "Pakistan Association of Plastic Surgeons (PAPS)",
      "International Society of Aesthetic Plastic Surgery (ISAPS)"
    ],
    knowsAbout: [
      "FUE Hair Transplant Islamabad",
      "FUT Hair Transplant Islamabad",
      "DHI Hair Transplant Islamabad",
      "Sapphire FUE Hair Transplant Pakistan",
      "Beard & Eyebrow Transplant Islamabad",
      "ISHRS Fellowship Training Program",
      "Natural Hairline Design & Trichophytic Closure"
    ],
    awards: [
      "Best Technique Award for Natural Hairline & Temporal Peaks (San Diego, USA, 2006)",
      "Elected ISHRS Surgeon of the Month (March/April 2009)",
      "US Patent No. 9,814,479 — Sundal Adson Brown Surgical Forceps"
    ],
    credentials: [
      "MBBS — Ayub Medical College, Peshawar University (1988)",
      "FRCS (Ed) — Royal College of Surgeons of Edinburgh (1996)",
      "ABHRS Diplomate — American Board of Hair Restorative Surgeons (2010)",
      "FISHRS — Fellow of International Society of Hair Restoration Surgery (2013)",
      "Diploma in Aesthetic Medicine — AAAM USA (2015)",
      "GMC UK Full Registration (4466619) · PMDC (4300-N) · DHCA Dubai (MS1511-16)"
    ]
  },
  "dr-shahrukh": {
    fullName: "Dr. Shahrukh Mohmand",
    title: "Dr. Shahrukh Mohmand (FCPS) | Hair Transplant Doctor HTI",
    description: "Dr. Shahrukh Mohmand (FCPS) is a plastic & hair restoration surgeon at HTI Islamabad, specializing in FUE hair transplant Islamabad and natural hairlines.",
    keywords: "best hair transplant doctor in Islamabad, FUE hair transplant Islamabad, hair restoration surgeon Islamabad, best hair transplant clinic in Islamabad",
    memberOf: [
      "College of Physicians and Surgeons of Pakistan (FCPS)",
      "International Society of Hair Restoration Surgery (ISHRS)",
      "Pakistan Association of Plastic Surgeons (PAPS)",
      "ICOPLAST",
      "Hair Restoration Society of Pakistan (HRSP)"
    ],
    knowsAbout: [
      "FUE Hair Transplant Islamabad",
      "Natural Hairline Design",
      "Crown & Midscalp Restoration",
      "Aesthetic & Reconstructive Plastic Surgery"
    ]
  }
};
const STATIC_PAGES = {
  "/": HOME,
  "/services": {
    title: "Hair Transplant in Islamabad | FUE, FUT, DHI & Beard | HTI",
    description: "Explore hair transplant services in Islamabad: FUE, FUT, DHI, Sapphire FUE, Hybrid, beard & eyebrow transplants, and regenerative PRP care at HTI.",
    keywords: "hair transplant in Islamabad, FUE hair transplant Islamabad, DHI hair transplant Islamabad, FUT hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, beard transplant Islamabad, eyebrow transplant Islamabad, best hair transplant clinic in Islamabad",
    crumb: "Services (FUT & FUE)"
  },
  "/fellowship": {
    title: "ISHRS Fellowship Training Program | Hair Transplant | HTI",
    description: "Apply to an ISHRS-approved hair restoration surgery fellowship in Islamabad, Pakistan. Hair transplant training for doctors led by a FISHRS director.",
    keywords: "ISHRS fellowship, ISHRS fellowship training program, hair transplant fellowship, hair restoration surgery fellowship, hair transplant training for doctors, ISHRS approved fellowship training directors, ISHRS fellowship Pakistan, hair transplant fellowship Islamabad, how to become a hair transplant surgeon, FISHRS fellow of ISHRS",
    crumb: "ISHRS Fellowship"
  },
  "/gallery": {
    title: "Hair Transplant Before & After Results Islamabad | HTI",
    description: "View verified FUE, FUT & Hybrid hair transplant before and after results from the best hair transplant clinic in Islamabad, performed by surgeons.",
    keywords: "hair transplant in Islamabad, best hair transplant clinic in Islamabad, FUE hair transplant Islamabad, FUT hair transplant Islamabad",
    crumb: "Gallery"
  },
  "/videos": {
    title: "Hair Transplant Videos Islamabad | HTI Surgeon Insights",
    description: "Watch hair transplant videos from HTI Islamabad: FUE, FUT, DHI & Sapphire FUE insights, patient reviews, recovery advice and surgeon Q&A.",
    keywords: "hair transplant in Islamabad, FUE hair transplant Islamabad, FUT hair transplant Islamabad, hair transplant training for doctors, best hair transplant doctor in Islamabad",
    crumb: "Videos"
  },
  "/contact": {
    title: "Book Hair Transplant Consultation in Islamabad | Contact HTI",
    description: "Book your hair transplant consultation near you in Islamabad. Call 051-8441444 or WhatsApp HTI for FUE, DHI, FUT, cost quotes & fellowship inquiries.",
    keywords: "hair transplant near me Islamabad, hair transplant cost in Islamabad, hair transplant in Islamabad, ISHRS fellowship Pakistan",
    crumb: "Contact"
  },
  "/location": {
    title: "Hair Transplant Near Me Islamabad & Peshawar | HTI Clinic",
    description: "Visit Hair Transplant Institute in Sector F-6/2, Islamabad or our Peshawar branch. Directions, hours, phone & WhatsApp for hair transplant near you.",
    keywords: "hair transplant near me Islamabad, best hair transplant clinic in Islamabad, hair transplant in Islamabad, hair transplant clinic Peshawar",
    crumb: "Location"
  },
  "/doctors": {
    title: "Best Hair Transplant Doctors in Islamabad | Surgeons | HTI",
    description: "Meet the best hair transplant doctors in Islamabad: Dr. Mohammad Humayun Mohmand (FRCS, FISHRS Fellow of ISHRS) and Dr. Shahrukh Mohmand (FCPS).",
    keywords: "best hair transplant doctor in Islamabad, FISHRS fellow of ISHRS, ISHRS approved fellowship training directors, best hair transplant clinic in Islamabad",
    crumb: "Doctors"
  },
  "/about-us": {
    title: "Best Hair Transplant Clinic in Islamabad | About HTI",
    description: "Discover why patients choose HTI as the best hair transplant clinic in Islamabad. 25+ years of surgeon-led restoration led by Dr. Humayun, FISHRS.",
    keywords: "best hair transplant clinic in Islamabad, best hair transplant doctor in Islamabad, hair transplant in Islamabad, FISHRS fellow of ISHRS",
    crumb: "About Us"
  },
  "/privacy-policy": {
    title: "Privacy Policy | Hair Transplant Institute Islamabad",
    description: "Privacy policy and patient confidentiality standards of Hair Transplant Institute, Islamabad.",
    keywords: "Hair Transplant Institute Islamabad privacy policy",
    crumb: "Privacy Policy",
    sitemap: true
  },
  [COST_PAGE_PATH]: {
    title: "Hair Transplant Cost in Islamabad & Pakistan 2026 | HTI",
    description: "Check hair transplant cost in Islamabad & Pakistan for 2026. Compare FUE, DHI, FUT & Sapphire FUE graft pricing factors and request a surgeon quote.",
    keywords: "hair transplant cost in Islamabad, hair transplant cost in Pakistan, FUE hair transplant Islamabad, DHI hair transplant Islamabad, FUT hair transplant Islamabad, Sapphire FUE hair transplant Pakistan",
    crumb: "Hair Transplant Cost"
  },
  "/blog": {
    title: "Hair Transplant Blog & Guides Islamabad | HTI Pakistan",
    description: "Surgeon-reviewed guides from HTI Islamabad covering FUE, DHI, FUT, Sapphire FUE, hair transplant cost, recovery timelines, beard & eyebrow care.",
    keywords: "hair transplant in Islamabad, FUE hair transplant Islamabad, DHI hair transplant Islamabad, Sapphire FUE hair transplant Pakistan, hair transplant cost in Islamabad, beard transplant Islamabad, eyebrow transplant Islamabad",
    crumb: "Blog"
  },
  "/admin/blog": {
    title: "Blog Admin Studio | Hair Transplant Institute",
    description: "Authorized blog publishing and content studio for HTI.",
    crumb: "Blog Admin",
    sitemap: false,
    canonical: null,
    robots: "noindex, nofollow"
  }
};
function clean(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}
function trim(text, max) {
  const t = clean(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-–]$/, "") + "…";
}
function withSuffix(title, suffix, max = 62) {
  return (title + suffix).length <= max ? title + suffix : title;
}
function toAbsoluteUrl(assetUrl) {
  if (!assetUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(assetUrl)) return assetUrl;
  return `${SITE_URL}${assetUrl.startsWith("/") ? assetUrl : `/${assetUrl}`}`;
}
function breadcrumb(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: SITE_URL + item.path
    }))
  };
}
function normalize(pathname) {
  let p = (pathname || "/").split("?")[0].split("#")[0].toLowerCase();
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p || "/";
}
function listRoutes() {
  const routes = Object.keys(STATIC_PAGES).map((path) => ({
    path,
    inSitemap: STATIC_PAGES[path].sitemap !== false,
    priority: path === "/" ? "1.0" : path === COST_PAGE_PATH || path === "/doctors" || path === "/services" || path === "/fellowship" ? "0.9" : path === "/blog" || path === "/videos" || path === "/gallery" ? "0.8" : path === "/privacy-policy" ? "0.3" : "0.7"
  }));
  servicesData.forEach(
    (s) => routes.push({ path: `/service/${s.id}`, inSitemap: true, priority: "0.8" })
  );
  doctors.forEach(
    (d) => routes.push({ path: `/doctor/${d.id}`, inSitemap: true, priority: "0.8" })
  );
  Object.keys(patientDetailsData).forEach(
    (id) => routes.push({ path: `/patient-details/${id}`, inSitemap: true, priority: "0.6" })
  );
  blogPosts.forEach(
    (post) => routes.push({ path: `/blog/${post.slug}`, inSitemap: true, priority: "0.8" })
  );
  clinicVideos.forEach(
    (video) => routes.push({ path: `/videos/${video.slug}`, inSitemap: true, priority: "0.8" })
  );
  return routes;
}
const NOT_FOUND_SEO = {
  title: "Page Not Found | Hair Transplant Institute Islamabad",
  description: "This page could not be found. Visit the Hair Transplant Institute homepage.",
  keywords: "",
  canonical: null,
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: SITE_NAME,
  robots: "noindex, follow",
  jsonLd: null
};
function getSeo(pathname) {
  const path = normalize(pathname);
  let page = null;
  let jsonLd = null;
  if (STATIC_PAGES[path]) {
    page = STATIC_PAGES[path];
    if (path !== "/") {
      const crumbs = breadcrumb([
        { name: "Home", path: "/" },
        { name: page.crumb, path }
      ]);
      const extraSchemas = {
        "/gallery": {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL + "/" }
        },
        "/videos": {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL + "/" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: clinicVideos.map((vid, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${SITE_URL}/videos/${vid.slug}`,
              item: {
                "@type": "VideoObject",
                name: vid.title,
                description: trim(vid.metaDescription || vid.desc, 160),
                thumbnailUrl: [getYoutubeThumbnail(vid.youtubeId)],
                uploadDate: vid.uploadDate,
                embedUrl: getYoutubeEmbedUrl(vid.youtubeId, false),
                contentUrl: getYoutubeWatchUrl(vid.youtubeId),
                ...vid.isoDuration ? { duration: vid.isoDuration } : {},
                publisher: {
                  "@type": "MedicalClinic",
                  name: SITE_NAME,
                  url: SITE_URL + "/"
                }
              }
            }))
          }
        },
        "/contact": {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: page.title,
          description: page.description,
          url: SITE_URL + path
        },
        "/doctors": {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL + "/" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: doctors.map((doc, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "Physician",
                name: clean(doc.fullName || doc.name),
                honorificPrefix: "Dr.",
                jobTitle: clean(doc.title),
                url: `${SITE_URL}/doctor/${doc.id}`,
                medicalSpecialty: ["PlasticSurgery", "HairRestoration"],
                worksFor: { "@type": "MedicalClinic", name: SITE_NAME, url: SITE_URL + "/" }
              }
            }))
          }
        },
        "/about-us": {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: page.title,
          description: page.description,
          url: SITE_URL + path
        },
        "/fellowship": {
          "@context": "https://schema.org",
          "@type": "EducationalOccupationalProgram",
          name: "ISHRS Hair Restoration Surgery Fellowship Training Program",
          alternateName: "Hair Transplant Fellowship Islamabad, Pakistan",
          description: page.description,
          url: SITE_URL + path,
          timeToComplete: "P12M",
          educationalProgramMode: "OnSite",
          occupationalCategory: "Hair Restoration Surgeon / Physician",
          areaServed: [
            { "@type": "Place", name: "Worldwide" },
            { "@type": "Country", name: "Pakistan" },
            { "@type": "City", name: "Islamabad" }
          ],
          provider: {
            "@type": "MedicalClinic",
            name: SITE_NAME,
            url: SITE_URL + "/"
          },
          recognizedBy: {
            "@type": "MedicalOrganization",
            name: "International Society of Hair Restoration Surgery (ISHRS)",
            url: "https://ishrs.org/physicians/fellowship-training-programs/"
          },
          educationalCredentialAwarded: "ISHRS Fellowship Training Completion",
          keywords: STATIC_PAGES["/fellowship"].keywords
        },
        "/blog": {
          "@context": "https://schema.org",
          "@type": "Blog",
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          publisher: { "@type": "MedicalClinic", name: SITE_NAME, url: SITE_URL + "/" },
          blogPost: blogPosts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.h1,
            url: `${SITE_URL}/blog/${post.slug}`,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt || post.publishedAt
          }))
        }
      };
      const fellowshipFaq = path === "/fellowship" ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FELLOWSHIP_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        }))
      } : null;
      jsonLd = extraSchemas[path] ? [crumbs, extraSchemas[path], ...fellowshipFaq ? [fellowshipFaq] : []] : crumbs;
    }
  }
  let m;
  if (!page && (m = path.match(/^\/service\/([^/]+)$/))) {
    const s = servicesData.find((x) => x.id.toLowerCase() === m[1]);
    if (s) {
      const override = SERVICE_SEO_OVERRIDES[s.id];
      const baseTitle = s.title.length < 22 ? `${s.title} Hair Treatment in Islamabad` : `${s.title} in Islamabad`;
      page = {
        title: override?.title || withSuffix(baseTitle, " | HTI"),
        description: override?.description || trim(`${s.description} Surgeon-led care at Hair Transplant Institute, Islamabad.`, 158),
        keywords: override?.keywords || `${s.title} Islamabad, hair transplant in Islamabad, best hair transplant clinic in Islamabad`
      };
      jsonLd = [
        breadcrumb([
          { name: "Home", path: "/" },
          { name: s.title, path }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "MedicalProcedure",
          name: s.title,
          description: trim(s.fullDetails || s.description, 260),
          url: SITE_URL + path,
          keywords: page.keywords,
          performer: { "@type": "MedicalClinic", name: SITE_NAME, url: SITE_URL + "/" }
        }
      ];
    }
  }
  if (!page && (m = path.match(/^\/doctor\/([^/]+)$/))) {
    const d = doctors.find((x) => x.id.toLowerCase() === m[1]);
    if (d) {
      const info = DOCTOR_SEO[d.id] || {
        fullName: clean(d.fullName || d.name),
        title: `${clean(d.fullName || d.name)} | Best Hair Transplant Doctor Islamabad`,
        description: clean(d.heroSummary || d.title),
        keywords: "best hair transplant doctor in Islamabad, hair transplant in Islamabad",
        memberOf: [],
        knowsAbout: ["Hair Restoration Surgery", "FUE Hair Transplant Islamabad"]
      };
      page = {
        title: info.title || `${info.fullName} | Hair Transplant Surgeon in Islamabad`,
        description: info.description,
        keywords: info.keywords,
        ogType: "profile"
      };
      jsonLd = [
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Doctors", path: "/doctors" },
          { name: info.fullName, path }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Physician",
          name: info.fullName,
          honorificPrefix: "Dr.",
          jobTitle: clean(d.title),
          description: info.description,
          url: SITE_URL + path,
          image: `${SITE_URL}/hti-preview.jpg`,
          medicalSpecialty: ["PlasticSurgery", "HairRestoration"],
          knowsAbout: info.knowsAbout,
          ...info.awards ? { award: info.awards } : {},
          ...info.credentials ? {
            hasCredential: info.credentials.map((cred) => ({
              "@type": "EducationalOccupationalCredential",
              name: cred
            }))
          } : {},
          memberOf: info.memberOf.map((org) => ({
            "@type": "MedicalOrganization",
            name: org
          })),
          worksFor: {
            "@type": "MedicalClinic",
            name: SITE_NAME,
            url: SITE_URL + "/",
            telephone: "+92-51-8441444",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Plot No. 10, Street 25-A, F-6/2",
              addressLocality: "Islamabad",
              postalCode: "44000",
              addressCountry: "PK"
            }
          }
        }
      ];
    }
  }
  if (!page && (m = path.match(/^\/patient-details\/([^/]+)$/))) {
    const matchedKey = Object.keys(patientDetailsData).find((k) => k.toLowerCase() === m[1]);
    const p = matchedKey ? patientDetailsData[matchedKey] : null;
    if (p) {
      const named = p.name && clean(p.name).toLowerCase() !== "patient";
      const heading = named ? `${clean(p.name)} Hair Transplant Result` : clean(p.title || "Hair Transplant Case Study");
      page = {
        title: withSuffix(heading, " | HTI Islamabad"),
        description: trim(
          `${clean(p.description)} Verified clinical before and after photographs from Hair Transplant Institute, Islamabad.`,
          158
        )
      };
      jsonLd = [
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
          { name: named ? clean(p.name) : clean(p.title || "Case Study"), path }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: page.title,
          description: page.description,
          url: SITE_URL + path,
          about: p.procedure || "Hair Transplant Restoration",
          publisher: { "@type": "MedicalClinic", name: SITE_NAME, url: SITE_URL + "/" }
        }
      ];
    }
  }
  if (!page && (m = path.match(/^\/blog\/([^/]+)$/))) {
    const post = blogPosts.find((b) => b.slug.toLowerCase() === m[1]);
    if (post) {
      const coverUrl = toAbsoluteUrl(
        post.coverImage || resolveBlogCoverImage(post.coverPreset, post.coverUrl)
      );
      page = {
        title: post.seoTitle || withSuffix(post.h1, " | HTI Blog"),
        description: trim(post.metaDescription || post.excerpt, 158),
        ogType: "article",
        ogImage: coverUrl,
        ogImageAlt: post.coverAlt || post.h1
      };
      const blogSchemas = [
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.categoryLabel, path }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.h1,
          description: page.description,
          url: SITE_URL + path,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          articleSection: post.categoryLabel,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": SITE_URL + path
          },
          image: coverUrl,
          author: {
            "@type": "Physician",
            name: post.authorName,
            url: `${SITE_URL}/doctor/${post.authorId}`
          },
          publisher: {
            "@type": "MedicalClinic",
            name: SITE_NAME,
            url: SITE_URL + "/"
          }
        }
      ];
      if (Array.isArray(post.faq) && post.faq.length > 0) {
        blogSchemas.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a
            }
          }))
        });
      }
      jsonLd = blogSchemas;
    }
  }
  if (!page && (m = path.match(/^\/videos\/([^/]+)$/))) {
    const video = clinicVideos.find((v) => v.slug.toLowerCase() === m[1]);
    if (video) {
      const catLabel = VIDEO_CATEGORIES.find((c) => c.id === video.category)?.label || "Clinic Videos";
      const thumbUrl = getYoutubeThumbnail(video.youtubeId);
      page = {
        title: video.seoTitle || withSuffix(video.title, " | HTI Video"),
        description: trim(video.metaDescription || video.desc, 158),
        ogType: "video.other",
        ogImage: thumbUrl,
        ogImageAlt: video.title
      };
      jsonLd = [
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Videos", path: "/videos" },
          { name: catLabel, path }
        ]),
        {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: video.title,
          description: page.description,
          thumbnailUrl: [thumbUrl],
          uploadDate: video.uploadDate,
          embedUrl: getYoutubeEmbedUrl(video.youtubeId, false),
          contentUrl: getYoutubeWatchUrl(video.youtubeId),
          ...video.isoDuration ? { duration: video.isoDuration } : {},
          ...Array.isArray(video.topics) && video.topics.length > 0 ? { keywords: video.topics.join(", ") } : {},
          publisher: {
            "@type": "MedicalClinic",
            name: SITE_NAME,
            url: SITE_URL + "/",
            logo: {
              "@type": "ImageObject",
              url: DEFAULT_OG_IMAGE
            }
          },
          potentialAction: {
            "@type": "WatchAction",
            target: SITE_URL + path
          }
        }
      ];
    }
  }
  if (!page) return NOT_FOUND_SEO;
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords || "",
    canonical: page.canonical === null ? null : SITE_URL + (path === "/" ? "/" : path),
    ogType: page.ogType || "website",
    ogImage: page.ogImage || DEFAULT_OG_IMAGE,
    ogImageAlt: page.ogImageAlt || page.title,
    robots: page.robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    jsonLd
  };
}
function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}
function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}
function RouteSeo() {
  const { pathname, search } = useLocation();
  const seo = getSeo(pathname);
  const hasMountedRef = useRef(false);
  useEffect(() => {
    document.title = seo.title;
    setMeta("name", "description", seo.description);
    if (seo.keywords) {
      setMeta("name", "keywords", seo.keywords);
    } else {
      const existingKeywords = document.head.querySelector('meta[name="keywords"]');
      if (existingKeywords) existingKeywords.remove();
    }
    setMeta("name", "robots", seo.robots);
    setMeta("property", "og:type", seo.ogType || "website");
    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:url", seo.canonical || window.location.href);
    setMeta("property", "og:image", seo.ogImage || "https://hti.com.pk/hti-preview.jpg");
    setMeta("property", "og:image:alt", seo.ogImageAlt || seo.title);
    setMeta("name", "twitter:title", seo.title);
    setMeta("name", "twitter:description", seo.description);
    setMeta("name", "twitter:image", seo.ogImage || "https://hti.com.pk/hti-preview.jpg");
    setCanonical(seo.canonical);
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (!seo.canonical) return;
    if (typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_title: seo.title,
        page_location: window.location.href,
        page_path: pathname + search
      });
    }
  }, [
    pathname,
    search,
    seo.title,
    seo.description,
    seo.keywords,
    seo.robots,
    seo.canonical,
    seo.ogType,
    seo.ogImage,
    seo.ogImageAlt
  ]);
  if (!seo.jsonLd) return null;
  return /* @__PURE__ */ jsxDEV(
    "script",
    {
      type: "application/ld+json",
      dangerouslySetInnerHTML: { __html: JSON.stringify(seo.jsonLd) }
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/RouteSeo.jsx",
      lineNumber: 92,
      columnNumber: 5
    },
    this
  );
}
const DoctorsPage = lazy(() => import("./assets/DoctorsPage-DBj1wYBr.js"));
const DoctorDetail = lazy(() => import("./assets/DoctorDetail-DNfeLljn.js"));
const Gallery = lazy(() => import("./assets/Gallery-Bbc3bunH.js"));
const Fellowship = lazy(() => import("./assets/Fellowship-BZPSeGSV.js"));
const ServiceDetail = lazy(() => import("./assets/ServiceDetail-BICvQEgK.js"));
const ServicesPage = lazy(() => import("./assets/ServicesPage-BxgchNmV.js"));
const VideoPage = lazy(() => import("./assets/VideoPage-BQjF3zwJ.js"));
const VideoDetailPage = lazy(() => import("./assets/VideoDetailPage-BIFDarsU.js"));
const AboutUs = lazy(() => import("./assets/AboutUs-OntjfWvg.js"));
const PrivacyPolicy = lazy(() => import("./assets/PrivacyPolicy-Bkjxsxdi.js"));
const PatientDetails = lazy(() => import("./assets/PatientDetails-BEwKY6J8.js"));
const HairTransplantCostPage = lazy(() => import("./assets/HairTransplantCostPage-Cowt_gyo.js"));
const BlogPage = lazy(() => import("./assets/BlogPage-B7e8zqC3.js"));
const BlogPostPage = lazy(() => import("./assets/BlogPostPage-DXbkGMl1.js"));
const BlogAdminPage = lazy(() => import("./assets/BlogAdminPage-C6Y9UmTd.js"));
const NotFound = lazy(() => import("./assets/NotFound-BtLP93sq.js"));
function App() {
  const location = useLocation();
  const normalizedPathname = location.pathname.replace(/\/$/, "");
  return /* @__PURE__ */ jsxDEV(ThemeProvider, { children: /* @__PURE__ */ jsxDEV(AuthProvider, { children: [
    /* @__PURE__ */ jsxDEV(ScrollManager, {}, void 0, false, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 42,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(RouteSeo, {}, void 0, false, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 43,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Navbar, {}, void 0, false, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 44,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(PageBackBar, {}, void 0, false, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 45,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("main", { id: "main-content", children: [
      /* @__PURE__ */ jsxDEV(Suspense, { fallback: null, children: /* @__PURE__ */ jsxDEV(Routes, { children: [
        /* @__PURE__ */ jsxDEV(Route, { path: "/", element: /* @__PURE__ */ jsxDEV(Home, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 50,
          columnNumber: 34
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 50,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctors", element: /* @__PURE__ */ jsxDEV(DoctorsPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 51,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 51,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/:id", element: /* @__PURE__ */ jsxDEV(DoctorDetail, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 52,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 52,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/services", element: /* @__PURE__ */ jsxDEV(ServicesPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 53,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 53,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/:id", element: /* @__PURE__ */ jsxDEV(ServiceDetail, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 54,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 54,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fellowship", element: /* @__PURE__ */ jsxDEV(Fellowship, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 55,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 55,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/videos", element: /* @__PURE__ */ jsxDEV(VideoPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 56,
          columnNumber: 40
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 56,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/videos/:slug", element: /* @__PURE__ */ jsxDEV(VideoDetailPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 57,
          columnNumber: 46
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 57,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/contact", element: /* @__PURE__ */ jsxDEV(ContactForm, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 58,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 58,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/location", element: /* @__PURE__ */ jsxDEV(LocationSection, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 59,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 59,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/about-us", element: /* @__PURE__ */ jsxDEV(AboutUs, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 60,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 60,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/privacy-policy", element: /* @__PURE__ */ jsxDEV(PrivacyPolicy, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 61,
          columnNumber: 48
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 61,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/gallery", element: /* @__PURE__ */ jsxDEV(Gallery, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 62,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 62,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details/:patientId", element: /* @__PURE__ */ jsxDEV(PatientDetails, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 63,
          columnNumber: 60
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 63,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hair-transplant-cost-pakistan", element: /* @__PURE__ */ jsxDEV(HairTransplantCostPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 64,
          columnNumber: 63
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 64,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/blog", element: /* @__PURE__ */ jsxDEV(BlogPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 65,
          columnNumber: 38
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 65,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/blog/:slug", element: /* @__PURE__ */ jsxDEV(BlogPostPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 66,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 66,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/admin/blog", element: /* @__PURE__ */ jsxDEV(BlogAdminPage, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 67,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 67,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/admin", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/admin/blog", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 68,
          columnNumber: 39
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 68,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/home", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 71,
          columnNumber: 38
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 71,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/index.html", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 72,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 72,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/index.php", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 73,
          columnNumber: 43
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 73,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/services", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 76,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 76,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/treatments", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/services", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 77,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 77,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/procedures", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/services", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 78,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 78,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/services", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 79,
          columnNumber: 49
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 79,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hair-transplant-islamabad", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/services", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 80,
          columnNumber: 59
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 80,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hair-transplant-pakistan", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/services", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 81,
          columnNumber: 58
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 81,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/fue", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/follicular-unit-extraction", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 82,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 82,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/fue-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/follicular-unit-extraction", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 83,
          columnNumber: 61
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 83,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/fut", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/linear-strip-excision-fut", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 84,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 84,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/fut-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/linear-strip-excision-fut", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 85,
          columnNumber: 61
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 85,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/hybrid", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/hybrid-combo-fut-fue", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 86,
          columnNumber: 48
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 86,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/prp", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/prp-prf", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 87,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 87,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/stem-cells", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/hair-derived-stem-cells", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 88,
          columnNumber: 52
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 88,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/bht", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/body-hair-fue", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 89,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 89,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/beard", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/eyebrow-beard-moustache-transplants", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 90,
          columnNumber: 47
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 90,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/service/eyebrow", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/eyebrow-beard-moustache-transplants", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 91,
          columnNumber: 49
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 91,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fue", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/follicular-unit-extraction", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 92,
          columnNumber: 37
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 92,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fue-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/follicular-unit-extraction", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 93,
          columnNumber: 53
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 93,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fue-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/follicular-unit-extraction", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 94,
          columnNumber: 48
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 94,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/follicular-unit-extraction", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/follicular-unit-extraction", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 95,
          columnNumber: 60
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 95,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fut", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/linear-strip-excision-fut", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 96,
          columnNumber: 37
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 96,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fut-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/linear-strip-excision-fut", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 97,
          columnNumber: 53
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 97,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fut-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/linear-strip-excision-fut", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 98,
          columnNumber: 48
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 98,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/linear-strip-excision-fut", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/linear-strip-excision-fut", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 99,
          columnNumber: 59
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 99,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/dhi", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/follicular-unit-extraction", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 100,
          columnNumber: 37
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 100,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hybrid-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/hybrid-combo-fut-fue", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 101,
          columnNumber: 56
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 101,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/body-hair-fue", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/body-hair-fue", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 102,
          columnNumber: 47
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 102,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/body-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/body-hair-fue", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 103,
          columnNumber: 54
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 103,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/long-hair-fue", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/long-hair-fue", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 104,
          columnNumber: 47
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 104,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/unshaven-fue", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/long-hair-fue", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 105,
          columnNumber: 46
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 105,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/corrective-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/corrective-hair-transplant", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 106,
          columnNumber: 60
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 106,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/repair-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/corrective-hair-transplant", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 107,
          columnNumber: 56
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 107,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/beard-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/eyebrow-beard-moustache-transplants", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 108,
          columnNumber: 50
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 108,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/eyebrow-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/eyebrow-beard-moustache-transplants", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 109,
          columnNumber: 52
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 109,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/facial-hair-transplant", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/eyebrow-beard-moustache-transplants", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 110,
          columnNumber: 56
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 110,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/prp", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/prp-prf", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 111,
          columnNumber: 37
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 111,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/prp-treatment", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/prp-prf", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 112,
          columnNumber: 47
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 112,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/prp-therapy", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/prp-prf", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 113,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 113,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/exosomes", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/exosomes", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 114,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 114,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/stem-cells", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/hair-derived-stem-cells", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 115,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 115,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/regenera-activa", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/service/regenera-activa", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 116,
          columnNumber: 49
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 116,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctors", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 119,
          columnNumber: 40
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 119,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/team", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctors", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 120,
          columnNumber: 38
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 120,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/our-team", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctors", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 121,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 121,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/our-doctors", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctors", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 122,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 122,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/surgeons", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctors", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 123,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 123,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/medical-team", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctors", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 124,
          columnNumber: 46
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 124,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/dr-humayun", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 125,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 125,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/dr-humayun-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 126,
          columnNumber: 52
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 126,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/humayun-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 127,
          columnNumber: 49
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 127,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/Humayun-Saeed", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 128,
          columnNumber: 54
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 128,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/dr-humayun", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 129,
          columnNumber: 51
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 129,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/humayun", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 130,
          columnNumber: 48
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 130,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/dr-m-humayun-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 131,
          columnNumber: 61
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 131,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/dr-humayun-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 132,
          columnNumber: 59
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 132,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/mohammad-humayun-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 133,
          columnNumber: 65
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 133,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctors/Humayun-Saeed", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 134,
          columnNumber: 55
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 134,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctors/m-humayun-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/m-humayun-mohmand", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 135,
          columnNumber: 59
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 135,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/dr-shahrukh", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 136,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 136,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/dr-shahrukh-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 137,
          columnNumber: 53
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 137,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/dr-ali", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 138,
          columnNumber: 47
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 138,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/shahrukh", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 139,
          columnNumber: 49
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 139,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/dr-shahrukh-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 140,
          columnNumber: 60
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 140,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctor/shahrukh-mohmand", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 141,
          columnNumber: 57
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 141,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctors/dr-ali", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 142,
          columnNumber: 48
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 142,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/doctors/dr-shahrukh", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/doctor/dr-shahrukh", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 143,
          columnNumber: 53
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 143,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 146,
          columnNumber: 49
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 146,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 147,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 147,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patients", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 148,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 148,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/cases", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 149,
          columnNumber: 39
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 149,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/results", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 150,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 150,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/testimonials", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 151,
          columnNumber: 46
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 151,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/reviews", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 152,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 152,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/before-and-after", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 153,
          columnNumber: 50
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 153,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/before-after", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 154,
          columnNumber: 46
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 154,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details/newpat-7", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/patient-details/abdullah", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 155,
          columnNumber: 58
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 155,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details/naveed-malik", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/patient-details/patient-4", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 156,
          columnNumber: 62
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 156,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details/zubair", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/patient-details/newpat-1", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 157,
          columnNumber: 56
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 157,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details/shahid", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/patient-details/newpat-4", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 158,
          columnNumber: 56
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 158,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details/newpat-2", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 159,
          columnNumber: 58
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 159,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/patient-details/newpat-5", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/gallery", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 160,
          columnNumber: 58
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 160,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/about", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/about-us", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 163,
          columnNumber: 39
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 163,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/about-hti", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/about-us", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 164,
          columnNumber: 43
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 164,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/our-clinic", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/about-us", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 165,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 165,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/clinic", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/about-us", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 166,
          columnNumber: 40
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 166,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/contact-us", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/contact", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 167,
          columnNumber: 44
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 167,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/book-consultation", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/contact", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 168,
          columnNumber: 51
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 168,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/appointment", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/contact", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 169,
          columnNumber: 45
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 169,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/appointments", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/contact", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 170,
          columnNumber: 46
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 170,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/consultation", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/contact", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 171,
          columnNumber: 46
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 171,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/cost", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/hair-transplant-cost-pakistan", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 172,
          columnNumber: 38
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 172,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/pricing", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/hair-transplant-cost-pakistan", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 173,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 173,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/price", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/hair-transplant-cost-pakistan", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 174,
          columnNumber: 39
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 174,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hair-transplant-cost", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/hair-transplant-cost-pakistan", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 175,
          columnNumber: 54
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 175,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hair-transplant-price", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/hair-transplant-cost-pakistan", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 176,
          columnNumber: 55
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 176,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/hair-transplant-cost-islamabad", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/hair-transplant-cost-pakistan", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 177,
          columnNumber: 64
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 177,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/video", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/videos", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 178,
          columnNumber: 39
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 178,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/locations", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/location", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 179,
          columnNumber: 43
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 179,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/islamabad", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/location", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 180,
          columnNumber: 43
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 180,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/peshawar", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/location", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 181,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 181,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/ishrs-fellowship", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/fellowship", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 182,
          columnNumber: 50
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 182,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/fellowship-training", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/fellowship", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 183,
          columnNumber: 53
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 183,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/articles", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/blog", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 184,
          columnNumber: 42
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 184,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/news", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/blog", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 185,
          columnNumber: 38
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 185,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/privacy", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/privacy-policy", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 186,
          columnNumber: 41
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 186,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "/terms", element: /* @__PURE__ */ jsxDEV(Navigate, { to: "/privacy-policy", replace: true }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 187,
          columnNumber: 39
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 187,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(Route, { path: "*", element: /* @__PURE__ */ jsxDEV(NotFound, {}, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 189,
          columnNumber: 34
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/App.jsx",
          lineNumber: 189,
          columnNumber: 9
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/App.jsx",
        lineNumber: 49,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/App.jsx",
        lineNumber: 48,
        columnNumber: 9
      }, this),
      normalizedPathname !== "/contact" && !normalizedPathname.startsWith("/admin") && /* @__PURE__ */ jsxDEV(ContactForm, {}, void 0, false, {
        fileName: "/app/applet/src/App.jsx",
        lineNumber: 194,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 47,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(Footer, {}, void 0, false, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 197,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(WhatsAppWidget, {}, void 0, false, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 198,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV(MobileAppBar, {}, void 0, false, {
      fileName: "/app/applet/src/App.jsx",
      lineNumber: 199,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/App.jsx",
    lineNumber: 41,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/App.jsx",
    lineNumber: 40,
    columnNumber: 5
  }, this);
}
function render(url) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    const stream = new PassThrough();
    stream.on("data", (chunk) => chunks.push(chunk));
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    stream.on("error", reject);
    const { pipe } = renderToPipeableStream(
      /* @__PURE__ */ jsxDEV(StrictMode, { children: /* @__PURE__ */ jsxDEV(StaticRouter, { location: url, children: /* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
        fileName: "/app/applet/src/entry-server.jsx",
        lineNumber: 22,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/entry-server.jsx",
        lineNumber: 21,
        columnNumber: 9
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/entry-server.jsx",
        lineNumber: 20,
        columnNumber: 7
      }, this),
      {
        onAllReady() {
          pipe(stream);
        },
        onError(err) {
          reject(err);
        }
      }
    );
  });
}
export {
  getRelatedVideos as A,
  patientDetailsData as B,
  ChWajahatBefore$1 as C,
  useAuth as D,
  BLOG_CATEGORIES as E,
  FELLOWSHIP_FAQS as F,
  MEDICAL_DISCLAIMER as G,
  getRelatedVideosForPost as H,
  FirebaseErrorBoundary as I,
  resolveBlogCoverImage as J,
  BLOG_COVER_MAP as K,
  MasabAfter as M,
  NaveedAfter as N,
  NOT_FOUND_SEO,
  RashidAfter as R,
  SaadAfter as S,
  SITE_URL,
  VIDEO_CATEGORIES as V,
  ZaeemAfter as Z,
  MasabBefore as a,
  SaadBefore as b,
  NaveedBefore as c,
  clinicVideos,
  doctors as d,
  newpat1bef as e,
  newpat3aft as f,
  newpat3bef as g,
  getSeo,
  getYoutubeEmbedUrl,
  getYoutubeThumbnail,
  ChWajahatAfter$1 as h,
  img1 as i,
  RashidBefore as j,
  SufianNaeemAfter as k,
  SufianNaeemBefore as l,
  listRoutes,
  ZainulAbdinAfter as m,
  newpat1aft as n,
  ZainulAbdinBefore as o,
  newpat4bef as p,
  newpat4aft as q,
  newpat6aft$1 as r,
  render,
  newpat6bef$1 as s,
  newpat7aft as t,
  newpat7bef as u,
  ZaeemBefore as v,
  servicesData as w,
  getRelatedResultsForService as x,
  blogPosts as y,
  getVideoBySlug as z
};
