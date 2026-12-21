import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, getDocFromServer, doc } from "firebase/firestore";
const projectId = "gen-lang-client-0528536861";
const appId = "1:895862762680:web:c8fc46f30d4d8cdb64584d";
const apiKey = "AIzaSyDoke33Q-8d-unLZ4Nzf6aPXUQ1ctbKN7I";
const authDomain = "gen-lang-client-0528536861.firebaseapp.com";
const firestoreDatabaseId = "ai-studio-hairtransplantin-2d521604-9057-489f-aaa1-f2f539759dc4";
const storageBucket = "gen-lang-client-0528536861.firebasestorage.app";
const messagingSenderId = "895862762680";
const measurementId = "";
const oAuthClientId = "895862762680-6e0tfm3rvikdbrj4fm2qvcq0022s9nu4.apps.googleusercontent.com";
const recaptchaSiteKey = "";
const firebaseConfig = {
  projectId,
  appId,
  apiKey,
  authDomain,
  firestoreDatabaseId,
  storageBucket,
  messagingSenderId,
  measurementId,
  oAuthClientId,
  recaptchaSiteKey
};
const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
const auth = getAuth(app);
const OperationType = {
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  LIST: "list",
  GET: "get",
  WRITE: "write"
};
function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email
      })) || []
    },
    operationType,
    path
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
let connectionTested = false;
async function testConnection() {
  if (typeof window === "undefined" || connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration (client is offline).");
    }
  }
}
export {
  FIREBASE_PROJECT_ID,
  OperationType,
  app,
  auth,
  db,
  handleFirestoreError,
  testConnection
};
