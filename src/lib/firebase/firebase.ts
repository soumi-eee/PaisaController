// src/lib/firebase/firebase.ts
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import { getAuth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
// import { getAnalytics } from "firebase/analytics"; // Optional

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBvzsRQwdMGNiLUo5hEpGlrxO_5vIFG_tk",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "paisa-controller-aea54.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "paisa-controller-aea54",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "paisa-controller-aea54.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "740550032099",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:740550032099:web:dbcf53465a03b3831d23d6",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID, // Optional, can be undefined
};

const errorSuffix = "is missing. Please set it in your .env.local file and restart the development server. This is required for Firebase to initialize.";

// Validate critical environment variables
if (!firebaseConfig.apiKey) {
  throw new Error(`Firebase API Key (NEXT_PUBLIC_FIREBASE_API_KEY) ${errorSuffix}`);
}
if (!firebaseConfig.authDomain) {
  throw new Error(`Firebase Auth Domain (NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN) ${errorSuffix}`);
}
if (!firebaseConfig.projectId) {
  throw new Error(`Firebase Project ID (NEXT_PUBLIC_FIREBASE_PROJECT_ID) ${errorSuffix}`);
}
if (!firebaseConfig.storageBucket) {
  throw new Error(`Firebase Storage Bucket (NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET) ${errorSuffix}`);
}
if (!firebaseConfig.messagingSenderId) {
  throw new Error(`Firebase Messaging Sender ID (NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID) ${errorSuffix}`);
}
if (!firebaseConfig.appId) {
  throw new Error(`Firebase App ID (NEXT_PUBLIC_FIREBASE_APP_ID) ${errorSuffix}`);
}

let app: FirebaseApp;

// Initialize Firebase
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);
// const analytics = firebaseConfig.measurementId ? getAnalytics(app) : undefined; // Optional

export { app, auth, db };
