import React, { Component, createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  decryptTextWithPasscode,
  encryptTextWithPasscode,
  hashAdminUsername,
  hashGatePasscode,
} from '../securityCrypto';

// Initial one-way SHA-256 digest for Step-1 access gate before custom Firestore gate is saved
const INITIAL_GATE_DIGEST =
  'f303dc7e3f6adc5723ef14c42f410a4d5a0553ed46997117f799982abccd99ae';

// Strict 2-minute inactivity timeout (re-locks Step 1 PIN + signs out Firebase Auth)
const IDLE_TIMEOUT_MS = 2 * 60 * 1000;

const AuthContext = createContext({
  user: null,
  authReady: false,
  isAdmin: false,
  gateRequired: true,
  gateCustomConfigured: false,
  gateUnlocked: false,
  gateConfiguredReady: false,
  hasActiveGatePasscode: false,
  authError: '',
  authNotice: '',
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
  logout: async () => {},
  clearAuthMessages: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export class FirebaseErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected error in blog service.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="admin-error-box" role="alert">
          <h2>Something went wrong</h2>
          <p>Please reload the page or verify your connection and permissions.</p>
          <button
            type="button"
            className="admin-btn primary"
            onClick={() => this.setState({ hasError: false, message: '' })}
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function hasAdminHint() {
  try {
    return window.localStorage.getItem('hti_admin_hint') === '1';
  } catch {
    return false;
  }
}

function setAdminHint(active) {
  try {
    if (active) window.localStorage.setItem('hti_admin_hint', '1');
    else window.localStorage.removeItem('hti_admin_hint');
  } catch {
    // ignore storage restrictions
  }
}

function mapAuthError(err) {
  const code = err?.code || '';
  if (code === 'auth/operation-not-allowed') {
    return {
      needsSetup: true,
      message: 'Email/Password sign-in is turned off in Firebase Console. Enable it below, then sign in.',
    };
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found' ||
    code === 'auth/invalid-email'
  ) {
    return {
      needsSetup: false,
      message: 'Invalid credentials. Please check and try again.',
    };
  }
  if (code === 'auth/email-already-in-use') {
    return {
      needsSetup: false,
      message: 'Account already exists. Sign in with your password or reset via Gmail.',
    };
  }
  if (code === 'auth/weak-password') {
    return {
      needsSetup: false,
      message: 'Password must be at least 8 characters.',
    };
  }
  if (code === 'auth/requires-recent-login') {
    return {
      needsSetup: false,
      message: 'For security, please sign out and sign in again before changing your password.',
    };
  }
  if (code === 'auth/too-many-requests') {
    return {
      needsSetup: false,
      message: 'Too many attempts. Please wait a few minutes and try again.',
    };
  }
  return {
    needsSetup: false,
    message: 'Authentication failed. Please try again.',
  };
}

async function probeServerAdminAccess() {
  const [{ db }, { collection, getDocs, limit, query, where }] = await Promise.all([
    import('../firebaseClient'),
    import('firebase/firestore'),
  ]);
  // Firestore rules allow querying draft posts strictly when isAdmin() is true.
  // This validates server-side admin access without embedding any admin email in client JS.
  await getDocs(query(collection(db, 'blog_posts'), where('status', '==', 'draft'), limit(1)));
  return true;
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.location.pathname.startsWith('/admin') && !hasAdminHint();
  });
  const [isAdmin, setIsAdmin] = useState(false);

  // Step 1 security gate state (held strictly in memory; never persisted in localStorage)
  const [gateCustomConfigured, setGateCustomConfigured] = useState(false);
  const [gateConfiguredReady, setGateConfiguredReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.location.pathname.startsWith('/admin');
  });
  const [activeGate, setActiveGate] = useState(null); // { passHash, passcode, usernameHash, decryptedEmail }

  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [needsConsoleSetup, setNeedsConsoleSetup] = useState(false);
  const lastActivityAtRef = useRef(0);
  const lockingIdleRef = useRef(false);

  const clearAuthMessages = useCallback(() => {
    setAuthError('');
    setAuthNotice('');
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
        import('../firebaseClient'),
        import('firebase/firestore'),
      ]);
      const snap = await getDoc(doc(db, 'admin_gate_status', 'current'));
      const configured = snap.exists() && snap.data()?.configured === true;
      setGateCustomConfigured(configured);
    } catch {
      setGateCustomConfigured(false);
    } finally {
      setGateConfiguredReady(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const isAdminRoute = window.location.pathname.startsWith('/admin');
    if (!isAdminRoute && !hasAdminHint()) {
      return undefined;
    }

    let active = true;
    let unsubscribe = null;

    (async () => {
      try {
        const [
          { auth, db, testConnection },
          { browserSessionPersistence, onAuthStateChanged, setPersistence },
          { doc, getDoc },
        ] = await Promise.all([
          import('../firebaseClient'),
          import('firebase/auth'),
          import('firebase/firestore'),
        ]);
        if (!active) return;
        testConnection();
        await setPersistence(auth, browserSessionPersistence).catch(() => {});

        if (isAdminRoute) {
          getDoc(doc(db, 'admin_gate_status', 'current'))
            .then((snap) => {
              if (!active) return;
              setGateCustomConfigured(snap.exists() && snap.data()?.configured === true);
              setGateConfiguredReady(true);
            })
            .catch(() => {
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
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, [evaluateAdminStatus]);

  // Enforce strict 2-minute inactivity timeout whenever Step 1 PIN is unlocked OR user is signed in
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (!user && !activeGate) return undefined;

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
            import('../firebaseClient'),
            import('firebase/auth'),
          ]);
          await signOut(auth);
        } catch {
          // ensure local lock clears even if offline
        }
        setUser(null);
        fetchGateStatus();
      }

      setAuthError('');
      setAuthNotice('Session locked after 2 minutes of inactivity. Enter your PIN to continue.');
      lockingIdleRef.current = false;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        enforceIdleTimeout();
      }
    };

    const activityEvents = ['pointerdown', 'keydown', 'mousemove', 'scroll', 'touchstart', 'input'];
    activityEvents.forEach((evt) => {
      window.addEventListener(evt, recordActivity, { passive: true });
    });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const intervalId = window.setInterval(enforceIdleTimeout, 4000);

    return () => {
      activityEvents.forEach((evt) => {
        window.removeEventListener(evt, recordActivity);
      });
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.clearInterval(intervalId);
    };
  }, [user, activeGate, fetchGateStatus]);

  const verifyGatePasscode = async (rawPasscode) => {
    clearAuthMessages();
    const cleaned = String(rawPasscode || '').trim();
    if (!cleaned) {
      setAuthError('Enter PIN or password.');
      return false;
    }

    try {
      const [{ db }, { doc, getDoc }] = await Promise.all([
        import('../firebaseClient'),
        import('firebase/firestore'),
      ]);
      const passHash = await hashGatePasscode(cleaned);
      const snap = await getDoc(doc(db, 'admin_gate', passHash));

      if (snap.exists()) {
        const data = snap.data() || {};
        let decryptedEmail = '';
        if (data.encEmail && data.encIv && data.encSalt) {
          try {
            decryptedEmail = await decryptTextWithPasscode(
              data.encEmail,
              data.encIv,
              data.encSalt,
              cleaned
            );
          } catch {
            decryptedEmail = '';
          }
        }
        setActiveGate({
          passHash,
          passcode: cleaned,
          usernameHash: data.usernameHash || '',
          decryptedEmail,
        });
        return true;
      }

      if (!gateCustomConfigured && passHash === INITIAL_GATE_DIGEST) {
        setActiveGate({
          passHash,
          passcode: cleaned,
          usernameHash: '',
          decryptedEmail: '',
        });
        return true;
      }

      setAuthError('Incorrect PIN / password.');
      return false;
    } catch {
      setAuthError('Unable to verify. Please try again.');
      return false;
    }
  };

  const resolveIdentifierToEmail = async (identifier) => {
    const raw = String(identifier || '').trim();
    if (raw.includes('@')) {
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
    return '';
  };

  const loginWithCredentials = async (identifier, password) => {
    clearAuthMessages();
    const email = await resolveIdentifierToEmail(identifier);
    if (!email || !password) {
      setAuthError('Invalid username/email or password.');
      return false;
    }

    try {
      const [{ auth }, { browserSessionPersistence, sendEmailVerification, setPersistence, signInWithEmailAndPassword }] =
        await Promise.all([
          import('../firebaseClient'),
          import('firebase/auth'),
        ]);

      await setPersistence(auth, browserSessionPersistence);
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setUser(cred.user);

      if (!cred.user.emailVerified) {
        setIsAdmin(false);
        await sendEmailVerification(cred.user);
        setAuthNotice('A verification link was sent to your Gmail inbox.');
        return true;
      }

      const ok = await evaluateAdminStatus(cred.user);
      if (!ok) {
        setAuthError('Access denied for this account.');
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
    const cleanedEmail = String(email || '').trim().toLowerCase();
    if (!cleanedEmail || !cleanedEmail.includes('@')) {
      setAuthError('Enter a valid admin email address.');
      return false;
    }
    if (!password || password.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return false;
    }

    try {
      const [{ auth }, { browserSessionPersistence, createUserWithEmailAndPassword, sendEmailVerification, setPersistence }] =
        await Promise.all([
          import('../firebaseClient'),
          import('firebase/auth'),
        ]);

      await setPersistence(auth, browserSessionPersistence);
      const cred = await createUserWithEmailAndPassword(auth, cleanedEmail, password);
      setUser(cred.user);
      setIsAdmin(false);
      await sendEmailVerification(cred.user);
      setAuthNotice(
        'Account created. Check your Gmail inbox to verify your email address, then press Continue.'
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
      setAuthError('Enter your registered username or email.');
      return false;
    }

    try {
      const [{ auth }, { sendPasswordResetEmail }] = await Promise.all([
        import('../firebaseClient'),
        import('firebase/auth'),
      ]);
      await sendPasswordResetEmail(auth, email, {
        url: `${window.location.origin}/admin/blog`,
      });
      setAuthNotice(
        'If this account exists, a password verification link has been sent to the registered Gmail inbox.'
      );
      return true;
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/operation-not-allowed' || code === 'auth/too-many-requests') {
        const mapped = mapAuthError(err);
        setAuthError(mapped.message);
        setNeedsConsoleSetup(mapped.needsSetup);
        return false;
      }
      // Keep neutral notice so account existence is never leaked
      setAuthNotice(
        'If this account exists, a password verification link has been sent to the registered Gmail inbox.'
      );
      return true;
    }
  };

  const sendStudioPasswordVerificationToGmail = async () => {
    clearAuthMessages();
    try {
      const [{ auth }, { sendPasswordResetEmail }] = await Promise.all([
        import('../firebaseClient'),
        import('firebase/auth'),
      ]);
      if (!auth.currentUser?.email) return false;
      await sendPasswordResetEmail(auth, auth.currentUser.email, {
        url: `${window.location.origin}/admin/blog`,
      });
      setAuthNotice(
        'Password verification link sent to your registered Gmail inbox. Open Gmail to confirm and set your new password.'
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
      setAuthError('Enter your current password and a new password (min 8 characters).');
      return false;
    }
    try {
      const [{ auth }, { EmailAuthProvider, reauthenticateWithCredential, updatePassword }] =
        await Promise.all([
          import('../firebaseClient'),
          import('firebase/auth'),
        ]);
      if (!auth.currentUser?.email) return false;
      const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);
      setAuthNotice('Admin password updated successfully.');
      return true;
    } catch (err) {
      const mapped = mapAuthError(err);
      setAuthError(mapped.message);
      return false;
    }
  };

  const saveSecurityGateConfig = async ({ newPasscode, newUsername, previousPasscode = '' }) => {
    clearAuthMessages();
    const cleanedPass = String(newPasscode || '').trim();
    const cleanedUser = String(newUsername || '').trim();
    if (cleanedPass.length < 6) {
      setAuthError('Access passcode must be at least 6 characters.');
      return false;
    }

    try {
      const [{ auth, db }, { deleteDoc, doc, serverTimestamp, setDoc }] = await Promise.all([
        import('../firebaseClient'),
        import('firebase/firestore'),
      ]);
      if (!auth.currentUser?.email || !isAdmin) {
        setAuthError('Admin session required.');
        return false;
      }

      const newPassHash = await hashGatePasscode(cleanedPass);
      const usernameHash = cleanedUser ? await hashAdminUsername(cleanedUser) : '';
      const { encEmail, encIv, encSalt } = await encryptTextWithPasscode(
        auth.currentUser.email.toLowerCase(),
        cleanedPass
      );

      await setDoc(doc(db, 'admin_gate', newPassHash), {
        passHash: newPassHash,
        usernameHash,
        encEmail,
        encIv,
        encSalt,
        updatedBy: auth.currentUser.uid,
        updatedAt: serverTimestamp(),
      });

      await setDoc(doc(db, 'admin_gate_status', 'current'), {
        configured: true,
        updatedBy: auth.currentUser.uid,
        updatedAt: serverTimestamp(),
      });

      const oldHashToDelete =
        activeGate?.passHash ||
        (previousPasscode.trim() ? await hashGatePasscode(previousPasscode) : '');
      if (oldHashToDelete && oldHashToDelete !== newPassHash) {
        await deleteDoc(doc(db, 'admin_gate', oldHashToDelete)).catch(() => {});
      }

      setActiveGate({
        passHash: newPassHash,
        passcode: cleanedPass,
        usernameHash,
        decryptedEmail: auth.currentUser.email.toLowerCase(),
      });
      setGateCustomConfigured(true);
      setAuthNotice(
        'Security gate and username updated successfully.'
      );
      return true;
    } catch {
      setAuthError('Could not save security gate settings. Please try again.');
      return false;
    }
  };

  const resendVerificationEmail = async () => {
    clearAuthMessages();
    try {
      const [{ auth }, { sendEmailVerification }] = await Promise.all([
        import('../firebaseClient'),
        import('firebase/auth'),
      ]);
      if (!auth.currentUser) return false;
      await sendEmailVerification(auth.currentUser);
      setAuthNotice('Verification email sent to your Gmail inbox.');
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
      const { auth } = await import('../firebaseClient');
      if (!auth.currentUser) return false;
      await auth.currentUser.reload();
      const updated = auth.currentUser;
      setUser(updated);
      if (updated.emailVerified) {
        // Force-refresh ID token so Firestore security rules receive email_verified: true
        await updated.getIdToken(true);
        const ok = await evaluateAdminStatus(updated);
        if (!ok) {
          setAuthError('Access denied for this account.');
          return false;
        }
        return true;
      }
      setAuthError('Email is not verified yet. Check your Gmail inbox and click the link first.');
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
        import('../firebaseClient'),
        import('firebase/auth'),
      ]);
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
      setActiveGate(null);
      setAdminHint(false);
      await fetchGateStatus();
    } catch {
      setAuthError('Failed to sign out.');
    }
  };

  const gateRequired = true;
  const gateUnlocked = Boolean(activeGate);
  const hasActiveGatePasscode = Boolean(activeGate?.passHash);

  return (
    <AuthContext.Provider
      value={{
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
        clearAuthMessages,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
