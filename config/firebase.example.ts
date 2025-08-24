// =============================================================================
// FIREBASE CONFIGURATION TEMPLATE
// =============================================================================
// Copy this file to firebase.ts and fill in your actual Firebase config
// NEVER commit firebase.ts with real credentials to version control!

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// =============================================================================
// FIREBASE CONFIG (REPLACE WITH YOUR VALUES)
// =============================================================================
// Get these values from Firebase Console > Project Settings > General
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id" // Optional
};

// =============================================================================
// FIREBASE INITIALIZATION
// =============================================================================
const app = initializeApp(firebaseConfig);

// =============================================================================
// FIREBASE SERVICES
// =============================================================================
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// =============================================================================
// EXPORT APP INSTANCE
// =============================================================================
export default app;

// =============================================================================
// IMPORTANT NOTES
// =============================================================================
// 1. Replace all 'your-*' values with actual Firebase project config
// 2. Keep this file secure and never share it
// 3. Use different projects for development and production
// 4. Enable only the services you need in Firebase Console
// =============================================================================
